from pathlib import Path
import unittest

import index


ROOT = Path(__file__).resolve().parents[1]
APP_JS = ROOT / "triage_app" / "app.js"
STYLES = ROOT / "triage_app" / "styles.css"
SERVER = ROOT / "index.py"


class AudioTriageFeatureTests(unittest.TestCase):
    def test_frontend_has_audio_controls_and_transcript_toggle(self):
        app = APP_JS.read_text(encoding="utf-8")

        self.assertIn("renderAudioPanel(form)", app)
        self.assertIn("startRecording(form.id)", app)
        self.assertIn("pauseRecording(form.id)", app)
        self.assertIn("completeAndSendRecording(form)", app)
        self.assertIn("toggleTranscript(form.id)", app)
        self.assertIn("แสดง transcription", app)

    def test_frontend_can_apply_ai_suggestions_with_evidence(self):
        app = APP_JS.read_text(encoding="utf-8")

        self.assertIn("applyAiSuggestion(formId, questionId, optionIndex)", app)
        self.assertIn("applyAiSuggestions(form.id, audio.aiSuggestions)", app)
        self.assertIn("applyAiFields(form.id, result.fields)", app)
        self.assertIn("fieldEdited", app)
        self.assertIn("renderEvidence(formId, question)", app)
        self.assertIn("หลักฐานจากเสียง", app)
        self.assertIn("ยืนยัน", app)
        self.assertIn("aiConfirmed", app)
        self.assertIn("staffEdited", app)

    def test_frontend_can_upload_audio_file_for_ai_analysis(self):
        app = APP_JS.read_text(encoding="utf-8")

        self.assertIn('type="file"', app)
        self.assertIn('accept="audio/*"', app)
        self.assertIn("handleAudioUpload(form.id", app)
        self.assertIn("sendUploadedAudioFile(form.id)", app)
        self.assertIn("audio.fileName", app)

    def test_server_exposes_audio_analysis_endpoint(self):
        server = SERVER.read_text(encoding="utf-8")

        self.assertIn("/api/triage/analyze-audio", server)
        self.assertIn("MAX_AUDIO_UPLOAD_BYTES", server)
        self.assertIn("public_error_message(error)", server)
        self.assertIn("Audio file is too large", server)
        self.assertIn("startswith(\"audio/\")", server)
        self.assertIn("AZURE_OPENAI_TRANSCRIPTION_DEPLOYMENT", server)
        self.assertIn("chunking_strategy", server)
        self.assertIn('"response_format": "diarized_json"', server)
        self.assertIn("format_diarized_transcript", server)
        self.assertIn("analyze_triage_transcript", server)
        self.assertIn("clamp_fields", server)
        self.assertIn('"fields"', server)
        self.assertNotRegex(server, r'os\.environ\.get\("OPENAI_API_KEY"\)')

    def test_server_loads_env_and_supports_azure_openai(self):
        server = SERVER.read_text(encoding="utf-8")
        env_example = (ROOT / ".env.example").read_text(encoding="utf-8")

        self.assertIn("load_dotenv", server)
        self.assertIn("AZURE_OPENAI_API_KEY", server)
        self.assertIn("AZURE_OPENAI_ENDPOINT", server)
        self.assertIn("AZURE_OPENAI_TRANSCRIPTION_DEPLOYMENT", server)
        self.assertIn("AZURE_OPENAI_CHAT_DEPLOYMENT", server)
        self.assertIn("AZURE_OPENAI_API_KEY=", env_example)
        self.assertIn("AZURE_OPENAI_ENDPOINT=", env_example)
        self.assertNotRegex(env_example, r"(?m)^OPENAI_API_KEY=")

    def test_audio_styles_exist(self):
        styles = STYLES.read_text(encoding="utf-8")

        self.assertIn(".audio-panel", styles)
        self.assertIn(".evidence-box", styles)
        self.assertIn(".evidence-box.is-low-confidence", styles)
        self.assertIn(".evidence-box.is-confirmed", styles)
        self.assertIn(".ai-suggestion", styles)
        self.assertIn(".image-upload", styles)
        self.assertIn(".image-preview", styles)
        self.assertIn(".summary-detail-grid", styles)
        self.assertIn(".summary-home-photo", styles)
        self.assertIn(".section-note-list", styles)

    def test_frontend_escapes_server_error_before_rendering(self):
        app = APP_JS.read_text(encoding="utf-8")

        self.assertIn('${audio.error ? `<p class="audio-error">${escapeHtml(audio.error)}</p>` : ""}', app)
        self.assertNotIn('${audio.error ? `<p class="audio-error">${audio.error}</p>` : ""}', app)

    def test_diarized_transcript_formats_speaker_segments(self):
        transcript = index.format_diarized_transcript({
            "text": "รวม",
            "segments": [
                {"speaker": "A", "start": 1.2, "end": 4.4, "text": "เดินเองได้"},
                {"speaker": "B", "start": 5, "end": 8, "text": "ต้องจับพยุงบ้าง"},
            ],
        })

        self.assertIn("[00:01-00:04] ผู้พูด A: เดินเองได้", transcript)
        self.assertIn("[00:05-00:08] ผู้พูด B: ต้องจับพยุงบ้าง", transcript)

    def test_clamp_fields_allows_text_prefill_only(self):
        fields = index.clamp_fields(
            [
                {"fieldId": "name", "value": "สมชาย", "evidence": "ผู้พูด A: ชื่อสมชาย", "confidence": "high"},
                {"fieldId": "living", "value": "อยู่กับลูก"},
                {"fieldId": "unknown", "value": "ไม่ควรติด"},
            ],
            {
                "questions": [
                    {"id": "name", "type": "text"},
                    {"id": "living", "options": ["อยู่คนเดียว"]},
                ],
            },
        )

        self.assertEqual(fields, [{
            "fieldId": "name",
            "value": "สมชาย",
            "evidence": "ผู้พูด A: ชื่อสมชาย",
            "confidence": "high",
        }])


if __name__ == "__main__":
    unittest.main()
