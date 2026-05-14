import json
import os
import sys
import uuid
from email.parser import BytesParser
from email.policy import default
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parent
APP_DIR = ROOT / "triage_app"
MAX_AUDIO_UPLOAD_BYTES = int(os.environ.get("MAX_AUDIO_UPLOAD_BYTES", str(25 * 1024 * 1024)))


def load_dotenv(path=ROOT / ".env"):
    if not path.exists():
        return
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = value


load_dotenv()


def json_response(handler, status, payload):
    body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    handler.send_response(status)
    handler.send_header("Content-Type", "application/json; charset=utf-8")
    handler.send_header("Content-Length", str(len(body)))
    handler.end_headers()
    handler.wfile.write(body)


def public_error_message(error):
    message = str(error)
    if "must be set" in message:
        return "Audio analysis is not configured on this server"
    return "Audio analysis failed. Please try again later"


def parse_multipart(headers, body):
    content_type = headers.get("Content-Type", "")
    message_bytes = (
        f"Content-Type: {content_type}\r\n"
        "MIME-Version: 1.0\r\n\r\n"
    ).encode("utf-8") + body
    message = BytesParser(policy=default).parsebytes(message_bytes)
    fields = {}
    files = {}
    for part in message.iter_parts():
        disposition = part.get_content_disposition()
        if disposition != "form-data":
            continue
        name = part.get_param("name", header="content-disposition")
        filename = part.get_param("filename", header="content-disposition")
        payload = part.get_payload(decode=True) or b""
        if filename:
            files[name] = {
                "filename": filename,
                "content_type": part.get_content_type(),
                "content": payload,
            }
        else:
            fields[name] = payload.decode(part.get_content_charset() or "utf-8")
    return fields, files


def make_multipart(fields, files):
    boundary = f"----aging-triage-{uuid.uuid4().hex}"
    chunks = []
    for name, value in fields.items():
        chunks.extend([
            f"--{boundary}\r\n".encode("utf-8"),
            f'Content-Disposition: form-data; name="{name}"\r\n\r\n'.encode("utf-8"),
            str(value).encode("utf-8"),
            b"\r\n",
        ])
    for name, file_info in files.items():
        chunks.extend([
            f"--{boundary}\r\n".encode("utf-8"),
            (
                f'Content-Disposition: form-data; name="{name}"; '
                f'filename="{file_info["filename"]}"\r\n'
            ).encode("utf-8"),
            f'Content-Type: {file_info.get("content_type") or "application/octet-stream"}\r\n\r\n'.encode("utf-8"),
            file_info["content"],
            b"\r\n",
        ])
    chunks.append(f"--{boundary}--\r\n".encode("utf-8"))
    return boundary, b"".join(chunks)


def azure_openai_request(path, payload, content_type="application/json"):
    api_key = os.environ.get("AZURE_OPENAI_API_KEY")
    endpoint = os.environ.get("AZURE_OPENAI_ENDPOINT", "").rstrip("/")
    api_version = os.environ.get("AZURE_OPENAI_API_VERSION", "2024-10-21")
    if not api_key or not endpoint:
        raise RuntimeError("AZURE_OPENAI_API_KEY and AZURE_OPENAI_ENDPOINT must be set")

    separator = "&" if "?" in path else "?"
    url = f"{endpoint}{path}{separator}api-version={api_version}"
    data = payload if isinstance(payload, bytes) else json.dumps(payload, ensure_ascii=False).encode("utf-8")
    request = Request(
        url,
        data=data,
        headers={
            "api-key": api_key,
            "Content-Type": content_type,
        },
        method="POST",
    )
    try:
        with urlopen(request, timeout=90) as response:
            return json.loads(response.read().decode("utf-8"))
    except HTTPError as error:
        detail = error.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"Azure OpenAI API error {error.code}: {detail}") from error
    except URLError as error:
        raise RuntimeError(f"Cannot reach Azure OpenAI API: {error.reason}") from error


def transcribe_audio(audio_file):
    deployment = os.environ.get("AZURE_OPENAI_TRANSCRIPTION_DEPLOYMENT")
    if not deployment:
        raise RuntimeError("AZURE_OPENAI_TRANSCRIPTION_DEPLOYMENT must be set")
    boundary, body = make_multipart(
        {
            "language": "th",
            "response_format": "diarized_json",
            "chunking_strategy": os.environ.get("AZURE_OPENAI_TRANSCRIPTION_CHUNKING_STRATEGY", "auto"),
        },
        {"file": audio_file},
    )
    result = azure_openai_request(
        f"/openai/deployments/{deployment}/audio/transcriptions",
        body,
        f"multipart/form-data; boundary={boundary}",
    )
    return format_diarized_transcript(result)


def format_diarized_transcript(result):
    segments = result.get("segments") or []
    lines = []
    for segment in segments:
        text = str(segment.get("text", "")).strip()
        if not text:
            continue
        speaker = str(segment.get("speaker") or "?")
        start = format_seconds(segment.get("start"))
        end = format_seconds(segment.get("end"))
        lines.append(f"[{start}-{end}] ผู้พูด {speaker}: {text}")
    if lines:
        return "\n".join(lines)
    return result.get("text", "")


def format_seconds(value):
    if not isinstance(value, (int, float)):
        return "??:??"
    total_seconds = max(0, int(round(value)))
    minutes, seconds = divmod(total_seconds, 60)
    return f"{minutes:02d}:{seconds:02d}"


def analyze_triage_transcript(section, transcript):
    questions = [
        {
            "questionId": item["id"],
            "label": item["label"],
            "options": item["options"],
        }
        for item in section.get("questions", [])
        if item.get("options")
    ]
    fields = [
        {
            "fieldId": item["id"],
            "label": item["label"],
            "type": item.get("type", "text"),
        }
        for item in section.get("questions", [])
        if item.get("type") in ("text", "number", "textarea", "conditionalText")
        and not item.get("options")
    ]
    prompt = {
        "section": {"id": section.get("id"), "title": section.get("title")},
        "transcript": transcript,
        "questions": questions,
        "fields": fields,
        "instructions": (
            "Return JSON only in this exact shape: "
            '{"ratings":[{"questionId":"...","optionIndex":0,"evidence":"...","confidence":"low|medium|high"}],'
            '"fields":[{"fieldId":"...","value":"...","evidence":"...","confidence":"low|medium|high"}]}. '
            "For every question where the transcript has any relevant evidence, choose the closest optionIndex from "
            "the provided options. Evidence must cite the speaker/timestamp line when available, for example "
            "'[00:12-00:18] ผู้พูด A: ...'. Use a direct Thai quote or very close paraphrase from the transcript. "
            "For fields, extract short values directly from the transcript, including names, age, phone numbers, "
            "addresses, relationships, and notes. Omit only questions or fields with no evidence at all."
        ),
    }
    deployment = os.environ.get("AZURE_OPENAI_CHAT_DEPLOYMENT")
    if not deployment:
        raise RuntimeError("AZURE_OPENAI_CHAT_DEPLOYMENT must be set")
    result = azure_openai_request(f"/openai/deployments/{deployment}/chat/completions", {
        "messages": [
            {
                "role": "system",
                "content": "You help Thai village health volunteers score elderly screening forms. Return JSON only.",
            },
            {"role": "user", "content": json.dumps(prompt, ensure_ascii=False)},
        ],
        "response_format": {"type": "json_object"},
        "temperature": 0,
    })
    content = result.get("choices", [{}])[0].get("message", {}).get("content", "{}")
    parsed = json.loads(content)
    return {
        "ratings": clamp_ratings(parsed.get("ratings", []), section),
        "fields": clamp_fields(parsed.get("fields", []), section),
    }


def clamp_ratings(ratings, section):
    option_counts = {
        question["id"]: len(question.get("options", []))
        for question in section.get("questions", [])
    }
    safe = []
    for rating in ratings:
        question_id = rating.get("questionId")
        option_index = rating.get("optionIndex")
        if question_id not in option_counts:
            continue
        if not isinstance(option_index, int) or option_index < 0 or option_index >= option_counts[question_id]:
            continue
        safe.append({
            "questionId": question_id,
            "optionIndex": option_index,
            "evidence": str(rating.get("evidence", ""))[:500],
            "confidence": rating.get("confidence", "low"),
        })
    return safe


def clamp_fields(fields, section):
    field_ids = {
        question["id"]
        for question in section.get("questions", [])
        if question.get("type") in ("text", "number", "textarea", "conditionalText")
        and not question.get("options")
    }
    safe = []
    for field in fields:
        field_id = field.get("fieldId")
        if field_id not in field_ids:
            continue
        value = field.get("value")
        if value in (None, ""):
            continue
        safe.append({
            "fieldId": field_id,
            "value": str(value)[:1000],
            "evidence": str(field.get("evidence", ""))[:500],
            "confidence": field.get("confidence", "low"),
        })
    return safe


class TriageHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(APP_DIR), **kwargs)

    def do_POST(self):
        if self.path != "/api/triage/analyze-audio":
            json_response(self, 404, {"error": "Not found"})
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            json_response(self, 400, {"error": "Invalid Content-Length"})
            return
        if length <= 0:
            json_response(self, 400, {"error": "Missing request body"})
            return
        if length > MAX_AUDIO_UPLOAD_BYTES:
            json_response(self, 413, {"error": "Audio file is too large"})
            return
        fields, files = parse_multipart(self.headers, self.rfile.read(length))
        if "audio" not in files or "section" not in fields:
            json_response(self, 400, {"error": "Missing audio or section"})
            return
        if not files["audio"].get("content_type", "").startswith("audio/"):
            json_response(self, 400, {"error": "Audio file type is not supported"})
            return
        try:
            section = json.loads(fields["section"])
            transcript = transcribe_audio(files["audio"])
            analysis = analyze_triage_transcript(section, transcript)
            json_response(self, 200, {
                "transcript": transcript,
                "ratings": analysis["ratings"],
                "fields": analysis["fields"],
            })
        except (RuntimeError, json.JSONDecodeError) as error:
            json_response(self, 502, {"error": public_error_message(error)})


def main():
    port = int(os.environ.get("PORT", "8000"))
    server = ThreadingHTTPServer(("0.0.0.0", port), TriageHandler)
    print(f"Serving triage app on 0.0.0.0:{port}")
    print("Set Azure OpenAI environment variables before using Complete & Send audio analysis.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping server", file=sys.stderr)


if __name__ == "__main__":
    main()
