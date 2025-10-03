# วิธีสร้าง Storage Bucket ใน Supabase

## ขั้นตอนการสร้าง Storage Bucket

### 1. เข้าสู่ Supabase Dashboard
- ไปที่: https://supabase.com/dashboard
- เลือก Project: `zvaeftfwiewfsyusjqnp`

### 2. ไปที่ Storage
- คลิกที่เมนู **Storage** ทางด้านซ้าย
- คลิกปุ่ม **New bucket**

### 3. สร้าง Bucket ชื่อ "images"
กรอกข้อมูลดังนี้:

```
Name: images
Public bucket: ✅ เปิด (เพื่อให้เข้าถึงรูปได้โดยไม่ต้อง authentication)
File size limit: 10 MB (หรือตามต้องการ)
Allowed MIME types: image/* (หรือระบุเฉพาะ image/jpeg, image/png, image/gif)
```

### 4. ตั้งค่า Policies (สำคัญ!)

หลังจากสร้าง bucket แล้ว ต้องตั้งค่า RLS (Row Level Security) Policies:

#### Policy 1: Allow Public Read (อ่านได้ทุกคน)
```sql
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING ( bucket_id = 'images' );
```

#### Policy 2: Allow Authenticated Upload (อัปโหลดได้ทุกคน)
```sql
CREATE POLICY "Allow Upload"
ON storage.objects FOR INSERT
WITH CHECK ( bucket_id = 'images' );
```

#### Policy 3: Allow Authenticated Delete (ลบได้ทุกคน)
```sql
CREATE POLICY "Allow Delete"
ON storage.objects FOR DELETE
USING ( bucket_id = 'images' );
```

### 5. ตั้งค่าผ่าน UI (ง่ายกว่า)

1. ไปที่ **Storage** > **Policies**
2. คลิก **New Policy** สำหรับ bucket `images`
3. เลือก Template: **Allow public read access**
4. คลิก **Review** แล้ว **Save policy**

5. สร้าง Policy ใหม่อีกครั้ง:
   - Template: **Allow authenticated uploads**
   - คลิก **Review** แล้ว **Save policy**

6. สร้าง Policy ใหม่อีกครั้ง:
   - Template: **Allow authenticated deletes**
   - คลิก **Review** แล้ว **Save policy**

### 6. ทดสอบ

หลังจากสร้าง bucket และ policies แล้ว:
1. รีเฟรชหน้า `test-supabase-connection.html`
2. คลิก **ทดสอบอัปโหลดรูป**
3. เลือกรูปภาพ
4. ควรเห็นข้อความ **"อัปโหลดสำเร็จ!"**

---

## วิธีสร้างแบบ SQL (สำหรับผู้ชำนาญ)

ถ้าต้องการสร้างผ่าน SQL Editor:

```sql
-- 1. สร้าง bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('images', 'images', true);

-- 2. สร้าง policies
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING ( bucket_id = 'images' );

CREATE POLICY "Allow Upload"
ON storage.objects FOR INSERT
WITH CHECK ( bucket_id = 'images' );

CREATE POLICY "Allow Delete"
ON storage.objects FOR DELETE
USING ( bucket_id = 'images' );

CREATE POLICY "Allow Update"
ON storage.objects FOR UPDATE
USING ( bucket_id = 'images' );
```

---

## ตรวจสอบว่าสร้างสำเร็จ

ใน Supabase Dashboard:
1. ไปที่ **Storage**
2. ควรเห็น bucket ชื่อ **images**
3. คลิกเข้าไป ควรเห็นว่าเป็น **Public bucket**
4. ไปที่ **Policies** ควรเห็น policies ที่สร้างไว้

---

## หมายเหตุ

- **Public bucket** = ทุกคนเข้าถึงรูปได้ผ่าน URL
- **Private bucket** = ต้อง authenticate ก่อนถึงจะเข้าถึงได้
- สำหรับเว็บไซต์คู่มือนี้ ควรใช้ **Public bucket** เพื่อให้ผู้ใช้ทั่วไปเห็นรูปได้

---

## ปัญหาที่พบบ่อย

### ❌ "Bucket not found"
- ยังไม่ได้สร้าง bucket ชื่อ `images`
- ตรวจสอบชื่อ bucket ว่าถูกต้อง (case-sensitive)

### ❌ "new row violates row-level security policy"
- ยังไม่ได้ตั้งค่า policies
- ตรวจสอบว่า policies ถูกสร้างและ enable แล้ว

### ❌ "File size exceeds limit"
- ไฟล์ใหญ่เกินที่กำหนด
- เพิ่ม file size limit ใน bucket settings
