from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
APP_JS = ROOT / "triage_app" / "app.js"


class TriageAppContentTests(unittest.TestCase):
    def test_app_has_helper_questions_for_all_sections(self):
        app = APP_JS.read_text(encoding="utf-8")

        self.assertEqual(app.count("helperQuestions:"), 12)
        self.assertEqual(app.count("observationTips:"), 12)
        self.assertIn("ช่วงนี้เบื่ออาหาร กินได้น้อยลง หรือกินได้น้อยกว่าครึ่งจานบ่อยไหม", app)
        self.assertIn("renderHelperQuestions(form)", app)
        self.assertIn("สิ่งที่ควรสังเกต", app)
        self.assertIn("ไม้เท้า", app)
        self.assertIn("ใส่แว่น", app)
        self.assertIn("ได้ยินเสียงพูดระดับปกติ", app)
        self.assertIn("ตอบคำถามตรงประเด็น", app)
        self.assertIn("อุปกรณ์ช่วยเดิน", app)

    def test_app_has_section_note_area_for_all_sections(self):
        app = APP_JS.read_text(encoding="utf-8")

        self.assertIn("renderSectionNote(form)", app)
        self.assertIn("บันทึกเพิ่มเติมสำหรับ อสม.", app)
        self.assertIn("รายละเอียดที่พบ คำตอบเพิ่มเติม หรือสิ่งที่แนะนำ", app)

    def test_vague_rating_choices_have_practical_anchors(self):
        app = APP_JS.read_text(encoding="utf-8")

        self.assertIn("มีบางครั้ง (1-2 ครั้ง/สัปดาห์ หรือยังไม่กระทบกิจวัตร)", app)
        self.assertIn("มีบ่อย (3 ครั้ง/สัปดาห์ขึ้นไป หรือเริ่มกระทบกิจวัตร)", app)
        self.assertIn("ชัดเจน (ลดลงต่อเนื่อง 2 สัปดาห์ขึ้นไป หรือญาติสังเกตได้)", app)
        self.assertIn("สงสัย (เล่าไม่ชัด/อาการเกิดแล้วดีขึ้น แต่ควรแจ้งเจ้าหน้าที่)", app)
        self.assertIn("พบชัดเจน (กำลังมีอาการ หรือเกิดในวันนี้)", app)

    def test_general_section_collects_informant_and_home_photo(self):
        app = APP_JS.read_text(encoding="utf-8")

        self.assertIn("ผู้ให้ข้อมูล", app)
        self.assertIn("ชื่อ อสม. ผู้สัมภาษณ์", app)
        self.assertIn("ผู้สูงอายุเอง", app)
        self.assertIn("บุคคลอื่น", app)
        self.assertIn("ชื่อผู้ให้ข้อมูล", app)
        self.assertIn("ความสัมพันธ์กับผู้สูงอายุ", app)
        self.assertIn("เบอร์ติดต่อผู้ให้ข้อมูล", app)
        self.assertIn("เบอร์ติดต่อผู้สูงอายุ", app)
        self.assertIn("ที่อยู่", app)
        self.assertIn("ปักหมุดตำแหน่งบ้านจาก GPS", app)
        self.assertIn("รูปหน้าบ้าน", app)
        self.assertIn("handleImageUpload", app)
        self.assertIn("captureLocation", app)
        self.assertIn("shouldShowQuestion", app)

    def test_history_section_has_text_chronic_disease_prefill_target(self):
        app = APP_JS.read_text(encoding="utf-8")

        self.assertIn("ระบุโรคประจำตัว", app)
        self.assertIn("chronicText", app)

    def test_summary_print_includes_general_details(self):
        app = APP_JS.read_text(encoding="utf-8")

        self.assertIn("renderGeneralSummary()", app)
        self.assertIn("renderSectionNotesSummary()", app)
        self.assertIn("summary-detail-grid", app)
        self.assertIn("section-note-list", app)
        self.assertIn("summary-home-photo", app)
        self.assertIn("เปิดตำแหน่งบ้านในแผนที่", app)


if __name__ == "__main__":
    unittest.main()
