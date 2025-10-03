// Admin Authentication System

class AdminAuth {
    constructor() {
        this.isLoggedIn = false;
        this.sessionKey = 'icp_ladda_admin_session';
        this.adminCredentials = {
            username: 'icp_admin',
            password: 'ladda2024!'  // ในการใช้งานจริงควรเข้ารหัส
        };
        this.sessionDuration = 24 * 60 * 60 * 1000; // 24 ชั่วโมง
        
        this.init();
    }
    
    init() {
        this.checkExistingSession();
        this.createAdminModal();
        this.setupEventListeners();
    }
    
    checkExistingSession() {
        const session = localStorage.getItem(this.sessionKey);
        if (session) {
            try {
                const sessionData = JSON.parse(session);
                const currentTime = new Date().getTime();
                
                if (currentTime < sessionData.expiry) {
                    this.isLoggedIn = true;
                    this.updateUIForAdmin();
                } else {
                    // Session หมดอายุ
                    this.logout();
                }
            } catch (e) {
                this.logout();
            }
        }
    }
    
    createAdminModal() {
        const modalHTML = `
            <div id="admin-login-modal" class="admin-modal" style="display: none;">
                <div class="admin-modal-overlay"></div>
                <div class="admin-modal-content">
                    <div class="admin-modal-header">
                        <h3><i class="fas fa-shield-alt"></i> เข้าสู่ระบบผู้ดูแล</h3>
                        <button class="admin-modal-close">&times;</button>
                    </div>
                    <div class="admin-modal-body">
                        <form id="admin-login-form">
                            <div class="admin-form-group">
                                <label for="admin-username">ชื่อผู้ใช้:</label>
                                <input type="text" id="admin-username" required 
                                       placeholder="กรอกชื่อผู้ใช้ผู้ดูแล" autocomplete="username">
                            </div>
                            <div class="admin-form-group">
                                <label for="admin-password">รหัสผ่าน:</label>
                                <input type="password" id="admin-password" required 
                                       placeholder="กรอกรหัสผ่านผู้ดูแล" autocomplete="current-password">
                            </div>
                            <div class="admin-form-actions">
                                <button type="submit" class="btn btn-primary">
                                    <i class="fas fa-sign-in-alt"></i> เข้าสู่ระบบ
                                </button>
                                <button type="button" class="btn btn-secondary admin-modal-close">
                                    ยกเลิก
                                </button>
                            </div>
                        </form>
                        <div id="admin-login-error" class="admin-error" style="display: none;">
                            <i class="fas fa-exclamation-triangle"></i>
                            <span>ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }
    
    setupEventListeners() {
        // Admin login form
        document.getElementById('admin-login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });
        
        // Modal close buttons
        document.querySelectorAll('.admin-modal-close').forEach(btn => {
            btn.addEventListener('click', () => {
                this.closeModal();
            });
        });
        
        // Click outside modal to close
        document.querySelector('.admin-modal-overlay').addEventListener('click', () => {
            this.closeModal();
        });
    }
    
    handleLogin() {
        const username = document.getElementById('admin-username').value;
        const password = document.getElementById('admin-password').value;
        const errorDiv = document.getElementById('admin-login-error');
        
        if (username === this.adminCredentials.username && 
            password === this.adminCredentials.password) {
            
            // Login สำเร็จ
            this.isLoggedIn = true;
            this.saveSession();
            this.updateUIForAdmin();
            this.closeModal();
            this.showNotification('เข้าสู่ระบบผู้ดูแลสำเร็จ!', 'success');
            
            // Clear form
            document.getElementById('admin-login-form').reset();
            errorDiv.style.display = 'none';
            
        } else {
            // Login ไม่สำเร็จ
            errorDiv.style.display = 'block';
            
            // Clear password field
            document.getElementById('admin-password').value = '';
            document.getElementById('admin-password').focus();
        }
    }
    
    saveSession() {
        const sessionData = {
            timestamp: new Date().getTime(),
            expiry: new Date().getTime() + this.sessionDuration
        };
        
        localStorage.setItem(this.sessionKey, JSON.stringify(sessionData));
    }
    
    logout() {
        this.isLoggedIn = false;
        localStorage.removeItem(this.sessionKey);
        this.updateUIForAdmin();
        this.showNotification('ออกจากระบบผู้ดูแลแล้ว', 'info');
    }
    
    updateUIForAdmin() {
        const uploadSections = document.querySelectorAll('.upload-section');
        const adminButtons = document.querySelectorAll('.admin-login-btn');
        const adminLogoutButtons = document.querySelectorAll('.admin-logout-btn');
        
        if (this.isLoggedIn) {
            // แสดงส่วน upload และปุ่ม logout
            uploadSections.forEach(section => {
                section.style.display = 'block';
            });
            
            adminButtons.forEach(btn => {
                btn.style.display = 'none';
            });
            
            adminLogoutButtons.forEach(btn => {
                btn.style.display = 'inline-flex';
            });
            
            // เพิ่ม admin indicator
            this.addAdminIndicator();
            
        } else {
            // ซ่อนส่วน upload และแสดงปุ่ม login
            uploadSections.forEach(section => {
                section.style.display = 'none';
            });
            
            adminButtons.forEach(btn => {
                btn.style.display = 'inline-flex';
            });
            
            adminLogoutButtons.forEach(btn => {
                btn.style.display = 'none';
            });
            
            // ลบ admin indicator
            this.removeAdminIndicator();
        }
    }
    
    addAdminIndicator() {
        if (!document.querySelector('.admin-indicator')) {
            const indicator = document.createElement('div');
            indicator.className = 'admin-indicator';
            indicator.innerHTML = `
                <i class="fas fa-shield-alt"></i>
                <span>โหมดผู้ดูแล</span>
            `;
            
            const navbar = document.querySelector('.navbar .nav-container');
            if (navbar) {
                navbar.appendChild(indicator);
            }
        }
    }
    
    removeAdminIndicator() {
        const indicator = document.querySelector('.admin-indicator');
        if (indicator) {
            indicator.remove();
        }
    }
    
    showModal() {
        document.getElementById('admin-login-modal').style.display = 'flex';
        document.getElementById('admin-username').focus();
    }
    
    closeModal() {
        document.getElementById('admin-login-modal').style.display = 'none';
        document.getElementById('admin-login-error').style.display = 'none';
    }
    
    showNotification(message, type = 'info') {
        // ใช้ฟังก์ชัน showNotification ที่มีอยู่แล้วใน main.js
        if (typeof window.showNotification === 'function') {
            window.showNotification(message, type);
        } else {
            // Fallback notification
            alert(message);
        }
    }
    
    // Public methods
    isAdmin() {
        return this.isLoggedIn;
    }
    
    requireAdmin(callback) {
        if (this.isLoggedIn) {
            callback();
        } else {
            this.showModal();
        }
    }
}

// Initialize Admin Auth System
let adminAuth;

document.addEventListener('DOMContentLoaded', function() {
    adminAuth = new AdminAuth();
    
    // Add admin control buttons to pages
    addAdminControlButtons();
});

function addAdminControlButtons() {
    // เพิ่มปุ่มควบคุมผู้ดูแลในทุกหน้า
    const uploadSections = document.querySelectorAll('.upload-section');
    
    uploadSections.forEach(section => {
        const container = section.querySelector('.container');
        if (container) {
            const controlsHTML = `
                <div class="admin-controls">
                    <button class="btn btn-primary admin-login-btn" onclick="adminAuth.showModal()">
                        <i class="fas fa-shield-alt"></i>
                        เข้าสู่ระบบผู้ดูแล
                    </button>
                    <button class="btn btn-secondary admin-logout-btn" onclick="adminAuth.logout()" style="display: none;">
                        <i class="fas fa-sign-out-alt"></i>
                        ออกจากระบบผู้ดูแล
                    </button>
                </div>
            `;
            
            // Insert before the upload description
            const uploadDescription = section.querySelector('.upload-description');
            if (uploadDescription) {
                uploadDescription.insertAdjacentHTML('afterend', controlsHTML);
            }
        }
    });
}

// Export for global access
window.adminAuth = adminAuth;