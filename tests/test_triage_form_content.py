import ast
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
FORM_DIR = ROOT / "triage_form"
BUILD_SCRIPT = FORM_DIR / "build_split_docx.py"
MARKDOWN_FORM = FORM_DIR / "elderly_triage_form_th.md"


def load_forms_spec():
    tree = ast.parse(BUILD_SCRIPT.read_text(encoding="utf-8"))
    for node in tree.body:
        if isinstance(node, ast.Assign):
            for target in node.targets:
                if isinstance(target, ast.Name) and target.id == "FORMS":
                    return ast.literal_eval(node.value)
    raise AssertionError("FORMS spec not found")


class TriageFormContentTests(unittest.TestCase):
    def test_each_split_form_has_helper_questions_and_note_area(self):
        forms = load_forms_spec()

        for form in forms:
            with self.subTest(form=form["title"]):
                self.assertTrue(form.get("questions"), f"{form['title']} is missing helper questions")
                self.assertTrue(all(question.startswith("ถามว่า: ") for question in form["questions"]))
                self.assertEqual(form.get("note_label"), "บันทึกเพิ่มเติมสำหรับ อสม.")

    def test_markdown_sections_include_helper_questions_and_note_area(self):
        markdown = MARKDOWN_FORM.read_text(encoding="utf-8")

        self.assertEqual(markdown.count("คำถามช่วยถามสำหรับ อสม."), 12)
        self.assertEqual(markdown.count("บันทึกเพิ่มเติมสำหรับ อสม."), 12)
        self.assertIn("ช่วงนี้กินได้น้อยลง ไม่อยากกินอาหาร หรือเบื่ออาหารไหม", markdown)


if __name__ == "__main__":
    unittest.main()
