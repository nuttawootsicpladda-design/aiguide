// JavaScript for Prompt Builder functionality

document.addEventListener('DOMContentLoaded', function() {
    initCategoryTabs();
    initPromptBuilder();
    initPromptCopying();
});

// Category tabs functionality
function initCategoryTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            const targetContent = document.getElementById(category);
            if (targetContent) {
                targetContent.classList.add('active');
            }
            
            // Analytics tracking
            trackCategoryView(category);
        });
    });
}

// Prompt builder functionality
function initPromptBuilder() {
    const roleInput = document.getElementById('role-input');
    const taskInput = document.getElementById('task-input');
    const contextInput = document.getElementById('context-input');
    
    // Real-time generation as user types
    [roleInput, taskInput, contextInput].forEach(input => {
        if (input) {
            input.addEventListener('input', debounce(updateGeneratedPrompt, 500));
        }
    });
}

// Generate prompt function
function generatePrompt() {
    const generateBtn = document.querySelector('.generate-btn');
    
    // Add loading state
    generateBtn.classList.add('generating');
    generateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> กำลังสร้าง...';
    
    // Simulate processing time for better UX
    setTimeout(() => {
        updateGeneratedPrompt();
        
        // Remove loading state
        generateBtn.classList.remove('generating');
        generateBtn.innerHTML = '<i class="fas fa-magic"></i> สร้าง Prompt';
        
        // Show success feedback
        showNotification('สร้าง Prompt สำเร็จ!', 'success');
    }, 800);
}

// Update generated prompt
function updateGeneratedPrompt() {
    const role = document.getElementById('role-input').value.trim();
    const task = document.getElementById('task-input').value.trim();
    const context = document.getElementById('context-input').value.trim();
    
    const generatedPromptDiv = document.getElementById('generated-prompt');
    const copyBtn = document.getElementById('copy-generated-btn');
    
    if (role || task || context) {
        let prompt = '';
        
        if (role) {
            prompt += role + ' ';
        }
        
        if (task) {
            prompt += task + ' ';
        }
        
        if (context) {
            prompt += context;
        }
        
        // Clean up the prompt
        prompt = prompt.trim();
        
        if (prompt) {
            generatedPromptDiv.innerHTML = prompt;
            generatedPromptDiv.classList.add('has-content');
            copyBtn.style.display = 'flex';
            
            // Store generated prompt for copying
            generatedPromptDiv.setAttribute('data-prompt', prompt);
        } else {
            resetGeneratedPrompt();
        }
    } else {
        resetGeneratedPrompt();
    }
}

function resetGeneratedPrompt() {
    const generatedPromptDiv = document.getElementById('generated-prompt');
    const copyBtn = document.getElementById('copy-generated-btn');
    
    generatedPromptDiv.innerHTML = `
        <p class="placeholder-text">
            <i class="fas fa-arrow-left"></i>
            กรอกข้อมูลทางซ้ายเพื่อสร้าง Prompt
        </p>
    `;
    generatedPromptDiv.classList.remove('has-content');
    copyBtn.style.display = 'none';
}

// Copy generated prompt
function copyGeneratedPrompt() {
    const generatedPromptDiv = document.getElementById('generated-prompt');
    const prompt = generatedPromptDiv.getAttribute('data-prompt');
    const copyBtn = document.getElementById('copy-generated-btn');
    
    if (prompt) {
        navigator.clipboard.writeText(prompt).then(() => {
            // Visual feedback
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i class="fas fa-check"></i> คัดลอกแล้ว!';
            copyBtn.classList.add('copy-success');
            
            setTimeout(() => {
                copyBtn.innerHTML = originalText;
                copyBtn.classList.remove('copy-success');
            }, 2000);
            
            showNotification('คัดลอก Prompt แล้ว!', 'success');
            trackPromptCopy('generated');
        }).catch(() => {
            showNotification('ไม่สามารถคัดลอกได้', 'error');
        });
    }
}

// Initialize prompt copying functionality
function initPromptCopying() {
    // This function is called from the HTML onclick attributes
    // but we can enhance it here if needed
}

// Copy individual prompt function (called from HTML)
function copyPrompt(button) {
    const promptCard = button.closest('.prompt-card');
    const promptText = promptCard.querySelector('.prompt-text').textContent.trim();
    const promptTitle = promptCard.querySelector('.prompt-header h3').textContent;
    
    navigator.clipboard.writeText(promptText).then(() => {
        // Visual feedback
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="fas fa-check"></i> คัดลอกแล้ว!';
        button.classList.add('copy-success');
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.classList.remove('copy-success');
        }, 2000);
        
        showNotification(`คัดลอก Prompt "${promptTitle}" แล้ว!`, 'success');
        trackPromptCopy('example', promptTitle);
    }).catch(() => {
        showNotification('ไม่สามารถคัดลอกได้', 'error');
    });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Analytics functions
function trackCategoryView(category) {
    // Analytics tracking for category views
    if (typeof gtag !== 'undefined') {
        gtag('event', 'view_prompt_category', {
            'category': category,
            'page_title': document.title
        });
    }
    
    console.log(`Category viewed: ${category}`);
}

function trackPromptCopy(type, promptTitle = null) {
    // Analytics tracking for prompt copying
    if (typeof gtag !== 'undefined') {
        gtag('event', 'copy_prompt', {
            'prompt_type': type,
            'prompt_title': promptTitle || 'custom',
            'page_title': document.title
        });
    }
    
    console.log(`Prompt copied: ${type} - ${promptTitle || 'custom'}`);
}

// Prompt suggestions based on input
function initPromptSuggestions() {
    const roleInput = document.getElementById('role-input');
    const taskInput = document.getElementById('task-input');
    const contextInput = document.getElementById('context-input');
    
    const roleSuggestions = [
        'คุณเป็นผู้เชี่ยวชาญด้านการตลาดดิจิทัล',
        'คุณเป็นครูสอนภาษาอังกฤษที่มีประสบการณ์ 10 ปี',
        'คุณเป็นนักเขียนที่ได้รับรางวัล',
        'คุณเป็นนักวิเคราะห์ธุรกิจ',
        'คุณเป็นโค้ชด้านการพัฒนาตนเอง',
        'คุณเป็นเชฟมืออาชีพ',
        'คุณเป็นนักออกแบบ UI/UX'
    ];
    
    const taskSuggestions = [
        'สร้างแผนการตลาด',
        'เขียนบทความ',
        'วิเคราะห์ข้อมูล',
        'ออกแบบหลักสูตร',
        'แก้ไขปัญหา',
        'เขียนโค้ด',
        'แปลภาษา'
    ];
    
    const contextSuggestions = [
        'สำหรับกลุ่มเป้าหมายวัย 25-35 ปี',
        'งบประมาณ 50,000 บาท',
        'ภายใน 3 เดือน',
        'สำหรับผู้เริ่มต้น',
        'ใช้ภาษาง่ายๆ',
        'ความยาว 500 คำ',
        'เป็นรูปแบบขั้นตอน'
    ];
    
    // Add autocomplete functionality (basic implementation)
    addAutoComplete(roleInput, roleSuggestions);
    addAutoComplete(taskInput, taskSuggestions);
    addAutoComplete(contextInput, contextSuggestions);
}

function addAutoComplete(input, suggestions) {
    if (!input) return;
    
    input.addEventListener('input', function() {
        const value = this.value.toLowerCase();
        if (value.length < 2) return;
        
        const matches = suggestions.filter(suggestion => 
            suggestion.toLowerCase().includes(value)
        );
        
        // Simple implementation - could be enhanced with proper dropdown
        if (matches.length > 0 && !matches.includes(this.value)) {
            // Show first match as placeholder or hint
            this.setAttribute('placeholder', matches[0]);
        }
    });
}

// Template system for quick prompt creation
const promptTemplates = {
    marketing: {
        role: 'คุณเป็นผู้เชี่ยวชาญด้านการตลาดดิจิทัลที่มีประสบการณ์ 10 ปี',
        task: 'สร้างแผนการตลาดสำหรับธุรกิจ',
        context: 'งบประมาณ จำกัด กลุ่มเป้าหมาย และช่วงเวลาที่ต้องการ'
    },
    education: {
        role: 'คุณเป็นครูสอนที่มีประสบการณ์ 15 ปี',
        task: 'สร้างแผนการเรียนการสอน',
        context: 'สำหรับนักเรียนระดับ ภายในเวลา และมีเป้าหมาย'
    },
    writing: {
        role: 'คุณเป็นนักเขียนมืออาชีพ',
        task: 'เขียนเนื้อหา',
        context: 'ความยาว กลุ่มเป้าหมาย และจุดประสงค์'
    },
    analysis: {
        role: 'คุณเป็นนักวิเคราะห์ข้อมูล',
        task: 'วิเคราะห์และสรุป',
        context: 'ประเภทข้อมูล วัตถุประสงค์ และรูปแบบการนำเสนอ'
    }
};

function loadTemplate(templateName) {
    const template = promptTemplates[templateName];
    if (!template) return;
    
    document.getElementById('role-input').value = template.role;
    document.getElementById('task-input').value = template.task;
    document.getElementById('context-input').value = template.context;
    
    updateGeneratedPrompt();
    showNotification(`โหลด Template "${templateName}" แล้ว`, 'success');
}

// Export functions for potential use by other scripts
window.promptBuilder = {
    generatePrompt,
    copyGeneratedPrompt,
    loadTemplate,
    updateGeneratedPrompt
};

// Initialize suggestions on load
document.addEventListener('DOMContentLoaded', initPromptSuggestions);

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + Enter to generate prompt
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        const activeElement = document.activeElement;
        if (activeElement && (activeElement.id === 'role-input' || 
            activeElement.id === 'task-input' || 
            activeElement.id === 'context-input')) {
            e.preventDefault();
            generatePrompt();
        }
    }
    
    // Ctrl/Cmd + C when generated prompt is focused to copy
    if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
        const generatedPrompt = document.getElementById('generated-prompt');
        if (generatedPrompt && generatedPrompt.classList.contains('has-content')) {
            copyGeneratedPrompt();
        }
    }
});

// Form validation and enhancement
function validatePromptInputs() {
    const role = document.getElementById('role-input').value.trim();
    const task = document.getElementById('task-input').value.trim();
    const context = document.getElementById('context-input').value.trim();
    
    const warnings = [];
    
    if (!role) {
        warnings.push('ควรระบุบทบาทของ AI เพื่อผลลัพธ์ที่ดีขึ้น');
    }
    
    if (!task) {
        warnings.push('ควรระบุงานที่ต้องการให้ทำอย่างชัดเจน');
    }
    
    if (task && task.length < 10) {
        warnings.push('คำอธิบายงานควรมีรายละเอียดมากขึ้น');
    }
    
    // Show warnings if any
    if (warnings.length > 0) {
        const warningText = warnings.join('<br>');
        showNotification(warningText, 'warning');
    }
    
    return warnings.length === 0;
}

// Enhanced notification system specifically for prompts
function showPromptNotification(message, type = 'info', duration = 3000) {
    showNotification(message, type, duration);
}

// Save and load prompts to/from localStorage
function savePromptToStorage(prompt, name) {
    try {
        const savedPrompts = JSON.parse(localStorage.getItem('savedPrompts') || '[]');
        const promptData = {
            id: Date.now(),
            name: name,
            prompt: prompt,
            createdAt: new Date().toISOString()
        };
        
        savedPrompts.push(promptData);
        localStorage.setItem('savedPrompts', JSON.stringify(savedPrompts));
        
        return true;
    } catch (error) {
        console.error('Error saving prompt:', error);
        return false;
    }
}

function loadSavedPrompts() {
    try {
        return JSON.parse(localStorage.getItem('savedPrompts') || '[]');
    } catch (error) {
        console.error('Error loading saved prompts:', error);
        return [];
    }
}

// Prompt sharing functionality
function sharePrompt(prompt, title = 'Custom Prompt') {
    if (navigator.share) {
        navigator.share({
            title: `${title} - ICP LADDA AI Guide`,
            text: prompt,
            url: window.location.href
        }).catch(console.error);
    } else {
        // Fallback: copy to clipboard with URL
        const shareText = `${title}\n\n${prompt}\n\nสร้างจาก: ${window.location.href}`;
        navigator.clipboard.writeText(shareText).then(() => {
            showNotification('คัดลอกข้อมูลสำหรับแชร์แล้ว!', 'success');
        }).catch(() => {
            showNotification('ไม่สามารถแชร์ได้', 'error');
        });
    }
}

// Add share functionality to prompt cards
document.addEventListener('DOMContentLoaded', function() {
    const promptCards = document.querySelectorAll('.prompt-card');
    promptCards.forEach(card => {
        const header = card.querySelector('.prompt-header');
        const shareBtn = document.createElement('button');
        shareBtn.className = 'share-prompt-btn';
        shareBtn.innerHTML = '<i class="fas fa-share-alt"></i>';
        shareBtn.title = 'แชร์ Prompt';
        shareBtn.style.cssText = `
            background: rgba(255,255,255,0.2);
            border: none;
            color: white;
            padding: 0.5rem;
            border-radius: 50%;
            cursor: pointer;
            margin-left: 1rem;
            transition: all 0.3s ease;
        `;
        
        shareBtn.addEventListener('click', function() {
            const title = card.querySelector('h3').textContent;
            const prompt = card.querySelector('.prompt-text').textContent.trim();
            sharePrompt(prompt, title);
        });
        
        shareBtn.addEventListener('mouseover', function() {
            this.style.background = 'rgba(255,255,255,0.3)';
        });
        
        shareBtn.addEventListener('mouseout', function() {
            this.style.background = 'rgba(255,255,255,0.2)';
        });
        
        header.appendChild(shareBtn);
    });
});