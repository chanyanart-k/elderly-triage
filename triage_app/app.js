const asset = (name) => `./assets/${name}.png`;

const forms = [
  {
    id: "general",
    title: "ข้อมูลทั่วไป",
    aspect: "ข้อมูลพื้นฐาน",
    image: asset("profile"),
    note: "บันทึกตัวตน ผู้ดูแล และบริบทการอยู่อาศัย",
    helperQuestions: [
      "ขอทราบชื่อ-สกุล อายุ และเบอร์ติดต่อที่สะดวกของผู้สูงอายุ",
      "วันนี้ผู้ให้ข้อมูลเป็นผู้สูงอายุเองหรือเป็นบุคคลอื่น ถ้าเป็นบุคคลอื่นชื่ออะไร เกี่ยวข้องอย่างไร และติดต่อเบอร์ไหน",
      "ที่อยู่ปัจจุบันอยู่ตรงไหน มีจุดสังเกตหรือพิกัดบ้านที่ควรบันทึกไหม",
      "ตอนนี้อาศัยอยู่กับใครเป็นหลัก อยู่คนเดียวช่วงเวลาใดบ้าง",
      "ถ้ามีเหตุฉุกเฉินควรติดต่อใครก่อน และติดต่อได้ง่ายไหม",
      "มีสิทธิรักษาหรือเอกสารสำคัญพร้อมใช้หรือไม่",
    ],
    observationTips: [
      "ถ่ายรูปหน้าบ้านและปักหมุดตำแหน่งเมื่อได้รับอนุญาต เพื่อช่วยติดตามเยี่ยมบ้านครั้งต่อไป",
      "สังเกตว่ามีผู้ดูแลอยู่จริงระหว่างเยี่ยมหรือไม่ และผู้สูงอายุสื่อสารข้อมูลตนเองได้มากน้อยแค่ไหน",
    ],
    questions: [
      { id: "interviewerName", type: "text", label: "ชื่อ อสม. ผู้สัมภาษณ์", placeholder: "กรอกชื่อ อสม." },
      { id: "name", type: "text", label: "ชื่อ-สกุลผู้สูงอายุ", placeholder: "กรอกชื่อ" },
      { id: "age", type: "number", label: "อายุ", placeholder: "ปี" },
      { id: "elderPhone", type: "text", label: "เบอร์ติดต่อผู้สูงอายุ", placeholder: "กรอกเบอร์ติดต่อ" },
      { id: "informantType", label: "ผู้ให้ข้อมูล", options: ["ผู้สูงอายุเอง", "บุคคลอื่น"], scores: [0, 0] },
      { id: "informantName", type: "conditionalText", showWhen: { questionId: "informantType", value: 1 }, label: "ชื่อผู้ให้ข้อมูล", placeholder: "กรอกชื่อผู้ให้ข้อมูล" },
      { id: "informantRelation", type: "conditionalText", showWhen: { questionId: "informantType", value: 1 }, label: "ความสัมพันธ์กับผู้สูงอายุ", placeholder: "เช่น บุตร คู่สมรส เพื่อนบ้าน" },
      { id: "informantPhone", type: "conditionalText", showWhen: { questionId: "informantType", value: 1 }, label: "เบอร์ติดต่อผู้ให้ข้อมูล", placeholder: "กรอกเบอร์ติดต่อ" },
      { id: "address", type: "textarea", label: "ที่อยู่", placeholder: "บ้านเลขที่ หมู่ ซอย ถนน ตำบล อำเภอ จังหวัด" },
      { id: "homeLocation", type: "location", label: "ปักหมุดตำแหน่งบ้านจาก GPS" },
      { id: "homePhoto", type: "image", label: "รูปหน้าบ้าน", placeholder: "อัปโหลดรูปหน้าบ้าน" },
      { id: "living", label: "อาศัยอยู่กับใคร", options: ["ครอบครัว/ผู้ดูแล", "คู่สมรส", "อยู่คนเดียว"], scores: [0, 1, 2] },
      { id: "caregiver", label: "มีผู้ดูแลหลักที่ติดต่อได้", options: ["มีและติดต่อได้ง่าย", "มีแต่ติดต่อยาก", "ไม่มี"], scores: [0, 1, 3] },
      { id: "welfare", label: "สิทธิการรักษา", options: ["มีเอกสาร/ทราบสิทธิชัดเจน", "ไม่แน่ใจหรือเอกสารไม่พร้อม", "ไม่มีสิทธิ/ใช้สิทธิลำบากจนกระทบการรักษา"], scores: [0, 1, 2] },
    ],
  },
  {
    id: "vitals",
    title: "สัญญาณชีพและข้อมูลร่างกาย",
    aspect: "สุขภาพกาย",
    image: asset("health-history"),
    note: "ประเมินค่าพื้นฐานที่ควรติดตาม",
    helperQuestions: [
      "วัดความดันล่าสุดได้เท่าไร ปกติความดันอยู่ประมาณเท่าไร และมีปวดหัว แน่นหน้าอก หรือเวียนหัวร่วมไหม",
      "วัดน้ำตาลล่าสุดเมื่อไร ค่าเท่าไร และช่วงนี้มีหน้ามืด เหงื่อออก ซึม หรือสับสนไหม",
      "ช่วงนี้มีไข้ ตัวร้อน หนาวสั่น กินน้ำอาหารได้น้อยลง หรือซึมลงไหม",
      "เวลาอยู่เฉย ๆ หรือเดินในบ้านมีเหนื่อยง่าย หอบ พูดไม่จบประโยค หรือริมฝีปากเขียวไหม",
    ],
    observationTips: [
      "สังเกตสีหน้า เหงื่อ การหายใจขณะพัก การพูดเป็นประโยค และท่าทางเวียนหัวเมื่อลุกยืน",
      "ถ้ามีเครื่องวัด ให้บันทึกค่าความดัน น้ำตาล อุณหภูมิ หรือออกซิเจนจากการวัดจริง",
    ],
    questions: [
      { id: "bp", label: "ความดันโลหิต", options: ["ปกติหรือใกล้เคียงค่าประจำ", "สูง/ต่ำกว่าปกติ แต่ไม่มีอาการ", "สูงมากหรือมีอาการ เช่น ปวดหัว แน่นหน้าอก เวียนหัว"], scores: [0, 2, 4] },
      { id: "glucose", label: "น้ำตาลปลายนิ้ว/อดอาหาร", options: ["ปกติหรือใกล้เคียงค่าประจำ", "สูง/ต่ำกว่าปกติ แต่ยังรู้สึกตัวดี", "สูง/ต่ำร่วมกับหน้ามืด เหงื่อออก ซึม หรือสับสน"], scores: [0, 2, 4] },
      { id: "temp", label: "ไข้หรืออุณหภูมิผิดปกติ", options: ["ไม่มีไข้หรือรู้สึกปกติ", "มีไข้ต่ำ/ตัวร้อนเล็กน้อย แต่กินน้ำอาหารได้", "ไข้สูง ซึม หอบ หรือกินไม่ได้"], scores: [0, 1, 4] },
      { id: "spo2", label: "หายใจหรือออกซิเจน", options: ["หายใจปกติขณะพักและทำกิจวัตร", "เหนื่อยง่ายกว่าเดิม แต่ยังพูดเป็นประโยคได้", "หอบเหนื่อยมาก พูดไม่จบประโยค หรือริมฝีปากเขียว"], scores: [0, 2, 5] },
    ],
  },
  {
    id: "history",
    title: "โรคประจำตัว ยา และประวัติสุขภาพ",
    aspect: "โรคและยา",
    image: asset("medication"),
    note: "ช่วยเห็นความซับซ้อนของโรค ยา และเหตุการณ์สำคัญ",
    helperQuestions: [
      "หมอบอกว่ามีโรคประจำตัวอะไรบ้าง เช่น เบาหวาน ความดัน ไขมัน โรคไต โรคหัวใจ หรือโรคอื่น ๆ",
      "แต่ละโรคได้รักษาต่อเนื่องไหม มีขาดนัด ขาดยา หรืออาการกำเริบบ่อยไหม",
      "มียา สมุนไพร หรืออาหารเสริมที่กินเป็นประจำอะไรบ้าง และจัดยาเองหรือมีคนช่วยจัด",
      "ช่วงนี้ลืมกินยา กินซ้ำ กินผิดเวลา หรือหยุดยาเองบ่อยแค่ไหน",
      "เคยแพ้ยา แพ้อาหาร หรือมีอาการแพ้ที่ต้องระวังไหม จำชื่อสิ่งที่แพ้ได้ไหม",
      "ใน 6 เดือนที่ผ่านมาเคยนอนโรงพยาบาลกี่ครั้ง เพราะอะไร",
      "มีปวดเรื้อรังตรงไหน ระดับปวดเท่าไร และรบกวนการนอน เดิน กิน หรือทำกิจวัตรไหม",
    ],
    observationTips: [
      "ขอดูถุงยา ฉลากยา กล่องจัดยา หรือสมุดนัด เพื่อเทียบกับคำตอบจริง",
      "สังเกตว่ามียาหมดอายุ ยาปนกัน ยาซ้ำซ้อน หรือยาไม่ตรงชื่อผู้สูงอายุหรือไม่",
    ],
    questions: [
      { id: "chronicText", type: "textarea", label: "ระบุโรคประจำตัว", placeholder: "เช่น เบาหวาน ความดัน ไขมัน โรคไต หรือโรคอื่น ๆ" },
      { id: "chronic", label: "โรคประจำตัว", options: ["ไม่มีหรือควบคุมดีตามนัด", "มี 1-2 โรคและรับยาต่อเนื่อง", "หลายโรค/ขาดนัด/อาการกำเริบบ่อย"], scores: [0, 1, 3] },
      { id: "medicine", label: "การใช้ยา/สมุนไพร/อาหารเสริม", options: ["จัดยาและกินได้ถูกต้องทุกวัน", "ลืมบ้าง (ไม่เกิน 1-2 ครั้ง/สัปดาห์)", "สับสน กินผิด กินซ้ำ หรือหยุดยาเองบ่อย"], scores: [0, 2, 4] },
      { id: "allergy", label: "ประวัติแพ้ยา/แพ้อาหาร", options: ["ไม่มีหรือไม่เคยแพ้", "มีและทราบชื่อยา/อาหารกับอาการชัดเจน", "มีแต่จำชื่อหรืออาการไม่ได้"], scores: [0, 1, 2] },
      { id: "hospital", label: "นอนโรงพยาบาลใน 6 เดือน", options: ["ไม่มี", "มี 1 ครั้ง", "มีมากกว่า 1 ครั้ง"], scores: [0, 2, 3] },
      { id: "pain", label: "ปวดเรื้อรัง", options: ["ไม่มีปวดต่อเนื่อง", "ปวดเล็กน้อย (คะแนน 1-3/10 ยังทำกิจวัตรได้)", "ปวดมาก (คะแนน 4/10 ขึ้นไป หรือรบกวนการนอน/เดิน/กิน)"], scores: [0, 1, 3] },
    ],
  },
  {
    id: "adl",
    title: "ความสามารถทำกิจวัตรประจำวัน",
    aspect: "การพึ่งพิง",
    image: asset("lifestyle"),
    note: "เลือกตามความช่วยเหลือที่ต้องใช้จริง",
    helperQuestions: [
      "กินอาหารเองได้ครบขั้นตอนหรือยังต้องช่วยเตรียม ตัก เตือน หรือป้อน",
      "อาบน้ำ ล้างตัว แต่งตัว และเข้าห้องน้ำเองได้ปลอดภัยแค่ไหน ต้องพยุงหรือช่วยทำความสะอาดไหม",
      "ลุกจากเตียง เก้าอี้ หรือย้ายตัวได้เองไหม ต้องจับพยุงหรือใช้อุปกรณ์ช่วยไหม",
      "เดินนอกบ้านหรือขึ้นลงบันไดได้ไหม ต้องมีคนพาไหม",
      "ซื้ออาหาร ทำอาหาร หรือจัดการเงินเองได้ถูกต้องและปลอดภัยไหม",
      "ใน 1-2 สัปดาห์ที่ผ่านมา ทำกิจวัตรอะไรได้น้อยลงกว่าเดิมไหม",
    ],
    observationTips: [
      "สังเกตการลุกนั่ง การเดินเข้าห้องน้ำ การใช้มือหยิบจับ และความมั่นคงระหว่างเปลี่ยนท่า",
      "ดูว่ามีร่องรอยต้องพึ่งพา เช่น ผ้าอ้อม อุปกรณ์ช่วยอาบน้ำ เก้าอี้นั่งอาบน้ำ หรือของใช้วางให้หยิบง่ายหรือไม่",
    ],
    questions: [
      { id: "eat", label: "กินอาหาร", options: ["ทำเองได้ครบขั้นตอน", "ต้องช่วยเตรียม/ตัก/เตือนบางส่วน", "ต้องป้อนหรือกินเองไม่ได้"], scores: [0, 1, 2] },
      { id: "bathe", label: "อาบน้ำ/ล้างตัว", options: ["ทำเองได้และปลอดภัย", "ต้องช่วยเตรียมของ/พยุง/เฝ้าระวัง", "อาบเองไม่ได้หรือต้องช่วยเกือบทั้งหมด"], scores: [0, 1, 2] },
      { id: "dress", label: "แต่งตัว", options: ["เลือกและใส่เสื้อผ้าเองได้", "ต้องช่วยติดกระดุม/สวมบางชิ้น", "แต่งตัวเองไม่ได้"], scores: [0, 1, 2] },
      { id: "toilet", label: "เข้าห้องน้ำ", options: ["เข้าห้องน้ำเองได้และสะอาดปลอดภัย", "ต้องพยุง/เตือน/ช่วยทำความสะอาดบางส่วน", "ต้องใช้ผ้าอ้อมหรือช่วยทั้งหมด"], scores: [0, 1, 2] },
      { id: "transfer", label: "ลุกนั่ง/ย้ายตัว", options: ["ลุกนั่งและย้ายตัวเองได้มั่นคง", "ต้องจับพยุงหรือใช้อุปกรณ์ช่วย", "ลุกย้ายเองไม่ได้หรือเสี่ยงล้มสูง"], scores: [0, 2, 3] },
      { id: "outside", label: "เดินนอกบ้าน/ขึ้นลงบันได", options: ["ทำเองได้ปลอดภัย", "ต้องมีคนพา/จับพยุงบางช่วง", "ทำไม่ได้หรือเสี่ยงล้มมาก"], scores: [0, 1, 3] },
      { id: "finance", label: "ซื้ออาหาร/ทำอาหาร/จัดการเงิน", options: ["ทำเองได้ถูกต้องและปลอดภัย", "ต้องช่วยตรวจหรือเตือนบางครั้ง", "ทำไม่ได้หรือผิดพลาดจนเสี่ยงเสียเงิน/ขาดอาหาร"], scores: [0, 1, 2] },
    ],
  },
  {
    id: "mobility",
    title: "การเคลื่อนไหว การหกล้ม และภาวะเปราะบาง",
    aspect: "การเคลื่อนไหว",
    image: asset("lifestyle"),
    note: "คัดกรองความเสี่ยงหกล้มและภาวะเปราะบาง",
    helperQuestions: [
      "ปกติใช้อุปกรณ์ช่วยเดินไหม เช่น ไม้เท้า Walker รถเข็น หรือให้คนพยุง",
      "เวลาเดินหรือลุกจากเก้าอี้รู้สึกไม่มั่นคง เวียนศีรษะ หรือกลัวล้มบ่อยแค่ไหน",
      "ลุกจากเก้าอี้โดยไม่ใช้มือช่วยได้ไหม ต้องพยายามหลายครั้งหรือมีคนช่วยไหม",
      "ช่วง 6 เดือนที่ผ่านมาเคยหกล้มหรือเกือบหกล้มไหม กี่ครั้ง เกิดที่ไหน และบาดเจ็บไหม",
      "ช่วงนี้น้ำหนักลด เสื้อผ้าหลวม แรงน้อยลง หรือเหนื่อยง่ายกว่าเดิมไหม",
    ],
    observationTips: [
      "สังเกตว่ามีไม้เท้า Walker รถเข็น ราวจับ หรือคนคอยพยุงจริงหรือไม่",
      "ดูจังหวะการเดิน การลากเท้า การเซ การจับผนัง และความเร็วในการลุกจากเก้าอี้",
    ],
    questions: [
      { id: "device", label: "ใช้อุปกรณ์ช่วยเดิน", options: ["ไม่ใช้", "ไม้เท้า/Walker", "รถเข็น/ต้องพยุง"], scores: [0, 1, 3] },
      { id: "unstable", label: "เดินไม่มั่นคงหรือเวียนศีรษะ", options: ["ไม่มีหรือเดินมั่นคงตามปกติ", "มีบางครั้ง (1-2 ครั้ง/สัปดาห์ หรือยังไม่กระทบกิจวัตร)", "มีบ่อย (3 ครั้ง/สัปดาห์ขึ้นไป หรือเริ่มกระทบกิจวัตร)"], scores: [0, 2, 4] },
      { id: "chair", label: "ลุกจากเก้าอี้โดยไม่ใช้มือช่วย", options: ["ลุกได้ในครั้งเดียว ไม่เซ", "ทำได้ยาก ต้องใช้มือดันหรือพยายามหลายครั้ง", "ลุกไม่ได้ถ้าไม่มีคนช่วย"], scores: [0, 1, 3] },
      { id: "fall", label: "หกล้มใน 6 เดือน", options: ["ไม่เคย", "เคย 1 ครั้ง", "หลายครั้ง/บาดเจ็บ"], scores: [0, 3, 5] },
      { id: "weightloss", label: "น้ำหนักลดหรือแรงลดลง", options: ["ไม่มีหรือน้ำหนัก/แรงใกล้เดิม", "มีเล็กน้อย (เสื้อผ้าหลวมขึ้นหรือเหนื่อยง่ายบางวัน)", "ชัดเจน (ลดลงต่อเนื่อง 2 สัปดาห์ขึ้นไป หรือญาติสังเกตได้)"], scores: [0, 1, 3] },
    ],
  },
  {
    id: "nutrition",
    title: "โภชนาการและช่องปาก",
    aspect: "โภชนาการ",
    image: asset("lifestyle"),
    note: "ดูอาหาร น้ำหนัก น้ำดื่ม และปัญหาช่องปาก",
    helperQuestions: [
      "โดยปกติกินอาหารครบ 3 มื้อไหม สัปดาห์นี้มีวันที่ขาดมื้ออาหารบ่อยแค่ไหน",
      "ช่วงนี้เบื่ออาหาร กินได้น้อยลง หรือกินได้น้อยกว่าครึ่งจานบ่อยไหม",
      "ดื่มน้ำได้พอไหม ปัสสาวะสีเข้ม ปากแห้ง เวียนหัว หรือกินดื่มแทบไม่ได้ไหม",
      "มีปัญหาเคี้ยว กลืน สำลัก เจ็บปาก ฟันปลอมหลวม หรือเลี่ยงอาหารแข็งไหม",
    ],
    observationTips: [
      "สังเกตสภาพช่องปาก ฟัน ฟันปลอม น้ำดื่มใกล้ตัว อาหารที่เตรียมไว้ และร่องรอยกินเหลือ",
      "ดูรูปร่าง เสื้อผ้าหลวม แก้มตอบ หรือท่าทางอ่อนแรงที่อาจสัมพันธ์กับโภชนาการ",
    ],
    questions: [
      { id: "meals", label: "กินอาหารครบ 3 มื้อ", options: ["ครบเกือบทุกวัน", "ขาดบางวัน (1-2 วัน/สัปดาห์)", "ขาดบ่อย (3 วัน/สัปดาห์ขึ้นไป)"], scores: [0, 1, 3] },
      { id: "appetite", label: "เบื่ออาหารหรือกินได้น้อย", options: ["ไม่มี กินได้ใกล้เคียงเดิม", "มีบางครั้ง (1-2 วัน/สัปดาห์ หรือกินได้น้อยกว่าเดิมเล็กน้อย)", "มีต่อเนื่อง (3 วัน/สัปดาห์ขึ้นไป หรือกินได้น้อยกว่าครึ่ง)"], scores: [0, 1, 3] },
      { id: "water", label: "ดื่มน้ำน้อย/เสี่ยงขาดน้ำ", options: ["ไม่ใช่ ดื่มได้ตามปกติ ปัสสาวะสีไม่เข้ม", "เสี่ยงเล็กน้อย (ดื่มน้อยลงหรือปัสสาวะสีเข้มบางวัน)", "ใช่ (ปากแห้งมาก ปัสสาวะน้อย เวียนหัว หรือกินดื่มแทบไม่ได้)"], scores: [0, 1, 3] },
      { id: "chew", label: "เคี้ยว กลืน หรือช่องปาก", options: ["ไม่มีปัญหา กินอาหารปกติได้", "มีเล็กน้อย (เลี่ยงอาหารแข็งหรือเจ็บเป็นบางครั้ง)", "มีมาก/สำลักบ่อย (กินได้น้อย ไอสำลัก หรือเจ็บจนรบกวนการกิน)"], scores: [0, 1, 4] },
    ],
  },
  {
    id: "sensory",
    title: "การมองเห็น การได้ยิน และการสื่อสาร",
    aspect: "ประสาทสัมผัส",
    image: asset("symptom-triage"),
    note: "ประเมินสิ่งที่กระทบการใช้ชีวิตและความปลอดภัย",
    helperQuestions: [
      "มองเห็นชัดพออ่านฉลากยา ดูเงิน เดินในบ้าน หรือทำกิจวัตรประจำวันไหม",
      "มีปัญหามองไม่ชัดตอนกลางคืน เดินชนของ หยิบยาผิด หรือเสี่ยงอุบัติเหตุไหม",
      "เวลาคุยกับคนอื่นได้ยินเสียงพูดระดับปกติไหม ต้องพูดซ้ำหรือพูดดังขึ้นไหม",
      "เข้าใจคำถามและตอบตรงประเด็นไหม ต้องพูดช้า ทวนคำถาม หรือให้ญาติช่วยอธิบายไหม",
    ],
    observationTips: [
      "สังเกตว่าใส่แว่น ใช้แว่นขยาย หรี่ตา ถือของใกล้ตา หรือเดินชนสิ่งของหรือไม่",
      "สังเกตการได้ยินจากการสนทนาปกติ ต้องเรียกซ้ำ พูดเสียงดัง หรือผู้สูงอายุตอบไม่ตรงคำถามหรือไม่",
    ],
    questions: [
      { id: "vision", label: "มองเห็นชัดพอใช้ชีวิตประจำวัน", options: ["ชัดพออ่านฉลากยา/เดินในบ้านได้", "ไม่ชัดบางสถานการณ์ เช่น กลางคืนหรืออ่านตัวเล็ก", "ไม่ชัดจนเดินชน หยิบยาผิด หรือเสี่ยงอุบัติเหตุ"], scores: [0, 1, 3] },
      { id: "hearing", label: "ได้ยินเสียงพูดปกติ", options: ["ได้ยินเสียงพูดระดับปกติ", "ต้องพูดซ้ำหรือพูดดังขึ้น", "สื่อสารลำบากแม้พูดดัง/อยู่ใกล้"], scores: [0, 1, 3] },
      { id: "communication", label: "สื่อสารเข้าใจ", options: ["เข้าใจและตอบตรงคำถาม", "ต้องช่วยบางครั้ง เช่น พูดช้า/ทวนคำถาม", "ลำบากมาก ตอบไม่ตรงหรือสื่อสารเรื่องสำคัญไม่ได้"], scores: [0, 1, 3] },
    ],
  },
  {
    id: "mind",
    title: "ความจำและสุขภาพจิต",
    aspect: "ความจำและใจ",
    image: asset("symptom-triage"),
    note: "มองหาความจำถดถอย อารมณ์ซึมเศร้า และความเสี่ยงเร่งด่วน",
    helperQuestions: [
      "ช่วงนี้ลืมเรื่องสำคัญ เช่น กินยา นัดหมาย ปิดเตา หรือจ่ายเงินผิดพลาดบ่อยแค่ไหน",
      "เคยหลงทางในที่คุ้นเคยไหม เกิดกี่ครั้ง และกลับบ้านเองได้ไหม",
      "ใน 2 สัปดาห์ที่ผ่านมา รู้สึกเศร้า ท้อแท้ หรือไม่อยากทำสิ่งที่เคยชอบไหม",
      "เคยพูดว่าไม่อยากมีชีวิตอยู่ อยากทำร้ายตนเอง หรือมีแผนทำร้ายตนเองไหม",
    ],
    observationTips: [
      "สังเกตว่าตอบคำถามตรงประเด็น จำเรื่องใกล้ตัวได้ไหม และต้องให้ญาติช่วยตอบบ่อยหรือไม่",
      "ดูสีหน้า น้ำเสียง ความสนใจต่อการสนทนา และสัญญาณละเลยตนเองหรือสิ่งแวดล้อมรอบตัว",
    ],
    questions: [
      { id: "memory", label: "ลืมเรื่องสำคัญจนกระทบชีวิต", options: ["ไม่มีหรือหลงลืมเล็กน้อยตามปกติ", "มีบางครั้ง (1-2 ครั้ง/สัปดาห์ ต้องให้คนเตือน)", "มีชัดเจน (เกิดซ้ำเกือบทุกวัน หรือทำให้กินยา/เงิน/นัดผิดพลาด)"], scores: [0, 2, 4] },
      { id: "lost", label: "หลงทางในที่คุ้นเคย", options: ["ไม่มี", "เคย 1 ครั้ง", "เกิดซ้ำ"], scores: [0, 3, 5] },
      { id: "depress", label: "เศร้า ท้อแท้ หรือไม่เพลิดเพลินใน 2 สัปดาห์", options: ["ไม่มี", "มี 1 ข้อ", "มีทั้งสองข้อ"], scores: [0, 3, 5] },
      { id: "selfharm", label: "พูดถึงไม่อยากมีชีวิต/ทำร้ายตนเอง", options: ["ไม่มี", "มีคำพูดน่ากังวล", "มีแผนหรือพยายาม"], scores: [0, 6, 10], urgent: true },
    ],
  },
  {
    id: "home",
    title: "สิ่งแวดล้อมในบ้านและความปลอดภัย",
    aspect: "บ้านและความปลอดภัย",
    image: asset("emergency"),
    note: "ดูจุดเสี่ยงที่แก้ได้เพื่อป้องกันการหกล้มและอุบัติเหตุ",
    helperQuestions: [
      "พื้นบ้านมีจุดลื่น สะดุด พรม สายไฟ ของวางทางเดิน หรือทางเดินแคบตรงไหนบ้าง",
      "ห้องน้ำมีพื้นกันลื่น ราวจับ แสงสว่าง และที่ช่วยลุกนั่งเพียงพอไหม",
      "กลางคืนทางเดินและทางไปห้องน้ำสว่างพอไหม ต้องคลำทางหรือเคยสะดุดไหม",
      "เก็บยาเป็นระเบียบ แยกชื่อยา เวลาใช้ และชื่อผู้ใช้ชัดเจนไหม",
      "มีเบอร์ติดต่อฉุกเฉินเห็นง่าย และผู้สูงอายุหรือผู้ดูแลรู้ว่าต้องโทรหาใครไหม",
    ],
    observationTips: [
      "เดินดูทางเดิน ห้องน้ำ บันได แสงไฟ พื้นเปียก ของเกะกะ และตำแหน่งยาที่เก็บจริง",
      "สังเกตราวจับ แผ่นกันลื่น ไฟกลางคืน และความสูงของเตียงหรือเก้าอี้ที่ใช้ลุกนั่ง",
    ],
    questions: [
      { id: "floor", label: "พื้นบ้านไม่ลื่น ไม่มีของเกะกะ", options: ["ปลอดภัย เดินผ่านได้โล่ง", "ควรแก้บางจุด เช่น พรม/สายไฟ/ของวางทางเดิน", "เสี่ยงมาก เคยสะดุด ลื่น หรือทางเดินแคบมาก"], scores: [0, 1, 3] },
      { id: "bathroom", label: "ห้องน้ำมีราวจับ/พื้นกันลื่น", options: ["ปลอดภัย มีแสงพอและพื้นไม่ลื่น", "ขาดบางอย่าง เช่น ไม่มีราวจับ/พื้นเปียกลื่นบางจุด", "เสี่ยงมาก ลื่นง่าย ไม่มีที่จับ หรือลุกนั่งลำบาก"], scores: [0, 2, 4] },
      { id: "light", label: "แสงสว่างทางเดินกลางคืน", options: ["เพียงพอ เห็นทางเดินชัด", "ไม่ทั่วถึง มีมืดบางช่วง", "มืด/เสี่ยง ต้องคลำทางหรือเคยสะดุด"], scores: [0, 1, 3] },
      { id: "medicineStorage", label: "เก็บยาเป็นระเบียบ", options: ["เป็นระเบียบ แยกชื่อ/เวลาใช้ชัดเจน", "ปะปนบ้าง แต่ยังพอแยกได้", "เสี่ยงกินผิด ยาปนกัน/ไม่รู้ว่าเม็ดไหนใช้เมื่อไร"], scores: [0, 1, 3] },
      { id: "emergencyNumber", label: "มีเบอร์ติดต่อฉุกเฉินเห็นชัด", options: ["มีและเห็นง่ายใกล้โทรศัพท์/ที่พัก", "มีแต่หาไม่ง่ายหรือผู้สูงอายุจำไม่ได้", "ไม่มีหรือไม่มีคนรู้ว่าต้องโทรหาใคร"], scores: [0, 1, 3] },
    ],
  },
  {
    id: "social",
    title: "สังคม เศรษฐกิจ และผู้ดูแล",
    aspect: "สังคมและผู้ดูแล",
    image: asset("profile"),
    note: "ประเมินแรงสนับสนุนและข้อจำกัดในการดูแลต่อเนื่อง",
    helperQuestions: [
      "ถ้าเจ็บป่วยหรือมีเรื่องด่วน มีใครช่วยได้ภายในวันเดียวไหม และติดต่ออย่างไร",
      "ผู้สูงอายุได้พบปะเพื่อนบ้าน ญาติ หรือร่วมกิจกรรมชุมชนบ่อยแค่ไหน",
      "รายได้เพียงพอต่ออาหาร ยา และค่าใช้จ่ายจำเป็นไหม เคยต้องลดอาหารหรือขาดยาไหม",
      "การเดินทางไปหน่วยบริการมีคนพา ค่าเดินทาง หรือรถรับส่งพร้อมไหม",
      "ผู้ดูแลมีความเครียด เหนื่อยล้า หรือพูดว่าดูแลไม่ไหวไหม",
    ],
    observationTips: [
      "สังเกตว่ามีคนอยู่ดูแลจริงหรือไม่ บ้านมีอาหาร ยา และของใช้จำเป็นเพียงพอไหม",
      "ฟังน้ำเสียงผู้ดูแลและผู้สูงอายุว่ามีความเครียด ความขัดแย้ง หรือการถูกปล่อยลำพังหรือไม่",
    ],
    questions: [
      { id: "help", label: "มีคนช่วยเหลือเมื่อเจ็บป่วย", options: ["มีคนช่วยได้ภายในวันเดียว", "มีแต่ไม่สม่ำเสมอ/ต้องรอนาน", "ไม่มีคนพาไปหรือช่วยเมื่อป่วย"], scores: [0, 2, 4] },
      { id: "community", label: "พบปะเพื่อนบ้าน/กิจกรรมชุมชน", options: ["สม่ำเสมอ (อย่างน้อยสัปดาห์ละครั้ง)", "บางครั้ง (เดือนละ 1-3 ครั้ง)", "ไม่เคยหรือแทบไม่ออกจากบ้าน"], scores: [0, 1, 2] },
      { id: "income", label: "รายได้เพียงพอต่ออาหารและยา", options: ["เพียงพอ ไม่ต้องลดอาหาร/ยา", "ตึงตัว ต้องประหยัดหรือยืมบางเดือน", "ไม่เพียงพอจนขาดอาหาร ยา หรือค่าเดินทาง"], scores: [0, 2, 4] },
      { id: "transport", label: "การเดินทางไปหน่วยบริการ", options: ["ไม่มีปัญหา มีคนพา/เดินทางได้ตามนัด", "มีข้อจำกัด เช่น ค่าเดินทางสูงหรือต้องรอคนพา", "ไปยากมากจนขาดนัดหรือไม่ได้รับยา"], scores: [0, 1, 3] },
      { id: "caregiverStress", label: "ผู้ดูแลเครียดหรือดูแลไม่ไหว", options: ["ไม่มีหรือยังดูแลได้", "มีบางช่วง (เหนื่อย/เครียด แต่ยังดูแลได้)", "มีชัดเจน (พูดว่าดูแลไม่ไหว ทิ้งไว้ลำพัง หรือเสี่ยงละเลย)"], scores: [0, 2, 4] },
    ],
  },
  {
    id: "warning",
    title: "สัญญาณเตือนที่ควรส่งต่อ",
    aspect: "สัญญาณเร่งด่วน",
    image: asset("emergency"),
    note: "หากพบข้อเร่งด่วน ควรแจ้งเจ้าหน้าที่ตามแนวทางพื้นที่",
    helperQuestions: [
      "วันนี้มีเจ็บหน้าอก หอบเหนื่อยมาก ซึมลง อ่อนแรงครึ่งซีก หรือพูดไม่ชัดไหม",
      "เคยวัดความดันได้สูงมากร่วมกับปวดหัว แน่นหน้าอก ซึม หรืออ่อนแรงไหม",
      "มีหกล้มแล้วปวดมาก เดินไม่ได้ ศีรษะกระแทก หรือซึมหลังล้มไหม",
      "มีสัญญาณถูกทำร้าย ถูกทอดทิ้ง กลัวกลับบ้าน หรืออยู่ในบ้านแล้วไม่ปลอดภัยไหม",
      "อาการรุนแรงขึ้นเร็ว กินไม่ได้มาก หรือญาติรู้สึกว่าไม่ปลอดภัยไหม",
    ],
    observationTips: [
      "สังเกตระดับรู้สึกตัว การพูดชัด แขนขาอ่อนแรง การหายใจ สีริมฝีปาก และอาการเจ็บปวดเฉียบพลัน",
      "ดูร่องรอยบาดเจ็บ ความหวาดกลัว ความสกปรกผิดปกติ หรือสภาพที่บ่งชี้การละเลย",
    ],
    questions: [
      { id: "chest", label: "เจ็บหน้าอก หอบเหนื่อยมาก ซึมลง อ่อนแรงครึ่งซีก หรือพูดไม่ชัด", options: ["ไม่พบอาการเหล่านี้", "สงสัย (เล่าไม่ชัด/อาการเกิดแล้วดีขึ้น แต่ควรแจ้งเจ้าหน้าที่)", "พบชัดเจน (กำลังมีอาการ หรือเกิดในวันนี้)"], scores: [0, 6, 10], urgent: true },
      { id: "bpDanger", label: "ความดันสูงมากร่วมกับอาการผิดปกติ", options: ["ไม่พบหรือไม่มีอาการร่วม", "สงสัย (วัดได้สูงมากแต่ยังไม่แน่ใจ/มีอาการเล็กน้อย)", "พบชัดเจน (ความดันสูงมากร่วมกับปวดหัว แน่นหน้าอก ซึม หรืออ่อนแรง)"], scores: [0, 5, 9], urgent: true },
      { id: "fallDanger", label: "หกล้มแล้วปวดมาก เดินไม่ได้ หรือศีรษะกระแทก", options: ["ไม่พบการหกล้มรุนแรง", "สงสัย (หกล้มแต่ยังไม่แน่ใจเรื่องบาดเจ็บ)", "พบชัดเจน (ปวดมาก เดินไม่ได้ ศีรษะกระแทก หรือซึมหลังล้ม)"], scores: [0, 5, 9], urgent: true },
      { id: "neglect", label: "เสี่ยงถูกทำร้าย ถูกทอดทิ้ง หรือไม่ปลอดภัย", options: ["ไม่พบสัญญาณไม่ปลอดภัย", "สงสัย (มีร่องรอย/คำบอกเล่าไม่ชัด หรืออยู่ลำพังเสี่ยง)", "พบชัดเจน (มีการทำร้าย ถูกทอดทิ้ง หรือกลัวกลับบ้าน)"], scores: [0, 6, 10], urgent: true },
      { id: "followNote", type: "textarea", label: "บันทึกปัญหาหลักและแผนติดตาม", placeholder: "เช่น เยี่ยมซ้ำ แจ้ง รพ.สต. หรือส่งต่อ" },
    ],
  },
  {
    id: "followup",
    title: "สรุปผลการประเมิน",
    aspect: "แผนติดตาม",
    image: asset("health-history"),
    note: "บันทึกภาพรวม ปัญหาหลัก และการติดตามหลังประเมิน",
    helperQuestions: [
      "จากการประเมินวันนี้ ผู้สูงอายุหรือผู้ดูแลอยากให้ช่วยติดตามเรื่องไหนก่อน",
      "ปัญหาหลักที่ควรบันทึกคืออะไร เช่น กินได้น้อย เสี่ยงล้ม ลืมกินยา หรือขาดผู้ดูแล",
      "ควรวางแผนติดตามอย่างไร เยี่ยมซ้ำเมื่อไร แจ้ง รพ.สต. หรือส่งต่อหน่วยบริการไหม",
      "ได้ให้คำแนะนำสำคัญอะไรไว้ และผู้สูงอายุหรือผู้ดูแลเข้าใจหรือทำตามได้ไหม",
    ],
    observationTips: [
      "สรุปประเด็นต่อหน้าผู้สูงอายุและผู้ดูแล เพื่อดูว่าเห็นตรงกันและยอมรับแผนติดตามหรือไม่",
      "สังเกตความพร้อมของบ้าน ผู้ดูแล และทรัพยากรจริงก่อนนัดหมายแผนติดตาม",
    ],
    questions: [
      { id: "mainProblems", type: "textarea", label: "ปัญหาหลักที่พบ", placeholder: "เช่น กินได้น้อย เสี่ยงล้ม ลืมกินยา" },
      { id: "followPlan", type: "textarea", label: "แผนติดตาม", placeholder: "เช่น เยี่ยมซ้ำภายใน 7 วัน แจ้ง รพ.สต. หรือส่งต่อ" },
      { id: "advice", type: "textarea", label: "คำแนะนำที่ให้ไว้", placeholder: "บันทึกคำแนะนำสำคัญที่ให้ผู้สูงอายุหรือผู้ดูแล" },
    ],
  },
];

const state = {};
const audioState = {};
let currentIndex = 0;
let activeRecording = null;

const formSelect = document.querySelector("#formSelect");
const formView = document.querySelector("#formView");
const progressText = document.querySelector("#progressText");
const progressBar = document.querySelector("#progressBar");
const summaryButton = document.querySelector("#summaryButton");

function init() {
  forms.forEach((form, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = `${index + 1}. ${form.title}`;
    formSelect.append(option);
  });

  formSelect.addEventListener("change", (event) => {
    currentIndex = Number(event.target.value);
    renderForm();
  });

  summaryButton.addEventListener("click", renderSummary);
  renderForm();
}

function renderForm() {
  const form = forms[currentIndex];
  formSelect.value = currentIndex;

  formView.innerHTML = `
    <header class="form-hero">
      <div>
        <p class="form-kicker">${currentIndex + 1} / ${forms.length} · ${form.aspect}</p>
        <h2 class="form-title">${form.title}</h2>
        <p class="form-note">${form.note}</p>
      </div>
      <img class="visual" src="${form.image}" alt="" />
    </header>
    <div class="form-body">
      ${renderHelperQuestions(form)}
      ${renderAudioPanel(form)}
      ${form.questions.map((question) => renderQuestion(form.id, question)).join("")}
      ${renderSectionNote(form)}
      <div class="nav-row">
        <button class="nav-button secondary" type="button" data-nav="prev">ก่อนหน้า</button>
        <button class="nav-button" type="button" data-nav="next">${currentIndex === forms.length - 1 ? "ดูสรุปผล" : "ถัดไป"}</button>
      </div>
    </div>
  `;

  formView.querySelectorAll("[data-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      setAnswer(button.dataset.form, button.dataset.question, Number(button.dataset.value));
    });
  });

  formView.querySelectorAll("[data-field]").forEach((field) => {
    field.addEventListener("input", () => {
      setField(field.dataset.form, field.dataset.question, field.value);
    });
  });

  formView.querySelectorAll("[data-audio-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.audioAction;
      if (action === "start") startRecording(form.id);
      if (action === "pause") pauseRecording(form.id);
      if (action === "complete") completeAndSendRecording(form);
      if (action === "send-upload") sendUploadedAudioFile(form.id);
    });
  });

  formView.querySelectorAll("[data-audio-upload]").forEach((field) => {
    field.addEventListener("change", () => {
      handleAudioUpload(form.id, field.files?.[0]);
    });
  });

  formView.querySelectorAll("[data-image-upload]").forEach((field) => {
    field.addEventListener("change", () => {
      handleImageUpload(field.dataset.form, field.dataset.question, field.files?.[0]);
    });
  });

  formView.querySelectorAll("[data-location-action]").forEach((button) => {
    button.addEventListener("click", () => {
      captureLocation(button.dataset.form, button.dataset.question);
    });
  });

  formView.querySelectorAll("[data-transcript-toggle]").forEach((button) => {
    button.addEventListener("click", () => toggleTranscript(form.id));
  });

  formView.querySelectorAll("[data-transcript-field]").forEach((field) => {
    field.addEventListener("input", () => {
      getAudioState(field.dataset.form).transcript = field.value;
    });
  });

  formView.querySelectorAll("[data-ai-apply]").forEach((button) => {
    button.addEventListener("click", () => {
      applyAiSuggestion(button.dataset.form, button.dataset.question, Number(button.dataset.option));
    });
  });

  formView.querySelector('[data-nav="prev"]').addEventListener("click", () => {
    currentIndex = Math.max(0, currentIndex - 1);
    renderForm();
  });

  formView.querySelector('[data-nav="next"]').addEventListener("click", () => {
    if (currentIndex === forms.length - 1) {
      renderSummary();
      return;
    }
    currentIndex += 1;
    renderForm();
  });

  updateProgress();
}

function renderHelperQuestions(form) {
  if (!form.helperQuestions?.length) return "";
  return `
    <section class="helper-card">
      <h3 class="helper-title">คำถามช่วยถามสำหรับ อสม.</h3>
      <p class="question-help">คำถามที่ใช้ถาม</p>
      <ul class="helper-list">
        ${form.helperQuestions.map((question) => `<li>${question}</li>`).join("")}
      </ul>
      ${form.observationTips?.length ? `
        <p class="question-help helper-subtitle">สิ่งที่ควรสังเกต</p>
        <ul class="helper-list">
          ${form.observationTips.map((tip) => `<li>${tip}</li>`).join("")}
        </ul>
      ` : ""}
    </section>
  `;
}

function getAudioState(formId) {
  audioState[formId] = audioState[formId] || {
    status: "idle",
    chunks: [],
    blob: null,
    audioUrl: "",
    fileName: "",
    transcript: "",
    aiSuggestions: [],
    showTranscript: false,
    error: "",
  };
  return audioState[formId];
}

function renderAudioPanel(form) {
  const audio = getAudioState(form.id);
  const isRecording = audio.status === "recording";
  const isPaused = audio.status === "paused";
  const isSending = audio.status === "sending";
  const canPause = isRecording || isPaused;
  const canComplete = isRecording || isPaused;
  const canSendUpload = Boolean(audio.blob && !canComplete && !isSending);
  const statusText = {
    idle: "ยังไม่ได้บันทึกเสียง",
    ready: "เลือกไฟล์เสียงแล้ว",
    recording: "กำลังบันทึกเสียง",
    paused: "หยุดพักการบันทึก",
    sending: "กำลังส่งเสียงไปช่วยถอดความและประเมิน",
    complete: "ถอดความและประเมินแล้ว",
    error: "ส่งเสียงไม่สำเร็จ",
  }[audio.status];

  return `
    <section class="audio-panel">
      <div class="audio-head">
        <div>
          <h3 class="audio-title">บันทึกเสียงสัมภาษณ์หัวข้อนี้</h3>
          <p class="question-help">กดเริ่ม พักได้ หรือเลือกไฟล์เสียงเดิม แล้วส่งเพื่อถอดความและให้ AI เสนอคะแนนเบื้องต้น เจ้าหน้าที่แก้คะแนนได้เสมอ</p>
        </div>
        <span class="audio-status ${audio.status}">${statusText}</span>
      </div>
      <div class="audio-controls">
        <button class="nav-button" type="button" data-audio-action="start" ${isRecording || isPaused || isSending ? "disabled" : ""}>Start</button>
        <button class="nav-button secondary" type="button" data-audio-action="pause" ${!canPause || isSending ? "disabled" : ""}>${isPaused ? "Resume" : "Pause"}</button>
        <button class="nav-button" type="button" data-audio-action="complete" ${!canComplete || isSending ? "disabled" : ""}>Complete & Send</button>
        <button class="nav-button" type="button" data-audio-action="send-upload" ${!canSendUpload ? "disabled" : ""}>Send uploaded file</button>
        <button class="nav-button secondary" type="button" data-transcript-toggle>${audio.showTranscript ? "ซ่อน transcription" : "แสดง transcription"}</button>
      </div>
      <label class="audio-upload">
        <span>อัปโหลดไฟล์เสียงที่บันทึกไว้</span>
        <input type="file" accept="audio/*" data-audio-upload ${isRecording || isPaused || isSending ? "disabled" : ""} />
      </label>
      ${audio.fileName ? `<p class="audio-file-name">ไฟล์ที่เลือก: ${escapeHtml(audio.fileName)}</p>` : ""}
      ${audio.audioUrl ? `<audio class="audio-preview" controls src="${audio.audioUrl}"></audio>` : ""}
      ${audio.error ? `<p class="audio-error">${escapeHtml(audio.error)}</p>` : ""}
      ${audio.showTranscript ? `
        <label class="transcript-label">
          Transcription
          <textarea class="note-field transcript-field" data-transcript-field data-form="${form.id}" placeholder="ข้อความถอดเสียงจะแสดงที่นี่ และแก้ไขได้">${escapeHtml(audio.transcript)}</textarea>
        </label>
      ` : ""}
    </section>
  `;
}

function renderSectionNote(form) {
  const value = state[form.id]?.sectionNote;
  return `
    <article class="question-card note-card">
      <div class="question-top">
        <div>
          <h3 class="question-title">บันทึกเพิ่มเติมสำหรับ อสม.</h3>
          <p class="question-help">รายละเอียดที่พบ คำตอบเพิ่มเติม หรือสิ่งที่แนะนำ</p>
        </div>
      </div>
      <textarea class="note-field" data-field data-form="${form.id}" data-question="sectionNote" placeholder="บันทึกรายละเอียดเพิ่มเติมของหัวข้อนี้">${escapeHtml(value ?? "")}</textarea>
    </article>
  `;
}

function renderQuestion(formId, question) {
  if (!shouldShowQuestion(formId, question)) return "";
  const value = state[formId]?.[question.id];
  const help = question.urgent ? "หากเลือกพบชัดเจน ระบบจะจัดเป็นความเสี่ยงเร่งด่วน" : "";

  if (question.type === "text" || question.type === "number" || question.type === "conditionalText") {
    return `
      <article class="question-card">
        <div class="question-top">
          <div>
            <h3 class="question-title">${question.label}</h3>
          </div>
        </div>
        <input class="${question.type === "number" ? "number-field" : "text-field"}" type="${question.type === "number" ? "number" : "text"}" data-field data-form="${formId}" data-question="${question.id}" value="${escapeHtml(value ?? "")}" placeholder="${question.placeholder ?? ""}" />
      </article>
    `;
  }

  if (question.type === "image") {
    return renderImageQuestion(formId, question);
  }

  if (question.type === "location") {
    return renderLocationQuestion(formId, question);
  }

  if (question.type === "textarea") {
    return `
      <article class="question-card">
        <div class="question-top">
          <div>
            <h3 class="question-title">${question.label}</h3>
          </div>
        </div>
        <textarea class="note-field" data-field data-form="${formId}" data-question="${question.id}" placeholder="${question.placeholder ?? ""}">${escapeHtml(value ?? "")}</textarea>
      </article>
    `;
  }

  return `
    <article class="question-card">
      <div class="question-top">
        <div>
          <h3 class="question-title">${question.label}</h3>
          ${help ? `<p class="question-help">${help}</p>` : ""}
        </div>
        <span class="required">เลือก 1 ข้อ</span>
      </div>
      <div class="choice-grid">
        ${question.options
          .map((option, index) => {
            const selected = value === index ? " is-selected" : "";
            return `<button class="choice${selected}" type="button" data-choice data-form="${formId}" data-question="${question.id}" data-value="${index}">${option}</button>`;
          })
          .join("")}
      </div>
      ${renderEvidence(formId, question)}
    </article>
  `;
}

function shouldShowQuestion(formId, question) {
  if (!question.showWhen) return true;
  return state[formId]?.[question.showWhen.questionId] === question.showWhen.value;
}

function renderImageQuestion(formId, question) {
  const image = state[formId]?.[question.id];
  return `
    <article class="question-card">
      <div class="question-top">
        <div>
          <h3 class="question-title">${question.label}</h3>
        </div>
      </div>
      <label class="image-upload">
        <span>${question.placeholder ?? "อัปโหลดรูป"}</span>
        <input type="file" accept="image/*" data-image-upload data-form="${formId}" data-question="${question.id}" />
      </label>
      ${image?.url ? `
        <figure class="image-preview-wrap">
          <img class="image-preview" src="${image.url}" alt="${escapeHtml(question.label)}" />
          <figcaption>${escapeHtml(image.name || "รูปที่อัปโหลด")}</figcaption>
        </figure>
      ` : ""}
    </article>
  `;
}

function renderLocationQuestion(formId, question) {
  const location = state[formId]?.[question.id];
  return `
    <article class="question-card">
      <div class="question-top">
        <div>
          <h3 class="question-title">${question.label}</h3>
          <p class="question-help">ใช้ตำแหน่งปัจจุบันของอุปกรณ์เพื่อช่วยระบุตำแหน่งบ้าน</p>
        </div>
      </div>
      <button class="nav-button secondary" type="button" data-location-action data-form="${formId}" data-question="${question.id}">ปักหมุดจาก GPS</button>
      ${location ? `
        <p class="location-text">${formatLocation(location)} · <a href="${locationMapUrl(location)}" target="_blank" rel="noopener">เปิดแผนที่</a></p>
      ` : ""}
      ${state[formId]?.[`${question.id}Error`] ? `<p class="audio-error">${escapeHtml(state[formId][`${question.id}Error`])}</p>` : ""}
    </article>
  `;
}

function setAnswer(formId, questionId, value) {
  state[formId] = state[formId] || {};
  state[formId][questionId] = value;
  state[formId].staffEdited = state[formId].staffEdited || {};
  state[formId].staffEdited[questionId] = true;
  state[formId].aiConfirmed = state[formId].aiConfirmed || {};
  state[formId].aiConfirmed[questionId] = false;
  renderForm();
}

function renderEvidence(formId, question) {
  const suggestion = getAiSuggestion(formId, question.id);
  if (!suggestion) return "";
  const currentValue = state[formId]?.[question.id];
  const selected = currentValue === suggestion.optionIndex;
  const edited = Boolean(state[formId]?.staffEdited?.[question.id] && !selected);
  const confirmed = Boolean(state[formId]?.aiConfirmed?.[question.id]);
  const lowConfidence = suggestion.confidence !== "high";
  const evidenceClass = [
    "evidence-box",
    confirmed ? "is-confirmed" : "",
    !confirmed && lowConfidence ? "is-low-confidence" : "",
  ].filter(Boolean).join(" ");
  return `
    <div class="${evidenceClass}">
      <div>
        <p class="evidence-title">หลักฐานจากเสียง</p>
        <p class="evidence-text">${escapeHtml(suggestion.evidence || "AI ไม่พบหลักฐานชัดเจนใน transcript")}</p>
        <p class="question-help">AI แนะนำ: ${escapeHtml(question.options[suggestion.optionIndex] ?? "ไม่ระบุ")} ${suggestion.confidence ? `· ความมั่นใจ ${escapeHtml(suggestion.confidence)}` : ""}${edited ? " · เจ้าหน้าที่เลือกคำตอบอื่น" : ""}${confirmed ? " · ยืนยันแล้ว" : ""}</p>
      </div>
      <button class="chip ai-suggestion${confirmed ? " is-selected" : ""}" type="button" data-ai-apply data-form="${formId}" data-question="${question.id}" data-option="${selected ? suggestion.optionIndex : currentValue}">ยืนยัน</button>
    </div>
  `;
}

function getAiSuggestion(formId, questionId) {
  return getAudioState(formId).aiSuggestions.find((item) => item.questionId === questionId);
}

function applyAiSuggestion(formId, questionId, optionIndex) {
  state[formId] = state[formId] || {};
  if (typeof optionIndex === "number" && !Number.isNaN(optionIndex)) {
    state[formId][questionId] = optionIndex;
  }
  state[formId].staffEdited = state[formId].staffEdited || {};
  state[formId].staffEdited[questionId] = false;
  state[formId].aiConfirmed = state[formId].aiConfirmed || {};
  state[formId].aiConfirmed[questionId] = true;
  renderForm();
}

function setField(formId, questionId, value) {
  state[formId] = state[formId] || {};
  state[formId][questionId] = value;
  state[formId].fieldEdited = state[formId].fieldEdited || {};
  state[formId].fieldEdited[questionId] = true;
  updateProgress();
}

function handleImageUpload(formId, questionId, file) {
  if (!file || !file.type.startsWith("image/")) return;
  state[formId] = state[formId] || {};
  if (state[formId][questionId]?.url) URL.revokeObjectURL(state[formId][questionId].url);
  state[formId][questionId] = {
    name: file.name,
    url: URL.createObjectURL(file),
  };
  renderForm();
}

function captureLocation(formId, questionId) {
  if (!navigator.geolocation) {
    state[formId] = state[formId] || {};
    state[formId][`${questionId}Error`] = "อุปกรณ์นี้ไม่รองรับ GPS";
    renderForm();
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (position) => {
      state[formId] = state[formId] || {};
      state[formId][questionId] = {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
        accuracy: position.coords.accuracy,
      };
      state[formId][`${questionId}Error`] = "";
      renderForm();
    },
    () => {
      state[formId] = state[formId] || {};
      state[formId][`${questionId}Error`] = "ไม่สามารถอ่านตำแหน่งได้ กรุณาตรวจสิทธิ์ GPS";
      renderForm();
    },
    { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 },
  );
}

function formatLocation(location) {
  const lat = Number(location.lat).toFixed(6);
  const lng = Number(location.lng).toFixed(6);
  const accuracy = location.accuracy ? ` ±${Math.round(location.accuracy)} ม.` : "";
  return `${lat}, ${lng}${accuracy}`;
}

function locationMapUrl(location) {
  return `https://www.google.com/maps?q=${encodeURIComponent(`${location.lat},${location.lng}`)}`;
}

async function startRecording(formId) {
  const audio = getAudioState(formId);
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
    audio.status = "error";
    audio.error = "เบราว์เซอร์นี้ยังไม่รองรับการบันทึกเสียง";
    renderForm();
    return;
  }
  if (activeRecording && activeRecording.formId !== formId) {
    getAudioState(activeRecording.formId).error = "กรุณากด Complete & Send ของหัวข้อที่กำลังบันทึกก่อน";
    renderForm();
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream, { mimeType: pickMimeType() });
    audio.chunks = [];
    audio.error = "";
    audio.status = "recording";
    audio.blob = null;
    audio.audioUrl = "";
    audio.fileName = "";
    recorder.addEventListener("dataavailable", (event) => {
      if (event.data.size) audio.chunks.push(event.data);
    });
    recorder.addEventListener("stop", () => {
      stream.getTracks().forEach((track) => track.stop());
      audio.blob = new Blob(audio.chunks, { type: recorder.mimeType || "audio/webm" });
      audio.audioUrl = URL.createObjectURL(audio.blob);
      activeRecording = null;
      sendAudioForAnalysis(formId);
    });
    audio.recorder = recorder;
    activeRecording = { formId, recorder };
    recorder.start();
  } catch (error) {
    audio.status = "error";
    audio.error = "ไม่สามารถเปิดไมโครโฟนได้ กรุณาตรวจสิทธิ์การใช้งาน";
  }
  renderForm();
}

function handleAudioUpload(formId, file) {
  const audio = getAudioState(formId);
  if (!file) return;
  if (!file.type.startsWith("audio/")) {
    audio.status = "error";
    audio.error = "กรุณาเลือกไฟล์เสียงเท่านั้น";
    renderForm();
    return;
  }
  if (activeRecording) {
    getAudioState(activeRecording.formId).error = "กรุณากด Complete & Send ของหัวข้อที่กำลังบันทึกก่อน";
    renderForm();
    return;
  }

  setAudioBlob(formId, file, file.name || `${formId}.audio`);
  audio.status = "ready";
  audio.error = "";
  audio.transcript = "";
  audio.aiSuggestions = [];
  renderForm();
}

function setAudioBlob(formId, blob, fileName) {
  const audio = getAudioState(formId);
  if (audio.audioUrl) URL.revokeObjectURL(audio.audioUrl);
  audio.blob = blob;
  audio.fileName = fileName;
  audio.audioUrl = URL.createObjectURL(blob);
}

function pauseRecording(formId) {
  const audio = getAudioState(formId);
  if (!audio.recorder) return;
  if (audio.recorder.state === "recording") {
    audio.recorder.pause();
    audio.status = "paused";
  } else if (audio.recorder.state === "paused") {
    audio.recorder.resume();
    audio.status = "recording";
  }
  renderForm();
}

function completeAndSendRecording(form) {
  const audio = getAudioState(form.id);
  if (!audio.recorder || audio.recorder.state === "inactive") return;
  audio.status = "sending";
  audio.error = "";
  audio.recorder.stop();
  renderForm();
}

function sendUploadedAudioFile(formId) {
  const audio = getAudioState(formId);
  if (!audio.blob || audio.status === "recording" || audio.status === "paused") return;
  sendAudioForAnalysis(formId);
}

async function sendAudioForAnalysis(formId) {
  const form = forms.find((item) => item.id === formId);
  const audio = getAudioState(formId);
  if (!audio.blob) return;

  audio.status = "sending";
  renderForm();

  const payload = new FormData();
  payload.append("audio", audio.blob, audio.fileName || `${formId}.webm`);
  payload.append("section", JSON.stringify({
    id: form.id,
    title: form.title,
    questions: form.questions
      .filter((question) => question.type !== "image" && question.type !== "location")
      .map((question) => ({
        id: question.id,
        label: question.label,
        type: question.type,
        options: question.options,
      })),
  }));

  try {
    const response = await fetch("/api/triage/analyze-audio", {
      method: "POST",
      body: payload,
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "ส่งเสียงไม่สำเร็จ");
    audio.transcript = result.transcript || "";
    audio.aiSuggestions = Array.isArray(result.ratings) ? result.ratings : [];
    applyAiSuggestions(form.id, audio.aiSuggestions);
    applyAiFields(form.id, result.fields);
    audio.showTranscript = true;
    audio.status = "complete";
    audio.error = "";
  } catch (error) {
    audio.status = "error";
    audio.error = error.message;
    if (window.location.protocol === "file:") {
      audio.error += " หากเปิดไฟล์แบบ file:// ให้รัน python3 index.py แล้วเปิดผ่าน http://localhost:8000";
    }
  }
  renderForm();
}

function toggleTranscript(formId) {
  const audio = getAudioState(formId);
  audio.showTranscript = !audio.showTranscript;
  renderForm();
}

function applyAiSuggestions(formId, suggestions) {
  state[formId] = state[formId] || {};
  state[formId].staffEdited = state[formId].staffEdited || {};
  state[formId].aiConfirmed = state[formId].aiConfirmed || {};
  suggestions.forEach((suggestion) => {
    if (state[formId].staffEdited[suggestion.questionId]) return;
    if (typeof suggestion.optionIndex !== "number") return;
    state[formId][suggestion.questionId] = suggestion.optionIndex;
    state[formId].staffEdited[suggestion.questionId] = false;
    state[formId].aiConfirmed[suggestion.questionId] = false;
  });
  updateProgress();
}

function applyAiFields(formId, fields) {
  if (!Array.isArray(fields)) return;
  state[formId] = state[formId] || {};
  state[formId].fieldEdited = state[formId].fieldEdited || {};
  fields.forEach((field) => {
    if (state[formId].fieldEdited[field.fieldId]) return;
    if (field.value === undefined || field.value === "") return;
    state[formId][field.fieldId] = field.value;
  });
  updateProgress();
}

function pickMimeType() {
  const options = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"];
  return options.find((type) => MediaRecorder.isTypeSupported(type)) || "";
}

function calculate() {
  const aspects = forms.map((form) => {
    let score = 0;
    let max = 0;
    let urgent = false;
    let answered = 0;
    const scoredQuestions = form.questions.filter((question) => question.options);

    scoredQuestions.forEach((question) => {
      const answer = state[form.id]?.[question.id];
      max += Math.max(...question.scores);
      if (typeof answer === "number") {
        answered += 1;
        score += question.scores[answer];
        urgent = urgent || Boolean(question.urgent && question.scores[answer] >= 6);
      }
    });

    return {
      id: form.id,
      name: form.aspect,
      title: form.title,
      score,
      max,
      urgent,
      answered,
      total: scoredQuestions.length,
      percent: max ? Math.round((score / max) * 100) : 0,
    };
  });

  const totalScore = aspects.reduce((sum, item) => sum + item.score, 0);
  const maxScore = aspects.reduce((sum, item) => sum + item.max, 0);
  const urgent = aspects.some((item) => item.urgent);
  const percent = maxScore ? Math.round((totalScore / maxScore) * 100) : 0;
  const level = getRiskLevel(percent, urgent);

  return { aspects, totalScore, maxScore, percent, urgent, level };
}

function getRiskLevel(percent, urgent) {
  if (urgent || percent >= 55) return { label: "แดง ส่งต่อเร่งด่วน", className: "red" };
  if (percent >= 38) return { label: "ส้ม แจ้งเจ้าหน้าที่ประเมินเพิ่ม", className: "orange" };
  if (percent >= 20) return { label: "เหลือง ติดตาม/ให้คำแนะนำ", className: "yellow" };
  return { label: "เขียว ดูแลต่อเนื่องตามปกติ", className: "" };
}

function renderSummary() {
  const result = calculate();
  const topAspects = [...result.aspects]
    .filter((item) => item.score > 0)
    .sort((a, b) => b.percent - a.percent)
    .slice(0, 4);

  formSelect.value = forms.length - 1;

  formView.innerHTML = `
    <header class="form-hero">
      <div>
        <p class="form-kicker">12 / 12 · Summary</p>
        <h2 class="form-title">สรุปคะแนนและภาพรวมผู้สูงอายุ</h2>
        <p class="form-note">แสดงความเสี่ยงรวมและทุกมิติที่ประเมิน เพื่อช่วยวางแผนติดตามหรือส่งต่อ</p>
      </div>
      <img class="visual" src="${asset("emergency")}" alt="" />
    </header>
    <div class="form-body summary-layout">
      ${renderGeneralSummary()}

      <section class="score-grid">
        <article class="score-card">
          <p class="score-value">${result.totalScore}</p>
          <p class="score-label">คะแนนความเสี่ยงรวม</p>
        </article>
        <article class="score-card">
          <p class="score-value">${result.percent}%</p>
          <p class="score-label">สัดส่วนความเสี่ยง</p>
        </article>
        <article class="score-card">
          <p class="score-value">${countAnswered()}</p>
          <p class="score-label">คำตอบที่บันทึกแล้ว</p>
        </article>
        <article class="score-card">
          <span class="risk-pill ${result.level.className}">${result.level.label}</span>
        </article>
      </section>

      <section class="aspect-grid">
        ${result.aspects.map(renderAspectCard).join("")}
      </section>

      <section class="question-card">
        <h3 class="question-title">ประเด็นที่ควรดูแลก่อน</h3>
        <ul class="recommendations">
          ${renderRecommendations(result, topAspects)}
        </ul>
      </section>

      ${renderSectionNotesSummary()}

      <div class="nav-row">
        <button class="nav-button secondary" type="button" data-back-form>กลับไปแก้ไขแบบฟอร์ม</button>
        <button class="nav-button" type="button" data-print>พิมพ์/บันทึก PDF</button>
      </div>
    </div>
  `;

  formView.querySelector("[data-back-form]").addEventListener("click", renderForm);
  formView.querySelector("[data-print]").addEventListener("click", () => window.print());
  updateProgress();
}

function renderGeneralSummary() {
  const general = state.general || {};
  const generalForm = forms.find((form) => form.id === "general");
  const informantType = general.informantType === 1 ? "บุคคลอื่น" : "ผู้สูงอายุเอง";
  const rows = [
    ["ชื่อ อสม. ผู้สัมภาษณ์", general.interviewerName],
    ["ชื่อ-สกุลผู้สูงอายุ", general.name],
    ["อายุ", general.age ? `${general.age} ปี` : ""],
    ["เบอร์ติดต่อผู้สูงอายุ", general.elderPhone],
    ["ผู้ให้ข้อมูล", informantType],
    ["ชื่อผู้ให้ข้อมูล", general.informantType === 1 ? general.informantName : ""],
    ["ความสัมพันธ์", general.informantType === 1 ? general.informantRelation : ""],
    ["เบอร์ติดต่อผู้ให้ข้อมูล", general.informantType === 1 ? general.informantPhone : ""],
    ["ที่อยู่", general.address],
    ["พิกัดบ้าน", general.homeLocation ? formatLocation(general.homeLocation) : ""],
    ["อาศัยอยู่กับใคร", optionLabel(generalForm, "living", general.living)],
    ["ผู้ดูแลหลัก", optionLabel(generalForm, "caregiver", general.caregiver)],
    ["สิทธิการรักษา", optionLabel(generalForm, "welfare", general.welfare)],
  ].filter(([, value]) => value !== undefined && value !== "");

  return `
    <section class="question-card general-summary">
      <div class="question-top">
        <div>
          <h3 class="question-title">ข้อมูลทั่วไป</h3>
          <p class="question-help">รายละเอียดสำหรับเอกสารสรุปผลการประเมิน</p>
        </div>
      </div>
      <div class="summary-detail-grid">
        ${rows.map(([label, value]) => `
          <div class="summary-detail-item">
            <span>${label}</span>
            <strong>${escapeHtml(value)}</strong>
          </div>
        `).join("")}
      </div>
      ${general.homeLocation ? `<p class="location-text"><a href="${locationMapUrl(general.homeLocation)}" target="_blank" rel="noopener">เปิดตำแหน่งบ้านในแผนที่</a></p>` : ""}
      ${general.homePhoto?.url ? `
        <figure class="summary-home-photo">
          <img src="${general.homePhoto.url}" alt="รูปหน้าบ้าน" />
          <figcaption>รูปหน้าบ้าน${general.homePhoto.name ? ` · ${escapeHtml(general.homePhoto.name)}` : ""}</figcaption>
        </figure>
      ` : ""}
    </section>
  `;
}

function renderSectionNotesSummary() {
  return `
    <section class="question-card section-notes-summary">
      <div class="question-top">
        <div>
          <h3 class="question-title">บันทึกเพิ่มเติมสำหรับ อสม.</h3>
          <p class="question-help">แสดงทุกหัวข้อไว้ท้ายเอกสาร แม้หัวข้อนั้นยังไม่มีบันทึก</p>
        </div>
      </div>
      <div class="section-note-list">
        ${forms.map((form, index) => `
          <article class="section-note-item">
            <h4>${index + 1}. ${form.title}</h4>
            <p>${escapeHtml(state[form.id]?.sectionNote || "")}</p>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function optionLabel(form, questionId, value) {
  const question = form?.questions.find((item) => item.id === questionId);
  return typeof value === "number" ? question?.options?.[value] : "";
}

function renderAspectCard(item) {
  const completed = item.total ? Math.round((item.answered / item.total) * 100) : 100;
  const riskClass = getRiskLevel(item.percent, item.urgent).className;
  return `
    <article class="aspect-card">
      <div class="aspect-head">
        <h3 class="aspect-name">${item.name}</h3>
        <span class="aspect-score">${item.score}/${item.max}</span>
      </div>
      <div class="mini-track" aria-label="risk">
        <div class="mini-bar ${riskClass}" style="width:${item.percent}%"></div>
      </div>
      <p class="question-help">${item.title} · กรอกแล้ว ${completed}%</p>
    </article>
  `;
}

function renderRecommendations(result, topAspects) {
  const items = [];
  if (result.urgent) {
    items.push("พบสัญญาณเร่งด่วน ควรแจ้งเจ้าหน้าที่หรือส่งต่อทันทีตามแนวทางพื้นที่");
  }
  topAspects.forEach((item) => {
    items.push(`${item.name}: คะแนนเด่น ${item.score}/${item.max} ควรวางแผนติดตามเฉพาะด้าน`);
  });
  if (!items.length) {
    items.push("ยังไม่พบความเสี่ยงเด่นจากคำตอบที่บันทึก ควรติดตามตามรอบปกติ");
  }
  items.push("แบบประเมินนี้ใช้เพื่อคัดกรองเบื้องต้น ไม่ใช้แทนการวินิจฉัยของแพทย์");
  return items.map((item) => `<li>${item}</li>`).join("");
}

function countAnswered() {
  return forms.reduce((sum, form) => {
    const sectionNote = state[form.id]?.sectionNote;
    return (
      sum +
      (sectionNote !== undefined && sectionNote !== "" ? 1 : 0) +
      form.questions.filter((question) => {
        const value = state[form.id]?.[question.id];
        return value !== undefined && value !== "";
      }).length
    );
  }, 0);
}

function countQuestions() {
  return forms.reduce((sum, form) => sum + form.questions.length + 1, 0);
}

function updateProgress() {
  const total = countQuestions();
  const answered = countAnswered();
  const percent = total ? Math.round((answered / total) * 100) : 0;
  progressText.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

init();
