-- ===============================================
-- ICP LADDA AI Guide Database Schema
-- Supabase PostgreSQL Database Setup
-- ===============================================

-- Enable Row Level Security (RLS) และ Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ===============================================
-- 1. USERS TABLE (สำหรับการจัดการผู้ใช้)
-- ===============================================
CREATE TABLE IF NOT EXISTS public.users (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    username VARCHAR(50) UNIQUE,
    display_name VARCHAR(100),
    role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('admin', 'user')),
    avatar_url TEXT,
    preferences JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ===============================================
-- 2. ADMIN SESSIONS TABLE (สำหรับจัดการ Admin Sessions)
-- ===============================================
CREATE TABLE IF NOT EXISTS public.admin_sessions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    session_token TEXT NOT NULL,
    ip_address INET,
    user_agent TEXT,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    revoked_at TIMESTAMP WITH TIME ZONE
);

-- ===============================================
-- 3. IMAGES TABLE (สำหรับจัดการรูปภาพที่อัปโหลด)
-- ===============================================
CREATE TABLE IF NOT EXISTS public.images (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    uploaded_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
    filename VARCHAR(255) NOT NULL,
    original_name VARCHAR(255) NOT NULL,
    file_size BIGINT NOT NULL,
    mime_type VARCHAR(100) NOT NULL,
    width INTEGER,
    height INTEGER,
    storage_path TEXT NOT NULL,
    storage_url TEXT,
    placeholder_id VARCHAR(100),
    page_url TEXT,
    alt_text TEXT,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ===============================================
-- 4. PROMPTS TABLE (สำหรับเก็บ Prompt ที่สร้าง)
-- ===============================================
CREATE TABLE IF NOT EXISTS public.prompts (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
    title VARCHAR(200),
    role_text TEXT NOT NULL,
    task_text TEXT NOT NULL,
    context_text TEXT,
    generated_prompt TEXT NOT NULL,
    category VARCHAR(50),
    tags TEXT[], -- Array ของ tags
    is_public BOOLEAN DEFAULT FALSE,
    is_example BOOLEAN DEFAULT FALSE,
    usage_count INTEGER DEFAULT 0,
    rating DECIMAL(2,1) DEFAULT 0.0 CHECK (rating >= 0 AND rating <= 5),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ===============================================
-- 5. USER SETTINGS TABLE (สำหรับการตั้งค่าผู้ใช้)
-- ===============================================
CREATE TABLE IF NOT EXISTS public.user_settings (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE UNIQUE,
    theme VARCHAR(20) DEFAULT 'light' CHECK (theme IN ('light', 'dark', 'auto')),
    font_size INTEGER DEFAULT 14 CHECK (font_size >= 10 AND font_size <= 24),
    language VARCHAR(10) DEFAULT 'th' CHECK (language IN ('th', 'en')),
    response_speed VARCHAR(20) DEFAULT 'balanced' CHECK (response_speed IN ('fast', 'balanced', 'accurate')),
    creativity_level INTEGER DEFAULT 5 CHECK (creativity_level >= 1 AND creativity_level <= 10),
    context_memory INTEGER DEFAULT 4000 CHECK (context_memory >= 1000 AND context_memory <= 32000),
    auto_save BOOLEAN DEFAULT TRUE,
    notifications BOOLEAN DEFAULT TRUE,
    analytics BOOLEAN DEFAULT TRUE,
    advanced_features JSONB DEFAULT '{}', -- สำหรับการตั้งค่าขั้นสูงเพิ่มเติม
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ===============================================
-- 6. USAGE ANALYTICS TABLE (สำหรับสถิติการใช้งาน)
-- ===============================================
CREATE TABLE IF NOT EXISTS public.usage_analytics (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    session_id UUID DEFAULT gen_random_uuid(),
    event_type VARCHAR(50) NOT NULL, -- 'page_view', 'click', 'upload', 'prompt_create', etc.
    page_url TEXT,
    element_id VARCHAR(100),
    element_class VARCHAR(100),
    data JSONB, -- ข้อมูลเพิ่มเติมตาม event
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ===============================================
-- 7. FEEDBACK TABLE (สำหรับ feedback และ ratings)
-- ===============================================
CREATE TABLE IF NOT EXISTS public.feedback (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    type VARCHAR(30) NOT NULL CHECK (type IN ('bug', 'feature', 'general', 'rating')),
    subject VARCHAR(200),
    message TEXT NOT NULL,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    page_url TEXT,
    browser_info JSONB,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'resolved', 'closed')),
    admin_response TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ===============================================
-- 8. PROMPT CATEGORIES TABLE (สำหรับหมวดหมู่ Prompt)
-- ===============================================
CREATE TABLE IF NOT EXISTS public.prompt_categories (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    name_th VARCHAR(100) NOT NULL,
    description TEXT,
    icon VARCHAR(50),
    color VARCHAR(7), -- HEX color code
    sort_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ===============================================
-- INDEXES สำหรับประสิทธิภาพ
-- ===============================================

-- Users indexes
CREATE INDEX IF NOT EXISTS idx_users_username ON public.users(username);
CREATE INDEX IF NOT EXISTS idx_users_role ON public.users(role);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON public.users(created_at);

-- Admin sessions indexes
CREATE INDEX IF NOT EXISTS idx_admin_sessions_user_id ON public.admin_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_admin_sessions_expires_at ON public.admin_sessions(expires_at);
CREATE INDEX IF NOT EXISTS idx_admin_sessions_active ON public.admin_sessions(is_active) WHERE is_active = true;

-- Images indexes
CREATE INDEX IF NOT EXISTS idx_images_uploaded_by ON public.images(uploaded_by);
CREATE INDEX IF NOT EXISTS idx_images_placeholder_id ON public.images(placeholder_id);
CREATE INDEX IF NOT EXISTS idx_images_created_at ON public.images(created_at);
CREATE INDEX IF NOT EXISTS idx_images_active ON public.images(is_active) WHERE is_active = true;

-- Prompts indexes
CREATE INDEX IF NOT EXISTS idx_prompts_created_by ON public.prompts(created_by);
CREATE INDEX IF NOT EXISTS idx_prompts_category ON public.prompts(category);
CREATE INDEX IF NOT EXISTS idx_prompts_public ON public.prompts(is_public) WHERE is_public = true;
CREATE INDEX IF NOT EXISTS idx_prompts_example ON public.prompts(is_example) WHERE is_example = true;
CREATE INDEX IF NOT EXISTS idx_prompts_tags ON public.prompts USING GIN(tags);
CREATE INDEX IF NOT EXISTS idx_prompts_created_at ON public.prompts(created_at);

-- User settings indexes
CREATE INDEX IF NOT EXISTS idx_user_settings_user_id ON public.user_settings(user_id);

-- Usage analytics indexes
CREATE INDEX IF NOT EXISTS idx_analytics_user_id ON public.usage_analytics(user_id);
CREATE INDEX IF NOT EXISTS idx_analytics_session_id ON public.usage_analytics(session_id);
CREATE INDEX IF NOT EXISTS idx_analytics_event_type ON public.usage_analytics(event_type);
CREATE INDEX IF NOT EXISTS idx_analytics_created_at ON public.usage_analytics(created_at);

-- Feedback indexes
CREATE INDEX IF NOT EXISTS idx_feedback_user_id ON public.feedback(user_id);
CREATE INDEX IF NOT EXISTS idx_feedback_type ON public.feedback(type);
CREATE INDEX IF NOT EXISTS idx_feedback_status ON public.feedback(status);
CREATE INDEX IF NOT EXISTS idx_feedback_created_at ON public.feedback(created_at);

-- ===============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ===============================================

-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.prompts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usage_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.prompt_categories ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view own profile" ON public.users FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own profile" ON public.users FOR UPDATE USING (auth.uid() = user_id);

-- Admin sessions policies
CREATE POLICY "Users can view own sessions" ON public.admin_sessions FOR SELECT USING (user_id IN (SELECT id FROM public.users WHERE user_id = auth.uid()));
CREATE POLICY "Users can insert own sessions" ON public.admin_sessions FOR INSERT WITH CHECK (user_id IN (SELECT id FROM public.users WHERE user_id = auth.uid()));

-- Images policies
CREATE POLICY "Anyone can view active images" ON public.images FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage images" ON public.images FOR ALL USING (uploaded_by IN (SELECT id FROM public.users WHERE user_id = auth.uid() AND role = 'admin'));

-- Prompts policies
CREATE POLICY "Anyone can view public prompts" ON public.prompts FOR SELECT USING (is_public = true OR is_example = true);
CREATE POLICY "Users can view own prompts" ON public.prompts FOR SELECT USING (created_by IN (SELECT id FROM public.users WHERE user_id = auth.uid()));
CREATE POLICY "Users can create prompts" ON public.prompts FOR INSERT WITH CHECK (created_by IN (SELECT id FROM public.users WHERE user_id = auth.uid()));
CREATE POLICY "Users can update own prompts" ON public.prompts FOR UPDATE USING (created_by IN (SELECT id FROM public.users WHERE user_id = auth.uid()));

-- User settings policies
CREATE POLICY "Users can manage own settings" ON public.user_settings FOR ALL USING (user_id IN (SELECT id FROM public.users WHERE user_id = auth.uid()));

-- Usage analytics policies
CREATE POLICY "Users can insert analytics" ON public.usage_analytics FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins can view analytics" ON public.usage_analytics FOR SELECT USING (EXISTS (SELECT 1 FROM public.users WHERE user_id = auth.uid() AND role = 'admin'));

-- Feedback policies
CREATE POLICY "Users can create feedback" ON public.feedback FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can view own feedback" ON public.feedback FOR SELECT USING (user_id IN (SELECT id FROM public.users WHERE user_id = auth.uid()));
CREATE POLICY "Admins can manage feedback" ON public.feedback FOR ALL USING (EXISTS (SELECT 1 FROM public.users WHERE user_id = auth.uid() AND role = 'admin'));

-- Prompt categories policies (public read)
CREATE POLICY "Anyone can view categories" ON public.prompt_categories FOR SELECT USING (is_active = true);

-- ===============================================
-- FUNCTIONS สำหรับ Auto-update timestamps
-- ===============================================

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- สร้าง triggers สำหรับ auto-update timestamps
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();
CREATE TRIGGER update_images_updated_at BEFORE UPDATE ON public.images FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();
CREATE TRIGGER update_prompts_updated_at BEFORE UPDATE ON public.prompts FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();
CREATE TRIGGER update_user_settings_updated_at BEFORE UPDATE ON public.user_settings FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();
CREATE TRIGGER update_feedback_updated_at BEFORE UPDATE ON public.feedback FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();

-- ===============================================
-- STORAGE BUCKETS สำหรับ Supabase Storage
-- ===============================================

-- สร้าง bucket สำหรับเก็บรูปภาพ (รันใน Supabase Dashboard หรือใช้ JavaScript client)
-- INSERT INTO storage.buckets (id, name, public) VALUES ('images', 'images', true);

-- ===============================================
-- INITIAL DATA - ข้อมูลเริ่มต้น
-- ===============================================

-- หมวดหมู่ Prompt เริ่มต้น
INSERT INTO public.prompt_categories (name, name_th, description, icon, color, sort_order) VALUES
('business', 'ธุรกิจ', 'Prompts สำหรับงานธุรกิจ การตลาด และการบริหาร', 'fas fa-briefcase', '#4A5FDF', 1),
('education', 'การศึกษา', 'Prompts สำหรับการเรียนรู้ การสอน และการวิจัย', 'fas fa-graduation-cap', '#10B981', 2),
('creative', 'สร้างสรรค์', 'Prompts สำหรับงานสร้างสรรค์ เขียน และศิลปะ', 'fas fa-palette', '#8B5CF6', 3),
('technical', 'เทคนิค', 'Prompts สำหรับการเขียนโปรแกรม และเทคโนโลยี', 'fas fa-code', '#06B6D4', 4),
('personal', 'ส่วนตัว', 'Prompts สำหรับใช้งานส่วนตัว ท่องเที่ยว และไลฟ์สไตล์', 'fas fa-user', '#F59E0B', 5)
ON CONFLICT (name) DO NOTHING;

-- ===============================================
-- COMMENTS
-- ===============================================

COMMENT ON TABLE public.users IS 'ข้อมูลผู้ใช้งานระบบ';
COMMENT ON TABLE public.admin_sessions IS 'Session การเข้าสู่ระบบของผู้ดูแล';
COMMENT ON TABLE public.images IS 'รูปภาพที่อัปโหลดในระบบ';
COMMENT ON TABLE public.prompts IS 'Prompt ที่ผู้ใช้สร้างและบันทึก';
COMMENT ON TABLE public.user_settings IS 'การตั้งค่าของผู้ใช้แต่ละคน';
COMMENT ON TABLE public.usage_analytics IS 'สถิติการใช้งานระบบ';
COMMENT ON TABLE public.feedback IS 'ความคิดเห็นและข้อเสนอแนะจากผู้ใช้';
COMMENT ON TABLE public.prompt_categories IS 'หมวดหมู่ของ Prompts';