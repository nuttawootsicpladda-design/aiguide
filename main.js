// Main JavaScript for ICP LADDA AI Guide

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initImageUpload();
    initScrollAnimations();
    initSmoothScrolling();
    loadSavedPlaceholderImages();
    
    // Update gallery on load
    setTimeout(updatePlaceholderGallery, 1000);
});

// Navigation functionality
function initNavigation() {
    const navToggle = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    }
}

// Image upload functionality
function initImageUpload() {
    const uploadZone = document.getElementById('upload-zone');
    const fileInput = document.getElementById('file-input');
    const uploadedImagesContainer = document.getElementById('uploaded-images');
    
    // Initialize placeholder image upload functionality
    initPlaceholderImageUpload();
    
    if (!uploadZone || !fileInput || !uploadedImagesContainer) return;
    
    // Click to select files (ทุกคนสามารถอัปโหลดได้)
    uploadZone.addEventListener('click', () => {
        fileInput.click();
    });
    
    // File input change event
    fileInput.addEventListener('change', (e) => {
        handleFiles(e.target.files);
    });
    
    // Drag and drop events (ทุกคนสามารถอัปโหลดได้)
    uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.classList.add('dragover');
    });
    
    uploadZone.addEventListener('dragleave', (e) => {
        e.preventDefault();
        uploadZone.classList.remove('dragover');
    });
    
    uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.classList.remove('dragover');
        handleFiles(e.dataTransfer.files);
    });
    
    function handleFiles(files) {
        Array.from(files).forEach(file => {
            if (file.type.startsWith('image/')) {
                if (file.size <= 5 * 1024 * 1024) { // 5MB limit
                    displayImage(file);
                } else {
                    showNotification('ไฟล์ขนาดใหญ่เกินไป (จำกัด 5MB)', 'error');
                }
            } else {
                showNotification('กรุณาเลือกไฟล์รูปภาพเท่านั้น', 'error');
            }
        });
    }
    
    function displayImage(file) {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const imageContainer = document.createElement('div');
            imageContainer.className = 'uploaded-image fade-in';
            
            const imageId = generateUniqueId();
            imageContainer.setAttribute('data-image-id', imageId);
            
            imageContainer.innerHTML = `
                <img src="${e.target.result}" alt="${file.name}">
                <button class="remove-image" onclick="removeImage('${imageId}')">
                    <i class="fas fa-times"></i>
                </button>
            `;
            
            uploadedImagesContainer.appendChild(imageContainer);
            showNotification('อัปโหลดรูปภาพสำเร็จ', 'success');
            
            // Store image data for potential use
            storeImageData(imageId, {
                name: file.name,
                size: file.size,
                type: file.type,
                data: e.target.result
            });
        };
        
        reader.readAsDataURL(file);
    }
}

// Remove image function (global scope for onclick)
window.removeImage = function(imageId) {
    const imageContainer = document.querySelector(`[data-image-id="${imageId}"]`);
    if (imageContainer) {
        imageContainer.remove();
        removeImageData(imageId);
        showNotification('ลบรูปภาพแล้ว', 'success');
    }
};

// Image data storage (simple localStorage implementation)
function storeImageData(id, data) {
    try {
        const storedImages = JSON.parse(localStorage.getItem('uploadedImages') || '{}');
        storedImages[id] = data;
        localStorage.setItem('uploadedImages', JSON.stringify(storedImages));
    } catch (error) {
        console.warn('Cannot store image data:', error);
    }
}

function removeImageData(id) {
    try {
        const storedImages = JSON.parse(localStorage.getItem('uploadedImages') || '{}');
        delete storedImages[id];
        localStorage.setItem('uploadedImages', JSON.stringify(storedImages));
    } catch (error) {
        console.warn('Cannot remove image data:', error);
    }
}

// Utility functions
function generateUniqueId() {
    return 'img_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add notification styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 10000;
                max-width: 400px;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                animation: slideInNotification 0.3s ease-out;
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 12px 16px;
                color: white;
                font-family: var(--font-kanit);
                font-weight: 500;
            }
            
            .notification-success { background-color: var(--success-color); }
            .notification-error { background-color: var(--error-color); }
            .notification-warning { background-color: var(--warning-color); }
            .notification-info { background-color: var(--primary-color); }
            
            .notification-close {
                background: none;
                border: none;
                color: white;
                cursor: pointer;
                padding: 2px;
                margin-left: auto;
            }
            
            @keyframes slideInNotification {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(styles);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.ai-card, .step-card, .rtc-item');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Active navigation link highlighting
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Update active nav link on scroll
window.addEventListener('scroll', updateActiveNavLink);

// Image lazy loading for better performance
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', initLazyLoading);

// Initialize placeholder image upload functionality
function initPlaceholderImageUpload() {
    const placeholders = document.querySelectorAll('.image-placeholder-guide');
    
    placeholders.forEach(placeholder => {
        // Make placeholder clickable for image upload (ทุกคนสามารถอัปโหลดได้)
        placeholder.style.cursor = 'pointer';
        placeholder.addEventListener('click', function() {
            uploadToPlaceholder(this);
        });
        
        // Add upload hint on hover
        placeholder.addEventListener('mouseenter', function() {
            const existingHint = this.querySelector('.upload-hint');
            if (!existingHint) {
                const hint = document.createElement('div');
                hint.className = 'upload-hint';
                hint.innerHTML = '<i class="fas fa-upload"></i> คลิกเพื่ออัปโหลดรูป';
                hint.style.cssText = `
                    position: absolute;
                    bottom: 10px;
                    right: 10px;
                    background: var(--primary-color);
                    color: white;
                    padding: 0.5rem;
                    border-radius: 4px;
                    font-size: 0.8rem;
                    z-index: 10;
                `;
                this.style.position = 'relative';
                this.appendChild(hint);
            }
        });
        
        placeholder.addEventListener('mouseleave', function() {
            const hint = this.querySelector('.upload-hint');
            if (hint) {
                hint.remove();
            }
        });
    });
}

function uploadToPlaceholder(placeholder) {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.style.display = 'none';
    
    fileInput.addEventListener('change', async function(e) {
        const file = e.target.files[0];
        if (file) {
            if (file.size <= 10 * 1024 * 1024) { // 10MB limit
                // ใช้ Supabase ถ้ามี ไม่งั้นใช้ localStorage
                if (window.supabaseClient && window.supabaseIntegration) {
                    await uploadPlaceholderToSupabase(file, placeholder);
                } else {
                    displayImageInPlaceholder(file, placeholder);
                }
            } else {
                showNotification('ไฟล์ขนาดใหญ่เกินไป (จำกัด 10MB)', 'error');
            }
        }
    });
    
    document.body.appendChild(fileInput);
    fileInput.click();
    document.body.removeChild(fileInput);
}

// Upload placeholder image to Supabase
async function uploadPlaceholderToSupabase(file, placeholder) {
    try {
        showNotification('กำลังอัปโหลดรูปภาพ...', 'info');
        
        const placeholderId = placeholder.id || 'placeholder_' + Date.now();
        
        const result = await window.supabaseClient.uploadImage(file, {
            page_url: window.location.href,
            placeholder_id: placeholderId,
            alt_text: file.name
        });
        
        if (result.success) {
            displaySupabaseImageInPlaceholder(result.data, placeholder, placeholderId);
            showNotification('อัปโหลดรูปภาพสำเร็จ!', 'success');
        } else {
            showNotification('เกิดข้อผิดพลาดในการอัปโหลด', 'error');
            console.error('Upload error:', result.error);
        }
    } catch (error) {
        console.error('❌ Error uploading to Supabase:', error);
        showNotification('เกิดข้อผิดพลาดในการอัปโหลด', 'error');
    }
}

// Display Supabase image in placeholder
function displaySupabaseImageInPlaceholder(imageData, placeholder, placeholderId) {
    // Store original content
    if (!placeholder.getAttribute('data-original-content')) {
        placeholder.setAttribute('data-original-content', placeholder.innerHTML);
    }
    
    // Create new image container
    const imageContainer = document.createElement('div');
    imageContainer.className = 'uploaded-placeholder-image';
    imageContainer.style.cssText = `
        position: relative;
        width: 100%;
        height: 100%;
        border-radius: var(--border-radius);
        overflow: hidden;
        background: white;
    `;
    
    imageContainer.innerHTML = `
        <img src="${imageData.storage_url}" alt="${imageData.alt_text}" style="
            width: 100%;
            height: 200px;
            object-fit: cover;
            display: block;
        ">
        <div style="
            position: absolute;
            top: 5px;
            right: 5px;
            display: flex;
            gap: 5px;
        ">
            <button class="image-action-btn" onclick="replaceSupabaseImage('${imageData.id}', '${placeholderId}')" title="เปลี่ยนรูป">
                <i class="fas fa-edit"></i>
            </button>
            <button class="image-action-btn" onclick="removeSupabaseImage('${imageData.id}', '${placeholderId}')" title="ลบรูป">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
    
    // Replace placeholder content
    placeholder.innerHTML = '';
    placeholder.appendChild(imageContainer);
    placeholder.setAttribute('data-placeholder-id', placeholderId);
    placeholder.setAttribute('data-image-id', imageData.id);
    placeholder.style.border = '2px solid var(--primary-color)';
}

// Replace Supabase image
window.replaceSupabaseImage = async function(imageId, placeholderId) {
    const placeholder = document.querySelector(`[data-placeholder-id="${placeholderId}"]`);
    if (placeholder) {
        uploadToPlaceholder(placeholder);
    }
};

// Remove Supabase image
window.removeSupabaseImage = async function(imageId, placeholderId) {
    try {
        const result = await window.supabaseClient.deleteImage(imageId);
        
        if (result.success) {
            const placeholder = document.querySelector(`[data-placeholder-id="${placeholderId}"]`);
            if (placeholder) {
                const originalContent = placeholder.getAttribute('data-original-content');
                placeholder.innerHTML = originalContent;
                placeholder.style.border = '2px dashed var(--gray-300)';
                placeholder.removeAttribute('data-placeholder-id');
                placeholder.removeAttribute('data-image-id');
                placeholder.removeAttribute('data-original-content');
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

function displayImageInPlaceholder(file, placeholder) {
    const reader = new FileReader();
    
    reader.onload = function(e) {
        // Store original content
        const originalContent = placeholder.innerHTML;
        const placeholderId = 'placeholder_' + Date.now();
        
        // Create new image container
        const imageContainer = document.createElement('div');
        imageContainer.className = 'uploaded-placeholder-image';
        imageContainer.style.cssText = `
            position: relative;
            width: 100%;
            height: 100%;
            border-radius: var(--border-radius);
            overflow: hidden;
            background: white;
        `;
        
        imageContainer.innerHTML = `
            <img src="${e.target.result}" alt="${file.name}" style="
                width: 100%;
                height: 200px;
                object-fit: cover;
                display: block;
            ">
            <div style="
                position: absolute;
                top: 5px;
                right: 5px;
                display: flex;
                gap: 5px;
            ">
                <button class="image-action-btn" onclick="replaceImage('${placeholderId}')" title="เปลี่ยนรูป">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="image-action-btn" onclick="removeImage('${placeholderId}')" title="ลบรูป">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        
        // Replace placeholder content
        placeholder.innerHTML = '';
        placeholder.appendChild(imageContainer);
        placeholder.setAttribute('data-placeholder-id', placeholderId);
        placeholder.setAttribute('data-original-content', originalContent);
        placeholder.style.border = '2px solid var(--primary-color)';
        
        // Store image data
        storeImageData(placeholderId, {
            name: file.name,
            size: file.size,
            type: file.type,
            data: e.target.result,
            placeholder: placeholder
        });
        
        showNotification('อัปโหลดรูปภาพสำเร็จ!', 'success');
        
        // Update gallery
        setTimeout(updatePlaceholderGallery, 500);
    };
    
    reader.readAsDataURL(file);
}

// Global functions for image actions
window.replaceImage = function(placeholderId) {
    const storedImages = JSON.parse(localStorage.getItem('uploadedImages') || '{}');
    const imageData = storedImages[placeholderId];
    
    if (imageData && imageData.placeholder) {
        uploadToPlaceholder(imageData.placeholder);
    }
};

window.removeImage = function(placeholderId) {
    const storedImages = JSON.parse(localStorage.getItem('uploadedImages') || '{}');
    const imageData = storedImages[placeholderId];
    
    if (imageData) {
        const placeholder = document.querySelector(`[data-placeholder-id="${placeholderId}"]`);
        if (placeholder) {
            const originalContent = placeholder.getAttribute('data-original-content');
            placeholder.innerHTML = originalContent;
            placeholder.style.border = '2px dashed var(--gray-300)';
            placeholder.removeAttribute('data-placeholder-id');
            placeholder.removeAttribute('data-original-content');
        }
        
        // Remove from storage
        delete storedImages[placeholderId];
        localStorage.setItem('uploadedImages', JSON.stringify(storedImages));
        
        showNotification('ลบรูปภาพแล้ว', 'success');
    }
};

// Add CSS for image action buttons
if (!document.querySelector('#image-action-styles')) {
    const styles = document.createElement('style');
    styles.id = 'image-action-styles';
    styles.textContent = `
        .image-action-btn {
            background: rgba(0, 0, 0, 0.7);
            color: white;
            border: none;
            border-radius: 50%;
            width: 30px;
            height: 30px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            font-size: 0.8rem;
        }
        
        .image-action-btn:hover {
            background: var(--primary-color);
            transform: scale(1.1);
        }
        
        .uploaded-placeholder-image {
            animation: fadeIn 0.3s ease-in-out;
        }
        
        .image-placeholder-guide:hover {
            border-color: var(--primary-color) !important;
            background: linear-gradient(135deg, var(--gray-50) 0%, var(--primary-light) 10%);
        }
        
        .upload-actions {
            display: flex;
            gap: 1rem;
            margin: 1.5rem 0;
            justify-content: center;
            flex-wrap: wrap;
        }
        
        .placeholder-images-gallery {
            margin-top: 2rem;
            padding: 1.5rem;
            background: var(--gray-50);
            border-radius: var(--border-radius-lg);
            display: none;
        }
        
        .placeholder-images-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 1rem;
        }
        
        .gallery-image-card:hover {
            box-shadow: var(--shadow-lg);
        }
        
        .image-preview-modal {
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
        
        .image-preview-modal .modal-backdrop {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
        }
        
        .image-preview-modal .modal-content {
            background: var(--white);
            border-radius: var(--border-radius-lg);
            box-shadow: var(--shadow-xl);
            position: relative;
            z-index: 2;
            max-width: 90vw;
            max-height: 90vh;
            overflow: hidden;
        }
        
        .image-preview-modal .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem 1.5rem;
            border-bottom: 1px solid var(--gray-200);
            background: var(--gray-50);
        }
        
        .image-preview-modal .modal-footer {
            padding: 1rem 1.5rem;
            border-top: 1px solid var(--gray-200);
            background: var(--gray-50);
            text-align: center;
        }
        
        .image-preview-modal .modal-close {
            background: none;
            border: none;
            font-size: 1.25rem;
            color: var(--gray-500);
            cursor: pointer;
            padding: 0.25rem;
            border-radius: 50%;
            transition: all 0.3s ease;
        }
        
        .image-preview-modal .modal-close:hover {
            background: var(--gray-200);
            color: var(--gray-800);
        }
    `;
    document.head.appendChild(styles);
}

// Load saved placeholder images on page load
function loadSavedPlaceholderImages() {
    try {
        const storedImages = JSON.parse(localStorage.getItem('uploadedImages') || '{}');
        
        Object.keys(storedImages).forEach(imageId => {
            const imageData = storedImages[imageId];
            if (imageData && imageData.data) {
                // Find placeholder by stored selector or recreate
                const placeholder = document.querySelector(`[data-placeholder-id="${imageId}"]`);
                if (placeholder) {
                    // Restore image
                    restoreImageToPlaceholder(imageData, placeholder, imageId);
                }
            }
        });
    } catch (error) {
        console.warn('Error loading saved images:', error);
    }
}

function restoreImageToPlaceholder(imageData, placeholder, imageId) {
    // Store original content if not already stored
    if (!placeholder.getAttribute('data-original-content')) {
        placeholder.setAttribute('data-original-content', placeholder.innerHTML);
    }
    
    // Create image container
    const imageContainer = document.createElement('div');
    imageContainer.className = 'uploaded-placeholder-image';
    imageContainer.style.cssText = `
        position: relative;
        width: 100%;
        height: 100%;
        border-radius: var(--border-radius);
        overflow: hidden;
        background: white;
    `;
    
    imageContainer.innerHTML = `
        <img src="${imageData.data}" alt="${imageData.name}" style="
            width: 100%;
            height: 200px;
            object-fit: cover;
            display: block;
        ">
        <div style="
            position: absolute;
            top: 5px;
            right: 5px;
            display: flex;
            gap: 5px;
        ">
            <button class="image-action-btn" onclick="replaceImage('${imageId}')" title="เปลี่ยนรูป">
                <i class="fas fa-edit"></i>
            </button>
            <button class="image-action-btn" onclick="removeImage('${imageId}')" title="ลบรูป">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
    
    // Replace placeholder content
    placeholder.innerHTML = '';
    placeholder.appendChild(imageContainer);
    placeholder.setAttribute('data-placeholder-id', imageId);
    placeholder.style.border = '2px solid var(--primary-color)';
    
    // Update stored data with current placeholder reference
    imageData.placeholder = placeholder;
    const storedImages = JSON.parse(localStorage.getItem('uploadedImages') || '{}');
    storedImages[imageId] = imageData;
    localStorage.setItem('uploadedImages', JSON.stringify(storedImages));
}

// Enhanced global replace function
window.replaceImage = function(placeholderId) {
    const placeholder = document.querySelector(`[data-placeholder-id="${placeholderId}"]`);
    if (placeholder) {
        uploadToPlaceholder(placeholder);
    }
};

// Copy to clipboard functionality (for code examples in guides)
window.copyToClipboard = function(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('คัดลอกแล้ว!', 'success');
    }).catch(() => {
        showNotification('ไม่สามารถคัดลอกได้', 'error');
    });
};

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    // ESC key to close mobile menu
    if (e.key === 'Escape') {
        const navMenu = document.getElementById('nav-menu');
        const navToggle = document.getElementById('mobile-menu');
        
        if (navMenu && navToggle) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
        
        // Close image preview modal
        const modal = document.querySelector('.image-preview-modal');
        if (modal) {
            modal.remove();
        }
    }
});

// Global functions for gallery management
window.showAllUploadedImages = function() {
    updatePlaceholderGallery();
    const gallery = document.getElementById('placeholder-gallery');
    if (gallery) {
        gallery.scrollIntoView({ behavior: 'smooth' });
        gallery.style.backgroundColor = 'var(--gray-50)';
        setTimeout(() => {
            gallery.style.backgroundColor = '';
        }, 2000);
    }
};

window.clearAllImages = function() {
    if (confirm('คุณแน่ใจหรือไม่ที่จะลบรูปทั้งหมด? การกระทำนี้ไม่สามารถย้อนกลับได้')) {
        // Clear localStorage
        localStorage.removeItem('uploadedImages');
        
        // Reset all placeholders
        const placeholders = document.querySelectorAll('[data-placeholder-id]');
        placeholders.forEach(placeholder => {
            const originalContent = placeholder.getAttribute('data-original-content');
            if (originalContent) {
                placeholder.innerHTML = originalContent;
                placeholder.style.border = '2px dashed var(--gray-300)';
                placeholder.removeAttribute('data-placeholder-id');
                placeholder.removeAttribute('data-original-content');
            }
        });
        
        // Clear uploaded images section
        const uploadedImagesContainer = document.getElementById('uploaded-images');
        if (uploadedImagesContainer) {
            uploadedImagesContainer.innerHTML = '';
        }
        
        // Clear gallery
        updatePlaceholderGallery();
        
        showNotification('ลบรูปทั้งหมดแล้ว', 'success');
    }
};

function updatePlaceholderGallery() {
    const galleryGrid = document.getElementById('placeholder-images-grid');
    const gallery = document.getElementById('placeholder-gallery');
    
    if (!galleryGrid || !gallery) return;
    
    try {
        const storedImages = JSON.parse(localStorage.getItem('uploadedImages') || '{}');
        const placeholderImages = Object.values(storedImages).filter(img => img.data);
        
        if (placeholderImages.length === 0) {
            gallery.style.display = 'none';
            return;
        }
        
        gallery.style.display = 'block';
        galleryGrid.innerHTML = '';
        
        placeholderImages.forEach((imageData, index) => {
            const imageCard = document.createElement('div');
            imageCard.className = 'gallery-image-card';
            imageCard.style.cssText = `
                background: white;
                border-radius: var(--border-radius);
                overflow: hidden;
                box-shadow: var(--shadow-md);
                transition: transform 0.3s ease;
                cursor: pointer;
            `;
            
            imageCard.innerHTML = `
                <img src="${imageData.data}" alt="${imageData.name}" style="
                    width: 100%;
                    height: 120px;
                    object-fit: cover;
                ">
                <div style="padding: 0.75rem;">
                    <h5 style="margin: 0 0 0.25rem 0; font-size: 0.9rem; color: var(--gray-800);">
                        ${imageData.name}
                    </h5>
                    <p style="margin: 0; font-size: 0.8rem; color: var(--gray-500);">
                        ${formatFileSize(imageData.size)}
                    </p>
                </div>
            `;
            
            // Add hover effect
            imageCard.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-3px)';
            });
            
            imageCard.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
            
            // Add click to preview
            imageCard.addEventListener('click', function() {
                previewImage(imageData);
            });
            
            galleryGrid.appendChild(imageCard);
        });
        
    } catch (error) {
        console.warn('Error updating gallery:', error);
        gallery.style.display = 'none';
    }
}

function previewImage(imageData) {
    const modal = document.createElement('div');
    modal.className = 'image-preview-modal';
    modal.innerHTML = `
        <div class="modal-backdrop" onclick="this.parentElement.remove()"></div>
        <div class="modal-content" style="max-width: 90vw; max-height: 90vh;">
            <div class="modal-header">
                <h3 style="margin: 0;">${imageData.name}</h3>
                <button class="modal-close" onclick="this.closest('.image-preview-modal').remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body" style="text-align: center; padding: 0;">
                <img src="${imageData.data}" alt="${imageData.name}" style="
                    max-width: 100%;
                    max-height: 70vh;
                    object-fit: contain;
                ">
            </div>
            <div class="modal-footer">
                <p style="margin: 0; color: var(--gray-600); font-size: 0.9rem;">
                    ขนาด: ${formatFileSize(imageData.size)} | ประเภท: ${imageData.type}
                </p>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Performance monitoring
function logPerformance() {
    if ('performance' in window) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const perfData = window.performance.timing;
                const loadTime = perfData.loadEventEnd - perfData.navigationStart;
                console.log(`Page load time: ${loadTime}ms`);
            }, 0);
        });
    }
}

// Initialize performance monitoring in development
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    logPerformance();
}