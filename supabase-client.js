// Supabase Client Configuration
// ===============================================

class SupabaseClient {
    constructor() {
        // Supabase Configuration
        this.supabaseUrl = 'https://zvaeftfwiewfsyusjqnp.supabase.co';
        this.supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp2YWVmdGZ3aWV3ZnN5dXNqcW5wIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1OTQ3OTkyMiwiZXhwIjoyMDc1MDU1OTIyfQ.-y9sZKvLwKOnUmTOpvfMC-r56p-7C6QeNN21O6isMro';
        this.storageUrl = 'https://zvaeftfwiewfsyusjqnp.storage.supabase.co/storage/v1/s3';

        this.client = null;
        this.init();
    }

    async init() {
        try {
            // Load Supabase client from CDN
            if (!window.supabase) {
                await this.loadSupabaseScript();
            }

            // Initialize Supabase client
            this.client = window.supabase.createClient(this.supabaseUrl, this.supabaseKey);

            console.log('✅ Supabase client initialized successfully');
            return this.client;
        } catch (error) {
            console.error('❌ Failed to initialize Supabase client:', error);
            throw error;
        }
    }

    loadSupabaseScript() {
        return new Promise((resolve, reject) => {
            if (window.supabase) {
                resolve();
                return;
            }

            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.39.7/dist/umd/supabase.min.js';
            script.onload = () => resolve();
            script.onerror = () => reject(new Error('Failed to load Supabase script'));
            document.head.appendChild(script);
        });
    }

    // ===============================================
    // USER MANAGEMENT
    // ===============================================

    async createUser(userData) {
        try {
            const { data, error } = await this.client
                .from('users')
                .insert([userData])
                .select()
                .single();

            if (error) throw error;

            console.log('✅ User created:', data);
            return { success: true, data };
        } catch (error) {
            console.error('❌ Error creating user:', error);
            return { success: false, error: error.message };
        }
    }

    async getUser(userId) {
        try {
            const { data, error } = await this.client
                .from('users')
                .select('*')
                .eq('id', userId)
                .single();

            if (error) throw error;

            return { success: true, data };
        } catch (error) {
            console.error('❌ Error fetching user:', error);
            return { success: false, error: error.message };
        }
    }

    // ===============================================
    // ADMIN SESSIONS
    // ===============================================

    async createAdminSession(sessionData) {
        try {
            const { data, error } = await this.client
                .from('admin_sessions')
                .insert([sessionData])
                .select()
                .single();

            if (error) throw error;

            console.log('✅ Admin session created:', data);
            return { success: true, data };
        } catch (error) {
            console.error('❌ Error creating admin session:', error);
            return { success: false, error: error.message };
        }
    }

    async validateAdminSession(sessionToken) {
        try {
            const { data, error } = await this.client
                .from('admin_sessions')
                .select('*')
                .eq('session_token', sessionToken)
                .eq('is_active', true)
                .gt('expires_at', new Date().toISOString())
                .single();

            if (error) throw error;

            return { success: true, data };
        } catch (error) {
            console.error('❌ Error validating admin session:', error);
            return { success: false, error: error.message };
        }
    }

    // ===============================================
    // IMAGE MANAGEMENT
    // ===============================================

    async uploadImage(file, metadata = {}) {
        try {
            const fileName = `${Date.now()}-${file.name}`;
            const filePath = `images/${fileName}`;

            // Upload to Supabase Storage
            const { data: uploadData, error: uploadError } = await this.client.storage
                .from('images')
                .upload(filePath, file);

            if (uploadError) throw uploadError;

            // Get public URL
            const { data: urlData } = this.client.storage
                .from('images')
                .getPublicUrl(filePath);

            // Save image metadata to database
            const imageData = {
                filename: fileName,
                original_name: file.name,
                file_size: file.size,
                mime_type: file.type,
                storage_path: filePath,
                storage_url: urlData.publicUrl,
                placeholder_id: metadata.placeholder_id || null,
                page_url: metadata.page_url || window.location.href,
                alt_text: metadata.alt_text || '',
                description: metadata.description || ''
            };

            const { data: dbData, error: dbError } = await this.client
                .from('images')
                .insert([imageData])
                .select()
                .single();

            if (dbError) throw dbError;

            console.log('✅ Image uploaded successfully:', dbData);
            return { success: true, data: dbData };
        } catch (error) {
            console.error('❌ Error uploading image:', error);
            return { success: false, error: error.message };
        }
    }

    async getImages(filters = {}) {
        try {
            let query = this.client
                .from('images')
                .select('*')
                .eq('is_active', true)
                .order('created_at', { ascending: false });

            // Apply filters
            if (filters.placeholder_id) {
                query = query.eq('placeholder_id', filters.placeholder_id);
            }

            if (filters.page_url) {
                query = query.eq('page_url', filters.page_url);
            }

            const { data, error } = await query;

            if (error) throw error;

            return { success: true, data };
        } catch (error) {
            console.error('❌ Error fetching images:', error);
            return { success: false, error: error.message };
        }
    }

    async deleteImage(imageId) {
        try {
            // Get image data first to get storage path
            const { data: imageData, error: fetchError } = await this.client
                .from('images')
                .select('storage_path')
                .eq('id', imageId)
                .single();

            if (fetchError) throw fetchError;

            // Delete from storage
            const { error: storageError } = await this.client.storage
                .from('images')
                .remove([imageData.storage_path]);

            if (storageError) throw storageError;

            // Soft delete from database
            const { data, error } = await this.client
                .from('images')
                .update({ is_active: false })
                .eq('id', imageId)
                .select()
                .single();

            if (error) throw error;

            console.log('✅ Image deleted successfully:', data);
            return { success: true, data };
        } catch (error) {
            console.error('❌ Error deleting image:', error);
            return { success: false, error: error.message };
        }
    }

    // ===============================================
    // PROMPT MANAGEMENT
    // ===============================================

    async savePrompt(promptData) {
        try {
            const { data, error } = await this.client
                .from('prompts')
                .insert([promptData])
                .select()
                .single();

            if (error) throw error;

            console.log('✅ Prompt saved successfully:', data);
            return { success: true, data };
        } catch (error) {
            console.error('❌ Error saving prompt:', error);
            return { success: false, error: error.message };
        }
    }

    async getPrompts(filters = {}) {
        try {
            let query = this.client
                .from('prompts')
                .select(`
                    *,
                    prompt_categories(name, name_th, icon, color)
                `)
                .order('created_at', { ascending: false });

            // Apply filters
            if (filters.category) {
                query = query.eq('category', filters.category);
            }

            if (filters.is_public !== undefined) {
                query = query.eq('is_public', filters.is_public);
            }

            if (filters.is_example !== undefined) {
                query = query.eq('is_example', filters.is_example);
            }

            if (filters.search) {
                query = query.or(`title.ilike.%${filters.search}%,role_text.ilike.%${filters.search}%,task_text.ilike.%${filters.search}%`);
            }

            const { data, error } = await query;

            if (error) throw error;

            return { success: true, data };
        } catch (error) {
            console.error('❌ Error fetching prompts:', error);
            return { success: false, error: error.message };
        }
    }

    async updatePromptUsage(promptId) {
        try {
            const { data, error } = await this.client
                .rpc('increment_prompt_usage', { prompt_id: promptId });

            if (error) throw error;

            return { success: true, data };
        } catch (error) {
            console.error('❌ Error updating prompt usage:', error);
            return { success: false, error: error.message };
        }
    }

    // ===============================================
    // USER SETTINGS
    // ===============================================

    async saveUserSettings(userId, settings) {
        try {
            const { data, error } = await this.client
                .from('user_settings')
                .upsert([{ user_id: userId, ...settings }])
                .select()
                .single();

            if (error) throw error;

            console.log('✅ User settings saved:', data);
            return { success: true, data };
        } catch (error) {
            console.error('❌ Error saving user settings:', error);
            return { success: false, error: error.message };
        }
    }

    async getUserSettings(userId) {
        try {
            const { data, error } = await this.client
                .from('user_settings')
                .select('*')
                .eq('user_id', userId)
                .single();

            if (error && error.code !== 'PGRST116') throw error;

            return { success: true, data: data || {} };
        } catch (error) {
            console.error('❌ Error fetching user settings:', error);
            return { success: false, error: error.message };
        }
    }

    // ===============================================
    // ANALYTICS
    // ===============================================

    async trackEvent(eventData) {
        try {
            const analyticsData = {
                ...eventData,
                ip_address: await this.getClientIP(),
                user_agent: navigator.userAgent,
                created_at: new Date().toISOString()
            };

            const { data, error } = await this.client
                .from('usage_analytics')
                .insert([analyticsData]);

            if (error) throw error;

            return { success: true };
        } catch (error) {
            console.error('❌ Error tracking event:', error);
            return { success: false, error: error.message };
        }
    }

    async getClientIP() {
        try {
            const response = await fetch('https://api.ipify.org?format=json');
            const data = await response.json();
            return data.ip;
        } catch (error) {
            return null;
        }
    }

    // ===============================================
    // FEEDBACK
    // ===============================================

    async submitFeedback(feedbackData) {
        try {
            const { data, error } = await this.client
                .from('feedback')
                .insert([{
                    ...feedbackData,
                    page_url: window.location.href,
                    browser_info: {
                        userAgent: navigator.userAgent,
                        language: navigator.language,
                        platform: navigator.platform,
                        cookieEnabled: navigator.cookieEnabled
                    }
                }])
                .select()
                .single();

            if (error) throw error;

            console.log('✅ Feedback submitted:', data);
            return { success: true, data };
        } catch (error) {
            console.error('❌ Error submitting feedback:', error);
            return { success: false, error: error.message };
        }
    }

    // ===============================================
    // UTILITY FUNCTIONS
    // ===============================================

    async healthCheck() {
        try {
            const { data, error } = await this.client
                .from('prompt_categories')
                .select('count')
                .limit(1);

            if (error) throw error;

            console.log('✅ Supabase connection healthy');
            return { success: true };
        } catch (error) {
            console.error('❌ Supabase connection failed:', error);
            return { success: false, error: error.message };
        }
    }

    // Get storage bucket URL
    getStorageUrl(bucket, path) {
        return `${this.supabaseUrl}/storage/v1/object/public/${bucket}/${path}`;
    }

    // Format error message
    formatError(error) {
        if (typeof error === 'string') return error;
        return error.message || error.error_description || 'An unknown error occurred';
    }
}

// ===============================================
// INITIALIZE SUPABASE CLIENT
// ===============================================

// Initialize immediately and export to window
async function initializeSupabaseClient() {
    try {
        console.log('🔄 Initializing Supabase client...');
        const client = new SupabaseClient();
        
        // Export to window BEFORE init so integration can detect it's being initialized
        window.supabaseClient = client;
        
        await client.init();

        // Perform health check
        const health = await client.healthCheck();
        if (!health.success) {
            console.warn('⚠️ Supabase connection issues detected');
        }

        // Dispatch event to notify other scripts that Supabase is ready
        window.dispatchEvent(new CustomEvent('supabaseReady', { detail: { client } }));

        // Initialize other components that depend on Supabase
        initSupabaseDependentFeatures();

        return client;
    } catch (error) {
        console.error('❌ Failed to initialize Supabase client:', error);
        // Show user-friendly message
        if (typeof showNotification === 'function') {
            showNotification('เกิด��้อผิดพลาดในการเชื่อมต่อฐานข้อมูล', 'error');
        }
        return null;
    }
}

// Initialize features that depend on Supabase
function initSupabaseDependentFeatures() {
    // Track page view
    if (window.supabaseClient) {
        window.supabaseClient.trackEvent({
            event_type: 'page_view',
            page_url: window.location.href,
            data: {
                title: document.title,
                referrer: document.referrer
            }
        });
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSupabaseClient);
} else {
    // DOM already loaded, initialize immediately
    initializeSupabaseClient();
}

// ===============================================
// HELPER FUNCTIONS
// ===============================================

// Enhanced error handling with user notifications
function handleSupabaseError(error, context = '') {
    console.error(`❌ Supabase error ${context}:`, error);

    let message = 'เกิดข้อผิดพลาดในการใช้งาน';

    if (error.message) {
        if (error.message.includes('network')) {
            message = 'ไม่สามารถเชื่อมต่ออินเทอร์เน็ตได้';
        } else if (error.message.includes('permission') || error.message.includes('unauthorized')) {
            message = 'ไม่มีสิทธิ์ในการดำเนินการนี้';
        } else if (error.message.includes('not found')) {
            message = 'ไม่พบข้อมูลที่ต้องการ';
        }
    }

    if (typeof showNotification === 'function') {
        showNotification(message, 'error');
    }

    return message;
}

// Generate unique session token
function generateSessionToken() {
    return btoa(crypto.getRandomValues(new Uint8Array(32))).replace(/[^a-zA-Z0-9]/g, '').substr(0, 32);
}

// Export utility functions
window.SupabaseUtils = {
    handleSupabaseError,
    generateSessionToken
};