# ICP LADDA AI Guide 🚀

คู่มือการใช้งาน OpenWebUI สำหรับลูกค้า ICP LADDA - เรียนรู้การใช้งาน AI หลากหลายรูปแบบอย่างมืออาชีพ

![ICP LADDA Logo](https://www.icpladda.com/wp-content/uploads/2019/10/logo.png)

## 🎯 ภาพรวมโปรเจ็กต์

เว็บไซต์คู่มือการใช้งาน AI ที่ครบครันสำหรับลูกค้า ICP LADDA ช่วยให้ผู้ใช้สามารถใช้งาน ChatGPT, Claude, Gemini, Perplexity และ AI อื่นๆ ได้อย่างมีประสิทธิภาพ พร้อมเทคนิค RTC Framework และฟีเจอร์การอัปโหลดภาพประกอบ

### ✨ จุดเด่น

- 🎨 **ดีไซน์สวยงาม** - ใช้ธีมสี ICP และ responsive design
- 📚 **คู่มือครบครัน** - ครอบคลุมทุกฟีเจอร์ของ OpenWebUI
- 🧠 **เทคนิค RTC** - เรียนรู้การเขียน Prompt แบบมืออาชีพพร้อมตัวอย่างจริง
- 🖼️ **อัปโหลดภาพ** - เพิ่มภาพประกอบในคู่มือได้
- 📱 **Mobile Responsive** - ใช้งานได้ทุกขขนาดหน้าจอ

## 🏗️ โครงสร้างเว็บไซต์

### 📄 หน้าหลัก
- **ไฟล์**: `index.html`
- **คำอธิบาย**: หน้าแรกแสดงภาพรวมของ AI ที่รองรับและขั้นตอนการเริ่มต้น
- **ฟีเจอร์พิเศษ**: เครื่องมืออัปโหลดภาพสำหรับผู้ดูแล

### 🔐 การเข้าสู่ระบบ
- **ไฟล์**: `login-guide.html`
- **เนื้อหา**:
  - URL สำหรับเข้าสู่ระบบ OpenWebUI
  - ขั้นตอนการ Login ทีละขั้น
  - การตั้งค่าครั้งแรก
  - การแก้ไขปัญหาที่พบบ่อย

### ⚙️ การตั้งค่า
- **ไฟล์**: `settings-guide.html`
- **เนื้อหา**:
  - การตั้งค่าโปรไฟล์และภาษา
  - การปรับแต่งหน้าจอ (ธีม, ฟอนต์, เลย์เอาต์)
  - การจัดการประวัติการสนทนา
  - การสำรองข้อมูลและรีเซ็ต

### 🤖 การเลือกและตั้งค่า AI Models
- **ไฟล์**: `ai-models-guide.html`
- **เนื้อหา**:
  - รายละเอียดครบถ้วนของ AI Models ทั้งหมด (ChatGPT, Claude, Gemini, Perplexity)
  - เปรียบเทียบความสามารถและคุณสมบัติของแต่ละ AI
  - คำแนะนำการเลือก AI Model ตามประเภทงาน
  - ตัวอย่างการใช้งานแต่ละ AI Model
- **ฟีเจอร์พิเศษ**: 
  - Animated floating cards และ interactive comparison table
  - Responsive design พร้อม smooth animations

### 🎛️ ฟีเจอร์ OpenWebUI
- **ไฟล์**: `features-guide.html`
- **เนื้อหา**:
  - ฟีเจอร์การสนทนา (สลับ AI, ประวัติ, หลายเธรด)
  - การจัดการไฟล์ (อัปโหลดเอกสาร, วิเคราะห์รูปภาพ)
  - ฟีเจอร์ขั้นสูง (Code Assistant, Custom Instructions, Plugins)
  - เครื่องมือเพิ่มผลผลิต (Templates, Export)

### 💡 ตัวอย่าง Prompt แบบ RTC
- **ไฟล์**: `prompt-examples.html`
- **เนื้อหา**:
  - อธิบายเทคนิค Role-Task-Context (RTC)
  - ตัวอย่าง Prompt แบ่งตามหมวดหมู่:
    - 💼 ธุรกิจ (การตลาด, วิเคราะห์คู่แข่ง)
    - 🎓 การศึกษา (แผนการเรียน, อธิบายแนวคิด)
    - 🎨 สร้างสรรค์ (เนื้อหาโซเชียล, เรื่องสั้น)
    - 📊 วิเคราะห์ (แนวโน้มตลาด, ข้อมูลลูกค้า)
    - 👤 ส่วนตัว (ท่องเที่ยว, ฟิตเนส)
  - เครื่องมือสร้าง Prompt อัตโนมัติ
  - เคล็ดลับการเขียน Prompt ที่ดี

## 🎨 ระบบดิไซน์

### สีหลัก (ICP Theme)
```css
--primary-color: #4A5FDF
--primary-dark: #3B4EC7
--primary-light: #6B7EE6
--secondary-color: #5B6CD9
--accent-color: #7B8DEF
```

### ฟอนต์
- **หัวข้อ**: Kanit (สำหรับภาษาไทย)
- **เนื้อหา**: Inter (สำหรับความอ่านง่าย)

### Component หลัก
- Navigation Bar พร้อม Mobile Menu
- Hero Section แบบ Gradient
- Card Layout สำหรับเนื้อหา
- Interactive Elements (Tabs, Accordion, Modal)
- Image Upload Zone

## 🛠️ เทคโนโลยีที่ใช้

### Frontend
- **HTML5** - โครงสร้างหน้าเว็บ
- **CSS3** - การออกแบบและ Animation
- **Vanilla JavaScript** - การโต้ตอบและฟังก์ชัน
- **Font Awesome** - ไอคอน
- **Google Fonts** - ฟอนต์

### ไลบรารี่ CDN
```html
<!-- Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">

<!-- Icons -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css">
```

### ฟีเจอร์ JavaScript
- 🖼️ **Image Upload System** - อัปโหลดและแสดงภาพ
- 🎛️ **Interactive Settings** - การตั้งค่าแบบ Real-time
- 🏗️ **Prompt Builder** - เครื่องมือสร้าง Prompt
- 📱 **Responsive Navigation** - เมนูที่รองรับมือถือ
- 💾 **LocalStorage Management** - บันทึกการตั้งค่า
- 🔄 **Theme Switching** - เปลี่ยนธีมได้
- 📋 **Copy to Clipboard** - คัดลอกได้ง่าย

## 📁 โครงสร้างไฟล์

```
/
├── index.html                 # หน้าแรก
├── login-guide.html          # คู่มือการเข้าสู่ระบบ
├── settings-guide.html       # คู่มือการตั้งค่า
├── ai-models-guide.html      # คู่มือการเลือก AI Models
├── features-guide.html       # ฟีเจอร์ OpenWebUI
├── prompt-examples.html      # ตัวอย่าง Prompt RTC
├── css/
│   ├── style.css            # CSS หลัก
│   ├── ai-models.css        # CSS สำหรับหน้า AI Models
│   ├── admin-auth.css       # CSS สำหรับระบบผู้ดูแล
│   ├── guide-pages.css      # CSS สำหรับหน้าคู่มือ
│   └── prompt-examples.css  # CSS สำหรับหน้า Prompt
├── js/
│   ├── main.js             # JavaScript หลัก
│   ├── admin-auth.js       # ระบบยืนยันตัวตนผู้ดูแล
│   ├── ai-models.js        # JavaScript สำหรับ AI Models
│   ├── guide-pages.js      # JavaScript สำหรับหน้าคู่มือ
│   ├── prompt-builder.js   # เครื่องมือสร้าง Prompt
│   ├── settings.js         # การจัดการการตั้งค่า
│   └── features.js         # ฟีเจอร์โต้ตอบ
└── README.md               # เอกสารนี้
```

## 🚀 การติดตั้งและใช้งาน

### 1. การติดตั้งเบื้องต้น
```bash
# Clone หรือดาวน์โหลดโปรเจ็กต์
git clone [repository-url]

# เปิดไฟล์ในเว็บเซิร์ฟเวอร์
# ใช้ Live Server ใน VS Code หรือเซิร์ฟเวอร์อื่นๆ
```

### 2. การใช้งานพื้นฐาน
1. เปิด `index.html` ในเบราว์เซอร์
2. เลือกหมวดหมู่ที่ต้องการเรียนรู้
3. ทำตามคู่มือในแต่ละหน้า

### 3. การใช้งานสำหรับผู้ดูแล 👨‍💼
1. คลิกปุ่ม "เข้าสู่ระบบผู้ดูแล" ในหน้าที่มีการอัปโหลดรูป
2. ใช้ข้อมูลการเข้าสู่ระบบ:
   - **ชื่อผู้ใช้**: `icp_admin`
   - **รหัสผ่าน**: `ladda2024!`
3. อัปโหลดภาพประกอบในคู่มือ
4. จัดการรูปภาพที่อัปโหลดแล้ว
5. ออกจากระบบเมื่อใช้งานเสร็จ

### 3. การปรับแต่ง
- แก้ไข CSS ใน `/css/` สำหรับสีและสไตล์
- เพิ่มฟังก์ชันใน `/js/` สำหรับการโต้ตอบ
- อัปเดตเนื้อหาในไฟล์ HTML

## 🎯 ฟีเจอร์หลัก

### 1. ระบบยืนยันตัวตนผู้ดูแล 🔐
```javascript
// ฟีเจอร์ความปลอดภัย
- ระบบ Login แบบ Session-based
- การเข้ารหัสข้อมูล LocalStorage
- หมดเวลา Session อัตโนมัติ (24 ชั่วโมง)
- ป้องกันการเข้าถึงฟีเจอร์อัปโหลดโดยไม่ได้รับอนุญาต
- UI ที่แสดงสถานะผู้ดูแลแบบ Real-time
```

### 2. เครื่องมืออัปโหลดภาพ 📷
```javascript
// ฟีเจอร์การอัปโหลด (Admin Only)
- รองรับ Drag & Drop
- ไฟล์ได้สูงสุด 5MB
- รูปแบบ: JPG, PNG, GIF
- แสดงตัวอย่างทันที
- จัดเก็บใน LocalStorage
- ป้องกันการเข้าถึงโดยไม่ได้รับอนุญาต
```

### 3. ระบบ RTC Framework
```
Role (บทบาท) + Task (งาน) + Context (บริบท) = Prompt ที่มีประสิทธิภาพ
```

### 3. การจัดการการตั้งค่า
- Theme Switching (Light/Dark/Auto)
- Font Size Adjustment
- Language Selection
- Backup & Restore

### 4. ระบบนำทาง
- Breadcrumb Navigation
- Quick Links
- Mobile-Friendly Menu
- Smooth Scrolling

## 📊 การวิเคราะห์และติดตาม

### LocalStorage Data
- `preferred-theme`: ธีมที่เลือก
- `font-size`: ขนาดฟอนต์
- `uploadedImages`: รูปภาพที่อัปโหลด
- `savedPrompts`: Prompt ที่บันทึก
- `icp_ladda_admin_session`: Session ผู้ดูแล (เข้ารหัส)
- การตั้งค่าต่างๆ ของผู้ใช้

### การวัดผล
- เวลาการใช้งานในแต่ละหน้า
- การคลิกและการโต้ตอบ
- การใช้เครื่องมือต่างๆ
- การดาวน์โหลดและแชร์

## 🔧 การบำรุงรักษา

### การเปลี่ยนรหัสผ่านผู้ดูแล 🔐
```javascript
// แก้ไขใน js/admin-auth.js
this.adminCredentials = {
    username: 'icp_admin',
    password: 'รหัสผ่านใหม่'  // เปลี่ยนที่นี่
};
```

### การอัปเดตเนื้อหา
1. แก้ไขไฟล์ HTML สำหรับเนื้อหาใหม่
2. อัปเดต Prompt Examples ใน `prompt-examples.html`
3. เพิ่ม AI Models ใหม่ใน `settings-guide.html`

### การปรับปรุงฟีเจอร์
- เพิ่มภาษาอื่นๆ
- ปรับปรุงระบบค้นหา
- เพิ่ม AI Models ใหม่
- ปรับปรุง UX/UI

### การแก้ไขบั๊ก
- ตรวจสอบ Console Errors
- ทดสอบบนอุปกรณ์ต่างๆ
- ตรวจสอบ Cross-browser Compatibility

## 🎪 ฟีเจอร์พิเศษ

### Accessibility
- คีย์บอร์ดนำทาง
- Alt Text สำหรับภาพ
- ARIA Labels
- ขนาดฟอนต์ปรับได้

### Performance
- Lazy Loading สำหรับภาพ
- CSS/JS Minification
- Image Optimization
- Caching Strategy

### SEO
- Meta Tags
- Open Graph Tags
- Structured Data
- Mobile-Friendly

## 🚧 การพัฒนาต่อ

### แผนระยะสั้น
- [ ] เพิ่มระบบค้นหาในเว็บไซต์
- [ ] ปรับปรุง Mobile Experience
- [ ] เพิ่ม Print-friendly Version
- [ ] แปลเป็นภาษาอังกฤษ

### แผนระยะยาว
- [ ] เชื่อมต่อกับ CMS
- [ ] ระบบผู้ใช้และการเข้าสู่ระบบ
- [ ] Analytics Dashboard


## 🤝 การมีส่วนร่วม

### การรายงานปัญหา
1. สร้าง Issue ใน Repository
2. อธิบายปัญหาอย่างละเอียด
3. แนบ Screenshot ถ้าเป็นไปได้
4. ระบุเบราว์เซอร์และ OS

### การพัฒนา
1. Fork Repository
2. สร้าง Feature Branch
3. Commit การเปลี่ยนแปลง
4. สร้าง Pull Request

## 🔒 ความปลอดภัย

### การจัดการข้อมูล
- ไม่เก็บข้อมูลส่วนตัวบนเซิร์ฟเวอร์
- ใช้ LocalStorage สำหรับการตั้งค่า
- รูปภาพเก็บเฉพาะในเบราว์เซอร์
- ไม่มีการส่งข้อมูลออกนอกเว็บไซต์

### Best Practices
- Input Validation
- XSS Protection
- HTTPS Only
- Content Security Policy

## 📞 การติดต่อและสนับสนุน

### ข้อมูลติดต่อ ICP LADDA
- **อีเมล**: support@icpladda.com
- **โทร**: 02-123-4567
- **เว็บไซต์**: https://icpladda.com

### การสนับสนุนทางเทคนิค
- เอกสารการใช้งานใน README นี้
- คู่มือแต่ละหน้าในเว็บไซต์
- FAQ ในหน้าการเข้าสู่ระบบ

---

## 🏆 สรุป

เว็บไซต์คู่มือ ICP LADDA AI Guide เป็นเครื่องมือที่ครอบคลุมสำหรับการเรียนรู้และใช้งาน OpenWebUI อย่างมีประสิทธิภาพ พร้อมด้วยฟีเจอร์ที่ทันสมัยและการออกแบบที่ใช้งานง่าย

### ความพร้อมใช้งาน ✅
- ✅ หน้าหลักพร้อมการอัปโหลดภาพ
- ✅ คู่มือการเข้าสู่ระบบแบบครบครัน
- ✅ การตั้งค่าและปรับแต่งระบบ
- ✅ ฟีเจอร์ทั้งหมดของ OpenWebUI
- ✅ ตัวอย่าง Prompt แบบ RTC Framework
- ✅ เครื่องมือสร้าง Prompt อัตโนมัติ
- ✅ Responsive Design สำหรับทุกอุปกรณ์

### URL สำคัญ
- **หน้าหลัก**: `index.html`
- **การเข้าสู่ระบบ**: `login-guide.html`
- **การตั้งค่า**: `settings-guide.html`
- **ฟีเจอร์**: `features-guide.html`
- **ตัวอย่าง Prompt**: `prompt-examples.html`

เมื่อต้องการ deploy เว็บไซต์ กรุณาใช้ **Publish tab** เพื่อทำการ deploy อย่างปลอดภัยและรวดเร็ว

---

*สร้างด้วย ❤️ โดย ICP LADDA - 100 ปี แห่งการนำเสนอเทคโนโลยี AI ที่ล้ำสมัย*