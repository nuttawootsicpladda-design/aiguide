// JavaScript for Settings Page functionality

document.addEventListener('DOMContentLoaded', function() {
    initThemeSettings();
    initFontSizeControl();
    initToggleSwitches();
    initRangeSliders();
    initBackupRestore();
});

// Theme Settings
function initThemeSettings() {
    const themeInputs = document.querySelectorAll('input[name="theme"]');
    
    themeInputs.forEach(input => {
        input.addEventListener('change', function() {
            applyTheme(this.value);
            saveThemePreference(this.value);
        });
    });

    // Load saved theme
    loadThemePreference();
}

function applyTheme(theme) {
    const body = document.body;
    
    // Remove existing theme classes
    body.classList.remove('theme-light', 'theme-dark', 'theme-auto');
    
    // Apply new theme
    switch(theme) {
        case 'light':
            body.classList.add('theme-light');
            break;
        case 'dark':
            body.classList.add('theme-dark');
            break;
        case 'auto':
            body.classList.add('theme-auto');
            applyAutoTheme();
            break;
    }
    
    showNotification(`เปลี่ยนเป็น ${getThemeName(theme)} แล้ว`, 'success');
}

function applyAutoTheme() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const body = document.body;
    
    if (prefersDark) {
        body.classList.add('auto-dark');
    } else {
        body.classList.add('auto-light');
    }
}

function getThemeName(theme) {
    switch(theme) {
        case 'light': return 'Light Theme';
        case 'dark': return 'Dark Theme';
        case 'auto': return 'Auto Theme';
        default: return 'Default Theme';
    }
}

function saveThemePreference(theme) {
    localStorage.setItem('preferred-theme', theme);
}

function loadThemePreference() {
    const savedTheme = localStorage.getItem('preferred-theme') || 'light';
    const themeInput = document.querySelector(`input[value="${savedTheme}"]`);
    
    if (themeInput) {
        themeInput.checked = true;
        applyTheme(savedTheme);
    }
}

// Font Size Control
function initFontSizeControl() {
    const fontSizeRange = document.getElementById('font-size-range');
    const fontPreviewText = document.getElementById('font-preview-text');
    
    if (!fontSizeRange || !fontPreviewText) return;
    
    fontSizeRange.addEventListener('input', function() {
        const fontSize = this.value + 'px';
        fontPreviewText.style.fontSize = fontSize;
        applyFontSize(this.value);
    });
    
    // Load saved font size
    const savedFontSize = localStorage.getItem('font-size') || '14';
    fontSizeRange.value = savedFontSize;
    fontPreviewText.style.fontSize = savedFontSize + 'px';
    applyFontSize(savedFontSize);
}

function applyFontSize(size) {
    document.documentElement.style.setProperty('--base-font-size', size + 'px');
    localStorage.setItem('font-size', size);
    
    // Update preview text
    const previewText = document.getElementById('font-preview-text');
    if (previewText) {
        previewText.style.fontSize = size + 'px';
    }
}

// Toggle Switches
function initToggleSwitches() {
    const toggleSwitches = document.querySelectorAll('.toggle-switch input[type="checkbox"]');
    
    toggleSwitches.forEach(toggle => {
        toggle.addEventListener('change', function() {
            const settingName = this.closest('.setting-item').querySelector('h4').textContent;
            const isEnabled = this.checked;
            
            handleToggleSetting(settingName, isEnabled);
        });
    });
}

function handleToggleSetting(settingName, isEnabled) {
    const settings = {
        'บันทึกประวัติการสนทนา': 'chat-history',
        'ลบประวัติอัตโนมัติ': 'auto-delete',
        'ส่งด้วย Enter': 'enter-send',
        'แสดงสถานะพิมพ์': 'typing-status',
        'เสียงแจ้งเตือน': 'sound-notifications',
        'โหมดไม่บันทึก': 'incognito-mode',
        'เข้ารหัสข้อมูล': 'encrypt-data'
    };
    
    const settingKey = settings[settingName];
    if (settingKey) {
        localStorage.setItem(settingKey, isEnabled);
        showNotification(`${isEnabled ? 'เปิด' : 'ปิด'}${settingName}แล้ว`, 'success');
    }
}

// Range Sliders
function initRangeSliders() {
    const speedSlider = document.querySelector('.speed-slider');
    const creativitySlider = document.querySelector('.creativity-slider');
    
    if (speedSlider) {
        speedSlider.addEventListener('input', function() {
            const speed = this.value;
            localStorage.setItem('response-speed', speed);
            showSliderValue(this, `ความเร็ว: ${speed}`);
        });
    }
    
    if (creativitySlider) {
        creativitySlider.addEventListener('input', function() {
            const creativity = this.value;
            localStorage.setItem('creativity-level', creativity);
            showSliderValue(this, `ความคิดสร้างสรรค์: ${creativity}%`);
        });
    }
}

function showSliderValue(slider, text) {
    // Create or update tooltip
    let tooltip = slider.nextElementSibling;
    if (!tooltip || !tooltip.classList.contains('slider-tooltip')) {
        tooltip = document.createElement('div');
        tooltip.className = 'slider-tooltip';
        slider.parentNode.insertBefore(tooltip, slider.nextSibling);
    }
    
    tooltip.textContent = text;
    tooltip.style.cssText = `
        position: absolute;
        background: var(--gray-800);
        color: white;
        padding: 0.25rem 0.5rem;
        border-radius: 4px;
        font-size: 0.8rem;
        margin-top: -2rem;
        z-index: 10;
        opacity: 1;
        transition: opacity 0.3s ease;
    `;
    
    // Hide tooltip after 2 seconds
    setTimeout(() => {
        tooltip.style.opacity = '0';
    }, 2000);
}

// Context Select
document.addEventListener('DOMContentLoaded', function() {
    const contextSelect = document.querySelector('.context-select');
    if (contextSelect) {
        contextSelect.addEventListener('change', function() {
            const contextSize = this.value;
            localStorage.setItem('context-memory', contextSize);
            showNotification(`ตั้งหน่วยความจำบริบทเป็น ${contextSize} ข้อความ`, 'success');
        });
    }
});

// Backup & Restore Functions
function initBackupRestore() {
    const backupBtn = document.querySelector('.backup-btn');
    const restoreBtn = document.querySelector('.restore-btn');
    const restoreFile = document.getElementById('restore-file');
    
    if (backupBtn) {
        backupBtn.addEventListener('click', performBackup);
    }
    
    if (restoreFile) {
        restoreFile.addEventListener('change', handleRestore);
    }
}

function performBackup() {
    try {
        const backupData = {
            timestamp: new Date().toISOString(),
            version: '1.0',
            settings: {
                theme: localStorage.getItem('preferred-theme') || 'light',
                fontSize: localStorage.getItem('font-size') || '14',
                chatHistory: localStorage.getItem('chat-history') === 'true',
                autoDelete: localStorage.getItem('auto-delete') === 'true',
                enterSend: localStorage.getItem('enter-send') !== 'false',
                typingStatus: localStorage.getItem('typing-status') !== 'false',
                soundNotifications: localStorage.getItem('sound-notifications') === 'true',
                incognitoMode: localStorage.getItem('incognito-mode') === 'true',
                encryptData: localStorage.getItem('encrypt-data') !== 'false',
                responseSpeed: localStorage.getItem('response-speed') || '3',
                creativityLevel: localStorage.getItem('creativity-level') || '70',
                contextMemory: localStorage.getItem('context-memory') || '20'
            },
            chatHistory: getChatHistory(),
            uploadedImages: JSON.parse(localStorage.getItem('uploadedImages') || '{}')
        };
        
        const dataStr = JSON.stringify(backupData, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `icp-ladda-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showNotification('สำรองข้อมูลสำเร็จ!', 'success');
        
    } catch (error) {
        console.error('Backup error:', error);
        showNotification('เกิดข้อผิดพลาดในการสำรองข้อมูล', 'error');
    }
}

function handleRestore(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const backupData = JSON.parse(e.target.result);
            
            if (validateBackupData(backupData)) {
                restoreSettings(backupData.settings);
                restoreChatHistory(backupData.chatHistory);
                restoreUploadedImages(backupData.uploadedImages);
                
                showNotification('กู้คืนข้อมูลสำเร็จ! หน้าเว็บจะรีเฟรชอัตโนมัติ', 'success');
                
                // Refresh page after 2 seconds
                setTimeout(() => {
                    location.reload();
                }, 2000);
            } else {
                showNotification('ไฟล์สำรองข้อมูลไม่ถูกต้อง', 'error');
            }
        } catch (error) {
            console.error('Restore error:', error);
            showNotification('เกิดข้อผิดพลาดในการกู้คืนข้อมูล', 'error');
        }
    };
    
    reader.readAsText(file);
    
    // Clear the file input
    event.target.value = '';
}

function validateBackupData(data) {
    return data && 
           data.version && 
           data.settings && 
           typeof data.settings === 'object';
}

function restoreSettings(settings) {
    Object.keys(settings).forEach(key => {
        const value = settings[key];
        
        switch(key) {
            case 'theme':
                localStorage.setItem('preferred-theme', value);
                break;
            case 'fontSize':
                localStorage.setItem('font-size', value);
                break;
            case 'chatHistory':
                localStorage.setItem('chat-history', value);
                break;
            case 'autoDelete':
                localStorage.setItem('auto-delete', value);
                break;
            case 'enterSend':
                localStorage.setItem('enter-send', value);
                break;
            case 'typingStatus':
                localStorage.setItem('typing-status', value);
                break;
            case 'soundNotifications':
                localStorage.setItem('sound-notifications', value);
                break;
            case 'incognitoMode':
                localStorage.setItem('incognito-mode', value);
                break;
            case 'encryptData':
                localStorage.setItem('encrypt-data', value);
                break;
            case 'responseSpeed':
                localStorage.setItem('response-speed', value);
                break;
            case 'creativityLevel':
                localStorage.setItem('creativity-level', value);
                break;
            case 'contextMemory':
                localStorage.setItem('context-memory', value);
                break;
        }
    });
}

function restoreChatHistory(chatHistory) {
    if (chatHistory && Array.isArray(chatHistory)) {
        localStorage.setItem('chat-history-data', JSON.stringify(chatHistory));
    }
}

function restoreUploadedImages(images) {
    if (images && typeof images === 'object') {
        localStorage.setItem('uploadedImages', JSON.stringify(images));
    }
}

function getChatHistory() {
    try {
        return JSON.parse(localStorage.getItem('chat-history-data') || '[]');
    } catch (error) {
        return [];
    }
}

// Reset Functions
function confirmReset() {
    const modal = createConfirmModal(
        'ยืนยันการรีเซ็ต',
        'คุณแน่ใจหรือไม่ที่จะรีเซ็ตการตั้งค่าทั้งหมด? การกระทำนี้ไม่สามารถย้อนกลับได้',
        performReset
    );
    
    document.body.appendChild(modal);
}

function performReset() {
    try {
        // Clear all localStorage
        const keysToKeep = ['uploadedImages']; // Keep uploaded images
        const allKeys = Object.keys(localStorage);
        
        allKeys.forEach(key => {
            if (!keysToKeep.includes(key)) {
                localStorage.removeItem(key);
            }
        });
        
        showNotification('รีเซ็ตการตั้งค่าเรียบร้อย! หน้าเว็บจะรีเฟรชอัตโนมัติ', 'success');
        
        setTimeout(() => {
            location.reload();
        }, 2000);
        
    } catch (error) {
        console.error('Reset error:', error);
        showNotification('เกิดข้อผิดพลาดในการรีเซ็ต', 'error');
    }
}

// Modal Helper Functions
function createConfirmModal(title, message, onConfirm) {
    const modal = document.createElement('div');
    modal.className = 'confirm-modal';
    modal.innerHTML = `
        <div class="modal-backdrop" onclick="this.parentElement.remove()"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h3>${title}</h3>
                <button class="modal-close" onclick="this.closest('.confirm-modal').remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <p>${message}</p>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="this.closest('.confirm-modal').remove()">
                    ยกเลิก
                </button>
                <button class="btn btn-danger confirm-btn">
                    ยืนยัน
                </button>
            </div>
        </div>
    `;
    
    // Add styles
    if (!document.querySelector('#modal-styles')) {
        const styles = document.createElement('style');
        styles.id = 'modal-styles';
        styles.textContent = `
            .confirm-modal {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                animation: modalFadeIn 0.3s ease-out;
            }
            
            .modal-backdrop {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.5);
            }
            
            .modal-content {
                background: var(--white);
                border-radius: var(--border-radius-lg);
                box-shadow: var(--shadow-xl);
                max-width: 500px;
                width: 90vw;
                position: relative;
                z-index: 2;
            }
            
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1.5rem 2rem;
                border-bottom: 1px solid var(--gray-200);
            }
            
            .modal-header h3 {
                margin: 0;
                color: var(--gray-800);
            }
            
            .modal-close {
                background: none;
                border: none;
                font-size: 1.25rem;
                color: var(--gray-500);
                cursor: pointer;
                padding: 0.25rem;
                border-radius: 50%;
                transition: all 0.3s ease;
            }
            
            .modal-close:hover {
                background: var(--gray-100);
                color: var(--gray-800);
            }
            
            .modal-body {
                padding: 2rem;
            }
            
            .modal-footer {
                display: flex;
                justify-content: flex-end;
                gap: 1rem;
                padding: 1.5rem 2rem;
                border-top: 1px solid var(--gray-200);
            }
            
            @keyframes modalFadeIn {
                from {
                    opacity: 0;
                    transform: scale(0.95);
                }
                to {
                    opacity: 1;
                    transform: scale(1);
                }
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Add confirm button handler
    const confirmBtn = modal.querySelector('.confirm-btn');
    confirmBtn.addEventListener('click', function() {
        onConfirm();
        modal.remove();
    });
    
    return modal;
}

// Export Settings Function
function exportSettings() {
    try {
        const settings = {
            theme: localStorage.getItem('preferred-theme') || 'light',
            fontSize: localStorage.getItem('font-size') || '14',
            // Add other settings as needed
        };
        
        const dataStr = JSON.stringify(settings, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'settings.json';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showNotification('ส่งออกการตั้งค่าสำเร็จ!', 'success');
        
    } catch (error) {
        showNotification('เกิดข้อผิดพลาดในการส่งออก', 'error');
    }
}

// Load Settings on Page Load
function loadAllSettings() {
    // Theme
    loadThemePreference();
    
    // Font Size
    const savedFontSize = localStorage.getItem('font-size') || '14';
    const fontRange = document.getElementById('font-size-range');
    if (fontRange) {
        fontRange.value = savedFontSize;
        applyFontSize(savedFontSize);
    }
    
    // Toggle switches
    const toggleSettings = {
        'chat-history': true,
        'auto-delete': false,
        'enter-send': true,
        'typing-status': true,
        'sound-notifications': false,
        'incognito-mode': false,
        'encrypt-data': true
    };
    
    Object.keys(toggleSettings).forEach(setting => {
        const savedValue = localStorage.getItem(setting);
        const value = savedValue !== null ? savedValue === 'true' : toggleSettings[setting];
        
        // Find and set toggle
        const toggle = findToggleBySettingName(setting);
        if (toggle) {
            toggle.checked = value;
        }
    });
    
    // Range sliders
    const speedSlider = document.querySelector('.speed-slider');
    if (speedSlider) {
        speedSlider.value = localStorage.getItem('response-speed') || '3';
    }
    
    const creativitySlider = document.querySelector('.creativity-slider');
    if (creativitySlider) {
        creativitySlider.value = localStorage.getItem('creativity-level') || '70';
    }
    
    // Context select
    const contextSelect = document.querySelector('.context-select');
    if (contextSelect) {
        contextSelect.value = localStorage.getItem('context-memory') || '20';
    }
}

function findToggleBySettingName(settingKey) {
    const settingNames = {
        'chat-history': 'บันทึกประวัติการสนทนา',
        'auto-delete': 'ลบประวัติอัตโนมัติ',
        'enter-send': 'ส่งด้วย Enter',
        'typing-status': 'แสดงสถานะพิมพ์',
        'sound-notifications': 'เสียงแจ้งเตือน',
        'incognito-mode': 'โหมดไม่บันทึก',
        'encrypt-data': 'เข้ารหัสข้อมูล'
    };
    
    const settingName = settingNames[settingKey];
    if (!settingName) return null;
    
    const settingItems = document.querySelectorAll('.setting-item');
    for (let item of settingItems) {
        const h4 = item.querySelector('h4');
        if (h4 && h4.textContent === settingName) {
            return item.querySelector('input[type="checkbox"]');
        }
    }
    
    return null;
}

// Initialize all settings when page loads
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(loadAllSettings, 100); // Small delay to ensure DOM is ready
});

// Listen for system theme changes
if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        const currentTheme = localStorage.getItem('preferred-theme');
        if (currentTheme === 'auto') {
            applyAutoTheme();
        }
    });
}