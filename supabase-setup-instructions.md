# Supabase Setup Instructions
## การติดตั้งและตั้งค่า Supabase สำหรับ ICP LADDA AI Guide

---

## 📋 ขั้นตอนการติดตั้ง

### 1. เตรียม Supabase Project

#### ✅ ข้อมูลที่มีอยู่แล้ว:
- **Supabase URL**: `https://zvaeftfwiewfsyusjqnp.supabase.co`
- **Service Role Key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
- **Storage URL**: `https://zvaeftfwiewfsyusjqnp.storage.supabase.co/storage/v1/s3`

### 2. สร้างฐานข้อมูล

#### 🗄️ รัน SQL Script:
1. เข้าสู่ Supabase Dashboard
2. ไปที่ **SQL Editor**
3. รัน script จากไฟล์ `supabase-schema.sql`
4. ตรวจสอบให้แน่ใจว่าตารางทั้งหมดถูกสร้างเรียบร้อย

#### 📊 ตารางที่จะถูกสร้าง:
- `users` - ข้อมูลผู้ใช้
- `admin_sessions` - Session ผู้ดูแล
- `images` - รูปภาพที่อัปโหลด
- `prompts` - Prompt ที่สร้าง
- `user_settings` - การตั้งค่าผู้ใช้
- `usage_analytics` - สถิติการใช้งาน
- `feedback` - ความคิดเห็น
- `prompt_categories` - หมวดหมู่ Prompt

### 3. ตั้งค่า Storage

#### 📁 สร้าง Storage Bucket:
1. ไปที่ **Storage** ใน Supabase Dashboard
2. สร้าง bucket ใหม่ชื่อ `images`
3. ตั้งค่า public access เป็น `true`

#### 🔧 หรือใช้ SQL Command:
```sql
INSERT INTO storage.buckets (id, name, public) 
VALUES ('images', 'images', true);
```

#### 🛡️ ตั้งค่า Storage Policy:
```sql
-- Policy สำหรับอัปโหลดรูป (Admin เท่านั้น)
CREATE POLICY "Admin can upload images" ON storage.objects 
FOR INSERT WITH CHECK (bucket_id = 'images');

-- Policy สำหรับดูรูป (ทุกคนดูได้)
CREATE POLICY "Anyone can view images" ON storage.objects 
FOR SELECT USING (bucket_id = 'images');

-- Policy สำหรับลบรูป (Admin เท่านั้น)
CREATE POLICY "Admin can delete images" ON storage.objects 
FOR DELETE USING (bucket_id = 'images');
```

### 4. เพิ่ม Supabase ไฟล์ในโปรเจ็กต์

#### 📝 อัปเดตไฟล์ HTML ทั้งหมด:

**เพิ่ม script tags ก่อน closing `</body>` tag:**
```html
<script src="js/supabase-client.js"></script>
<script src="js/supabase-integration.js"></script>
```

#### 📄 ลำดับการโหลด script ที่ถูกต้อง:
```html
<!-- อัปเดตในทุกไฟล์ .html -->
<script src="js/admin-auth.js"></script>
<script src="js/supabase-client.js"></script>
<script src="js/supabase-integration.js"></script>
<script src="js/main.js"></script>
<!-- scripts อื่นๆ -->
```

---

## 🧪 การทดสอบการเชื่อมต่อ

### ทดสอบผ่าน Browser Console:

#### 1. เชื่อมต่อฐานข้อมูล:
```javascript
// ตรวจสอบการเชื่อมต่อ
supabaseClient.healthCheck()
.then(result => console.log('Connection:', result))
.catch(error => console.error('Error:', error));
```

#### 2. ทดสอบ Storage:
```javascript
// ทดสอบ upload (ต้อง login admin ก่อน)
const fileInput = document.createElement('input');
fileInput.type = 'file';
fileInput.accept = 'image/*';
fileInput.onchange = async (e) => {
    const file = e.target.files[0];
    const result = await supabaseClient.uploadImage(file);
    console.log('Upload result:', result);
};
fileInput.click();
```

#### 3. ทดสอบ Analytics:
```javascript
// ทดสอบการบันทึก event
supabaseClient.trackEvent({
    event_type: 'test_event',
    data: { message: 'Hello from console!' }
});
```

---

## 🔧 การกำหนดค่าขั้นสูง

### Environment Variables (Optional):

#### สร้างไฟล์ `.env` (ถ้าต้องการ):
```env
SUPABASE_URL=https://zvaeftfwiewfsyusjqnp.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIs...
SUPABASE_STORAGE_URL=https://zvaeftfwiewfsyusjqnp.storage.supabase.co/storage/v1/s3
```

### ปรับแต่งการตั้งค่า:

#### แก้ไขใน `js/supabase-client.js`:
```javascript
// เปลี่ยน URL และ Key หากจำเป็น
this.supabaseUrl = 'YOUR_SUPABASE_URL';
this.supabaseKey = 'YOUR_SERVICE_ROLE_KEY';
```

---

## 📊 การตรวจสอบข้อมูล

### 1. ตรวจสอบตารางใน Supabase Dashboard:

#### Table Editor:
- ไปที่ **Database** → **Tables**
- ตรวจสอบโครงสร้างของแต่ละตาราง
- ดูข้อมูลที่ถูก migrate จาก localStorage

#### 2. ตรวจสอบ Storage:
- ไปที่ **Storage** → **images**
- ดูรูปภาพที่อัปโหลดแล้ว
- ทดสอบ public URL

#### 3. ตรวจสอบ Analytics:
```sql
-- ดู events ล่าสุด
SELECT * FROM usage_analytics 
ORDER BY created_at DESC 
LIMIT 10;

-- นับจำนวน events แต่ละประเภท
SELECT event_type, COUNT(*) 
FROM usage_analytics 
GROUP BY event_type 
ORDER BY COUNT(*) DESC;
```

---

## 🚨 การแก้ไขปัญหา

### ปัญหาที่พบบ่อย:

#### 1. **Connection Failed**
```
❌ Error: Failed to connect to Supabase
```
**แก้ไข:**
- ตรวจสอบ URL และ API Key
- ตรวจสอบการเชื่อมต่ออินเทอร์เน็ต
- ตรวจสอบ CORS settings ใน Supabase

#### 2. **RLS Policy Error**
```
❌ Error: Row Level Security policy violation
```
**แก้ไข:**
- ตรวจสอบ RLS policies ในแต่ละตาราง
- ปรับแต่ง policies ตามความต้องการ

#### 3. **Storage Upload Failed**
```
❌ Error: Storage upload failed
```
**แก้ไข:**
- ตรวจสอบว่าสร้าง bucket `images` แล้ว
- ตรวจสอบ storage policies
- ตรวจสอบขนาดไฟล์ (จำกัด 5MB)

#### 4. **Migration Issues**
```
❌ Error: Data migration failed
```
**แก้ไข:**
- ตรวจสอบข้อมูลใน localStorage
- ลองเรียก migration function ใหม่:
```javascript
supabaseIntegration.migrateExistingData();
```

---

## 📈 การใช้งาน Analytics

### ดู Dashboard Analytics:

#### 1. สถิติการเข้าชม:
```sql
SELECT 
    DATE(created_at) as date,
    COUNT(*) as page_views
FROM usage_analytics 
WHERE event_type = 'page_view'
GROUP BY DATE(created_at)
ORDER BY date DESC;
```

#### 2. สถิติการคลิก:
```sql
SELECT 
    data->>'text' as element_text,
    COUNT(*) as clicks
FROM usage_analytics 
WHERE event_type = 'click'
GROUP BY data->>'text'
ORDER BY clicks DESC
LIMIT 10;
```

#### 3. สถิติการอัปโหลด:
```sql
SELECT 
    DATE(created_at) as date,
    COUNT(*) as uploads,
    SUM((data->>'file_size')::bigint) as total_size
FROM usage_analytics 
WHERE event_type = 'image_upload'
GROUP BY DATE(created_at)
ORDER BY date DESC;
```

---

## 🔐 ความปลอดภัย

### Best Practices:

#### 1. **API Keys**:
- ใช้ Service Role Key เฉพาะที่จำเป็น
- พิจารณาใช้ Anon Key สำหรับ public functions

#### 2. **RLS Policies**:
- ตรวจสอบ policies ให้เข้มงวด
- ทดสอบการเข้าถึงข้อมูลในหลากหลาย scenarios

#### 3. **Storage Security**:
- จำกัดประเภทไฟล์ที่อัปโหลดได้
- ตั้งขนาดไฟล์สูงสุด
- สแกนไฟล์ที่อันตราย (ถ้าจำเป็น)

---

## ✅ เช็คลิสต์ Deployment

### ก่อน Deploy:

- [ ] รัน SQL schema สำเร็จ
- [ ] สร้าง Storage bucket แล้ว
- [ ] ตั้งค่า Storage policies แล้ว
- [ ] ทดสอบการ upload รูป
- [ ] ทดสอบการบันทึก prompts
- [ ] ทดสอบ analytics tracking
- [ ] ตรวจสอบ migration process
- [ ] ทดสอบ error handling
- [ ] ตรวจสอบ performance

### หลัง Deploy:
- [ ] Monitor error logs
- [ ] ตรวจสอบ database usage
- [ ] ตรวจสอบ storage usage
- [ ] Monitor analytics data
- [ ] ตรวจสอบ user feedback

---

## 📞 การรับสนับสนุน

หากมีปัญหาในการติดตั้งหรือใช้งาน:

1. ตรวจสอบ Console logs ใน Browser DevTools
2. ดู Supabase Dashboard Logs
3. ตรวจสอบเอกสาร Supabase: https://supabase.io/docs
4. ตรวจสอบการตั้งค่าตาม checklist นี้

---

## 🔄 การอัปเดตในอนาคต

### Schema Changes:
- แก้ไข `supabase-schema.sql`
- รัน migration scripts
- ทดสอบกับข้อมูลที่มีอยู่

### Feature Updates:
- อัปเดต `supabase-client.js`
- เพิ่ม functions ใหม่ใน `supabase-integration.js`
- ทดสอบ backward compatibility