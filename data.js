// ===== แก้ข้อมูลทั้งหมดที่นี่ที่เดียว (ใช้ร่วมกันทั้งเว็บหลักและหน้า Terminal) =====
// ค่าที่เป็น "" คือที่ว่าง จะแสดงเป็นกรอบประ รอใส่ข้อมูลจริง
const PROFILE = {
  name: "Apipor Srikomat",        // ชื่อ
  role: "Developer",        // สายงาน
  bio: "ผมชอบสร้างสิ่งที่ใช้งานได้จริง ตั้งแต่หุ่นยนต์อัตโนมัติด้วย ROS และ OpenCV ไปจนถึงเว็บไซต์และ EA บอทเทรด พร้อมรางวัลเหรียญทองจากเวทีอาชีวศึกษาระดับชาติ",         // แนะนำตัวสั้นๆ
};

const WORKS = [
  // { title, desc, image (รูปหลัก), gallery: [รูปเสริม...], tags: [...], link }
  {
    title: "การแข่งขันหุ่นยนต์อาชีวศึกษา ระดับชาติ ชิงถ้วยพระราชทานฯ ปี 2567",
    badge: "ผลงานระดับชาติ",
    desc: "หุ่นยนต์ ABU ได้รับรางวัลระดับเหรียญทอง ลำดับที่ 6 และรางวัลศิลปะยอดเยี่ยม และได้รับเลือกเป็นตัวแทนอาชีวศึกษา\n\nหุ่นยนต์อัตโนมัติที่พัฒนาด้วย ROS1 บน Raspberry Pi 5 ควบคุมการทำงานร่วมกับ ESP32 ใช้มอเตอร์ Encoder และเซนเซอร์ LiDAR, IMU เพื่อการเคลื่อนที่แม่นยำและนำทางอย่างมีเสถียรภาพ โดยปีนี้มีความยากคือต้องมีการเขียนหรือพัฒนาโมเดล Machine Learning (ML) มาตรวจจับสีของลูกบอลเพื่อทำภารกิจ",
    image: "images/award.jpg",
    gallery: ["images/robot-1.png", "images/robot-2.png", "images/robot-3.png"],
    tags: ["ROS1", "Raspberry Pi 5", "ESP32", "LiDAR", "IMU", "Encoder", "Machine Learning"],
    link: "",
  },
  {
    title: "หุ่นยนต์อัตโนมัติในงานอุตสาหกรรม และหุ่นยนต์บริการอัจฉริยะ",
    badge: "เหรียญทอง และ เหรียญเงิน",
    desc: "หุ่นยนต์อัตโนมัติในงานอุตสาหกรรม ได้รับรางวัลระดับเหรียญทอง ลำดับที่ 5 และรางวัลเทคนิคยอดเยี่ยม\nหุ่นยนต์บริการอัจฉริยะ ได้รับรางวัลระดับเหรียญเงิน ลำดับที่ 9\n\nหุ่นยนต์ทั้ง 2 ตัวพัฒนาด้วย ROS1 ทั้งคู่ แต่แตกต่างกันตรงที่ หุ่นยนต์อัตโนมัติในงานอุตสาหกรรมต้องเขียน OpenCV เพื่ออ่านสีของคลังสินค้าเพื่อทำภารกิจ ส่วนหุ่นยนต์บริการอัจฉริยะต้องปรับค่า Parameter ต่างๆ บน ROS ให้สอดคล้องกับสภาพแวดล้อม",
    image: "images/work2-13.png",
    gallery: ["images/work2-10.png", "images/work2-11.png", "images/work2-12.png"],
    tags: ["ROS1", "OpenCV", "ROS Parameter Tuning"],
    link: "",
  },
];

const SKILLS = [
  "พัฒนาเว็บไซต์", "พัฒนาหุ่นยนต์ (ROS)", "พัฒนา EA บอทเทรด (Expert Advisor)",
];

const CONTACTS = [
  { label: "LINE", value: "faqbank2548", href: "https://line.me/ti/p/~faqbank2548", copy: true },
  { label: "โทร", value: "099-814-8914", href: "tel:0998148914", copy: true },
  { label: "อีเมล", value: "bank2548kok@gmail.com", href: "mailto:bank2548kok@gmail.com", copy: true },
  { label: "Facebook", value: "Bank euu", href: "" },
  { label: "GitHub", value: "CKP2003-lang", href: "https://github.com/CKP2003-lang" },
  { label: "Instagram", value: "aphi.xp", href: "https://instagram.com/aphi.xp" },
];

// ภาษาที่ใช้ (อ้างอิงจากสถิติภาษาใน GitHub ที่ให้มา)
const LANGS = ["Dart", "HTML", "CSS", "JavaScript", "TypeScript", "C++", "PostgreSQL (PL/pgSQL)", "CMake"];
// ==========================================

const STATS = [
  { n: "2", label: "เหรียญทอง" },
  { n: "1", label: "เหรียญเงิน" },
  { n: "2", label: "รางวัลยอดเยี่ยม (เทคนิค, ศิลปะ)" },
  { n: "4", label: "เกียรติบัตร" },
];
const TYPED = ["Developer", "Robotics · ROS", "Web Development", "EA Bot Trading"];

// เกียรติบัตร [วันที่, ชื่อโครงการ]
const CERTS = [
  ["20 มีนาคม 2566", "การใช้เทคโนโลยีดิจิทัลเพื่อการเรียนรู้ในยุคปัจจุบัน"],
  ["29 เมษายน 2566", "เทคโนโลยีและนวัตกรรมเพื่อการประกอบอาชีพในอนาคต"],
  ["24 พฤษภาคม 2566", "อาชีวศึกษา สร้างงาน สร้างอนาคต"],
  ["26 มิถุนายน 2566", "ก้าวสู่อนาคต ด้วยทักษะอาชีพที่ยั่งยืน"],
];

window.SITE_DATA = { PROFILE, WORKS, SKILLS, CONTACTS, LANGS, STATS, TYPED, CERTS };
