// Supabase Integration with Existing System
// ===============================================

class SupabaseIntegration {
    constructor() {
        this.isSupabaseReady = false;
        this.migrationProgress = 0;
        this.init();
    }
    
    async init() {
        // Wait for supabase client to be ready
        await this.waitForSupabase();
        
        // Migrate existing localStorage data
        await this.migrateExistingData();
        
        // Replace existing functions with Supabase versions
        this.integrateWithExistingSystem();
        
        console.log('✅ Supabase integration completed');
    }
    
    async waitForSupabase() {
        return new Promise((resolve) => {
            // Check if already available
            if (window.supabaseClient && window.supabaseClient.client) {
                this.isSupabaseReady = true;
                console.log('✅ Supabase client is ready for integration');
                resolve();
                return;
            }
            
            // Wait for the supabaseReady event
            const timeout = setTimeout(() => {
                console.warn('⚠️ Supabase client not available, falling back to localStorage');
                resolve();
            }, 10000); // 10 second timeout
            
            window.addEventListener('supabaseReady', () => {
                clearTimeout(timeout);
                this.isSupabaseReady = true;
                console.log('✅ Supabase client is ready for integration');
                resolve();
            }, { once: true });
        });
    }
    
    // ===============================================
    // DATA MIGRATION
    // ===============================================
    
    async migrateExistingData() {
        if (!this.isSupabaseReady) return;
        
        try {
            console.log('🔄 Starting data migration...');
            
            // Migrate images
            await this.migrateImages();
            this.migrationProgress += 33;
            
            // Migrate saved prompts
            await this.migratePrompts();
            this.migrationProgress += 33;
            
            // Migrate user settings
            await this.migrateUserSettings();
            this.migrationProgress += 34;
            
            console.log('✅ Data migration completed');
            
            // Clear old localStorage after successful migration
            this.clearOldLocalStorageData();
            
        } catch (error) {
            console.error('❌ Data migration failed:', error);
        }
    }
    
    async migrateImages() {
        try {
            const storedImages = JSON.parse(localStorage.getItem('uploadedImages') || '{}');
            
            if (Object.keys(storedImages).length === 0) return;
            
            console.log(`🔄 Migrating ${Object.keys(storedImages).length} images...`);
            
            for (const [imageId, imageData] of Object.entries(storedImages)) {
                try {
                    // Convert base64 to blob
                    const blob = this.base64ToBlob(imageData.data, imageData.type);
                    const file = new File([blob], imageData.name, { type: imageData.type });
                    
                    // Upload to Supabase
                    const result = await window.supabaseClient.uploadImage(file, {
                        placeholder_id: imageId,
                        alt_text: imageData.name,
                        description: `Migrated from localStorage: ${imageData.name}`
                    });
                    
                    if (result.success) {
                        console.log(`✅ Migrated image: ${imageData.name}`);
                    } else {
                        console.error(`❌ Failed to migrate image: ${imageData.name}`, result.error);
                    }
                } catch (error) {
                    console.error(`❌ Error migrating image ${imageId}:`, error);
                }
            }
        } catch (error) {
            console.error('❌ Error in migrateImages:', error);
        }
    }
    
    async migratePrompts() {
        try {
            const savedPrompts = JSON.parse(localStorage.getItem('savedPrompts') || '[]');
            
            if (savedPrompts.length === 0) return;
            
            console.log(`🔄 Migrating ${savedPrompts.length} prompts...`);
            
            for (const prompt of savedPrompts) {
                try {
                    const promptData = {
                        title: prompt.title || 'Untitled Prompt',
                        role_text: prompt.role || '',
                        task_text: prompt.task || '',
                        context_text: prompt.context || '',
                        generated_prompt: prompt.prompt || this.buildPrompt(prompt.role, prompt.task, prompt.context),
                        category: prompt.category || 'personal',
                        tags: prompt.tags || [],
                        is_public: false,
                        is_example: false
                    };
                    
                    const result = await window.supabaseClient.savePrompt(promptData);
                    
                    if (result.success) {
                        console.log(`✅ Migrated prompt: ${promptData.title}`);
                    } else {
                        console.error(`❌ Failed to migrate prompt: ${promptData.title}`, result.error);
                    }
                } catch (error) {
                    console.error('❌ Error migrating prompt:', error);
                }
            }
        } catch (error) {
            console.error('❌ Error in migratePrompts:', error);
        }
    }
    
    async migrateUserSettings() {
        try {
            const settings = {
                theme: localStorage.getItem('preferred-theme') || 'light',
                font_size: parseInt(localStorage.getItem('font-size')) || 14,
                response_speed: localStorage.getItem('response-speed') || 'balanced',
                creativity_level: parseInt(localStorage.getItem('creativity-level')) || 5,
                context_memory: parseInt(localStorage.getItem('context-memory')) || 4000,
                auto_save: localStorage.getItem('auto-save') !== 'false',
                notifications: localStorage.getItem('notifications') !== 'false',
                analytics: localStorage.getItem('analytics') !== 'false'
            };
            
            // Create anonymous user ID for settings
            const anonymousUserId = this.getOrCreateAnonymousUserId();
            
            const result = await window.supabaseClient.saveUserSettings(anonymousUserId, settings);
            
            if (result.success) {
                console.log('✅ Migrated user settings');
            } else {
                console.error('❌ Failed to migrate user settings:', result.error);
            }
        } catch (error) {
            console.error('❌ Error in migrateUserSettings:', error);
        }
    }
    
    clearOldLocalStorageData() {
        // Keep admin session and other essential data
        const keysToKeep = ['icp_ladda_admin_session', 'anonymous_user_id'];
        const allKeys = Object.keys(localStorage);
        
        allKeys.forEach(key => {
            if (!keysToKeep.includes(key)) {
                localStorage.removeItem(key);
            }
        });
        
        console.log('🗑️ Cleared old localStorage data');
    }
    
    // ===============================================
    // SYSTEM INTEGRATION
    // ===============================================
    
    integrateWithExistingSystem() {
        if (!this.isSupabaseReady) {
            console.log('⚠️ Using localStorage fallback');
            return;
        }
        
        // Replace image upload functionality
        this.replaceImageUploadFunctions();
        
        // Replace prompt management
        this.replacePromptFunctions();
        
        // Replace settings management
        this.replaceSettingsFunctions();
        
        // Add analytics tracking
        this.addAnalyticsTracking();
    }
    
    replaceImageUploadFunctions() {
        // Override the existing handleFiles function
        const originalHandleFiles = window.handleFiles;
        const self = this;
        
        window.handleFiles = async (files) => {
            // ทุกคนสามารถอัปโหลดได้ ไม่ต้องเป็น admin
            for (const file of Array.from(files)) {
                if (file.type.startsWith('image/')) {
                    if (file.size <= 5 * 1024 * 1024) { // 5MB limit
                        await self.handleSupabaseImageUpload(file);
                    } else {
                        showNotification('ไฟล์ขนาดใหญ่เกินไป (จำกัด 5MB)', 'error');
                    }
                } else {
                    showNotification('กรุณาเลือกไฟล์รูปภาพเท่านั้น', 'error');
                }
            }
        };
        
        // Override clearAllImages function
        const originalClearAllImages = window.clearAllImages;
        
        window.clearAllImages = async () => {
            // ทุกคนสามารถลบรูปได้
            if (confirm('คุณแน่ใจหรือไม่ที่จะลบรูปทั้งหมด? การกระทำนี้ไม่สามารถย้อนกลับได้')) {
                await this.clearAllSupabaseImages();
            }
        };
    }
    
    async handleSupabaseImageUpload(file) {
        try {
            showNotification('กำลังอัปโหลดรูปภาพ...', 'info');
            
            const result = await window.supabaseClient.uploadImage(file, {
                page_url: window.location.href,
                alt_text: file.name
            });
            
            if (result.success) {
                this.displaySupabaseImage(result.data);
                showNotification('อัปโหลดรูปภาพสำเร็จ', 'success');
                
                // Track upload event
                window.supabaseClient.trackEvent({
                    event_type: 'image_upload',
                    data: {
                        filename: file.name,
                        file_size: file.size,
                        mime_type: file.type
                    }
                });
            } else {
                showNotification('เกิดข้อผิดพลาดในการอัปโหลดรูปภาพ', 'error');
            }
        } catch (error) {
            console.error('❌ Error uploading to Supabase:', error);
            showNotification('เกิดข้อผิดพลาดในการอัปโหลดรูปภาพ', 'error');
        }
    }
    
    displaySupabaseImage(imageData) {
        const uploadedImagesContainer = document.getElementById('uploaded-images');
        if (!uploadedImagesContainer) return;
        
        const imageContainer = document.createElement('div');
        imageContainer.className = 'uploaded-image fade-in';
        imageContainer.setAttribute('data-image-id', imageData.id);
        
        imageContainer.innerHTML = `
            <img src="${imageData.storage_url}" alt="${imageData.alt_text}">
            <div class="image-info">
                <h4>${imageData.original_name}</h4>
                <p>ขนาด: ${this.formatFileSize(imageData.file_size)}</p>
                <p>ประเภท: ${imageData.mime_type}</p>
                <p>อัปโหลดเมื่อ: ${new Date(imageData.created_at).toLocaleDateString('th-TH')}</p>
            </div>
            <button class="remove-image" onclick="window.supabaseIntegration.removeSupabaseImage('${imageData.id}')">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        uploadedImagesContainer.appendChild(imageContainer);
    }
    
    async removeSupabaseImage(imageId) {
        // ทุกคนสามารถลบรูปได้
        try {
            const result = await window.supabaseClient.deleteImage(imageId);
            
            if (result.success) {
                const imageContainer = document.querySelector(`[data-image-id="${imageId}"]`);
                if (imageContainer) {
                    imageContainer.remove();
                }
                showNotification('ลบรูปภาพแล้ว', 'success');
            } else {
                showNotification('เกิดข้อผิดพลาดในการลบรูปภาพ', 'error');
            }
        } catch (error) {
            console.error('❌ Error removing image:', error);
            showNotification('เกิดข้อผิดพลาดในการลบรูปภาพ', 'error');
        }
    }
    
    async clearAllSupabaseImages() {
        try {
            const result = await window.supabaseClient.getImages();
            
            if (result.success && result.data.length > 0) {
                for (const image of result.data) {
                    await window.supabaseClient.deleteImage(image.id);
                }
                
                // Clear UI
                const uploadedImagesContainer = document.getElementById('uploaded-images');
                if (uploadedImagesContainer) {
                    uploadedImagesContainer.innerHTML = '';
                }
                
                showNotification('ลบรูปภาพทั้งหมดแล้ว', 'success');
            }
        } catch (error) {
            console.error('❌ Error clearing all images:', error);
            showNotification('เกิดข้อผิดพลาดในการลบรูปภาพ', 'error');
        }
    }
    
    replacePromptFunctions() {
        // Override savePrompt function if it exists
        if (window.savePrompt) {
            const originalSavePrompt = window.savePrompt;
            
            window.savePrompt = async (promptData) => {
                try {
                    const result = await window.supabaseClient.savePrompt({
                        title: promptData.title || 'Untitled',
                        role_text: promptData.role || '',
                        task_text: promptData.task || '',
                        context_text: promptData.context || '',
                        generated_prompt: promptData.prompt,
                        category: promptData.category || 'personal',
                        tags: promptData.tags || []
                    });
                    
                    if (result.success) {
                        showNotification('บันทึก Prompt สำเร็จ', 'success');
                        return result.data;
                    } else {
                        // Fallback to localStorage
                        return originalSavePrompt(promptData);
                    }
                } catch (error) {
                    console.error('❌ Error saving prompt to Supabase:', error);
                    return originalSavePrompt(promptData);
                }
            };
        }
    }
    
    replaceSettingsFunctions() {
        // Override settings save functionality
        const originalSaveSettings = window.saveSettings || (() => {});
        
        window.saveSettings = async (settings) => {
            try {
                const userId = this.getOrCreateAnonymousUserId();
                const result = await window.supabaseClient.saveUserSettings(userId, settings);
                
                if (result.success) {
                    console.log('✅ Settings saved to Supabase');
                } else {
                    // Fallback to localStorage
                    originalSaveSettings(settings);
                }
            } catch (error) {
                console.error('❌ Error saving settings to Supabase:', error);
                originalSaveSettings(settings);
            }
        };
    }
    
    addAnalyticsTracking() {
        // Track clicks on important elements
        document.addEventListener('click', (event) => {
            const target = event.target.closest('button, a, .card, .step-card');
            if (target) {
                window.supabaseClient.trackEvent({
                    event_type: 'click',
                    element_id: target.id,
                    element_class: target.className,
                    data: {
                        text: target.textContent?.substr(0, 100),
                        href: target.href
                    }
                });
            }
        });
        
        // Track page visibility
        document.addEventListener('visibilitychange', () => {
            window.supabaseClient.trackEvent({
                event_type: document.hidden ? 'page_hidden' : 'page_visible',
                data: {
                    timestamp: new Date().toISOString()
                }
            });
        });
    }
    
    // ===============================================
    // UTILITY FUNCTIONS
    // ===============================================
    
    base64ToBlob(base64, mimeType) {
        const byteCharacters = atob(base64.split(',')[1]);
        const byteNumbers = new Array(byteCharacters.length);
        
        for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        
        const byteArray = new Uint8Array(byteNumbers);
        return new Blob([byteArray], { type: mimeType });
    }
    
    buildPrompt(role, task, context) {
        const parts = [];
        if (role) parts.push(role);
        if (task) parts.push(task);
        if (context) parts.push(context);
        return parts.join(' ');
    }
    
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
    
    getOrCreateAnonymousUserId() {
        let userId = localStorage.getItem('anonymous_user_id');
        if (!userId) {
            userId = 'anon_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
            localStorage.setItem('anonymous_user_id', userId);
        }
        return userId;
    }
}

// ===============================================
// LOAD EXISTING IMAGES FROM SUPABASE
// ===============================================

async function loadExistingSupabaseImages() {
    if (!window.supabaseClient) return;
    
    try {
        const result = await window.supabaseClient.getImages({
            page_url: window.location.href
        });
        
        if (result.success && result.data.length > 0) {
            const uploadedImagesContainer = document.getElementById('uploaded-images');
            
            result.data.forEach(imageData => {
                // ถ้ามี placeholder_id แสดงว่าเป็นรูปใน placeholder
                if (imageData.placeholder_id) {
                    const placeholder = document.getElementById(imageData.placeholder_id);
                    if (placeholder && window.displaySupabaseImageInPlaceholder) {
                        window.displaySupabaseImageInPlaceholder(imageData, placeholder, imageData.placeholder_id);
                    }
                } else if (uploadedImagesContainer && window.supabaseIntegration) {
                    // รูปที่อัปโหลดในส่วน upload zone
                    window.supabaseIntegration.displaySupabaseImage(imageData);
                }
            });
            
            console.log(`✅ Loaded ${result.data.length} images from Supabase`);
        }
    } catch (error) {
        console.error('❌ Error loading existing images:', error);
    }
}

// ===============================================
// INITIALIZE INTEGRATION
// ===============================================

// Wait for DOM and Supabase client to be ready
async function initializeSupabaseIntegration() {
    console.log('🔄 Initializing Supabase integration...');
    
    // Initialize integration (it will wait for Supabase internally)
    window.supabaseIntegration = new SupabaseIntegration();
    
    // Wait for integration to complete, then load existing images
    window.addEventListener('supabaseReady', () => {
        setTimeout(loadExistingSupabaseImages, 1000);
    }, { once: true });
}

// Wait for DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSupabaseIntegration);
} else {
    // DOM already loaded
    initializeSupabaseIntegration();
}

// Export for global access
window.SupabaseIntegration = SupabaseIntegration;