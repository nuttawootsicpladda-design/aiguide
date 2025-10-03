// JavaScript for Features page functionality

document.addEventListener('DOMContentLoaded', function() {
    initTipsCarousel();
    initFeatureInteractions();
    initCodeExamples();
    initDemoAnimations();
});

// Tips Carousel
let currentTipIndex = 1;
const totalTips = 4;

function initTipsCarousel() {
    // Auto-advance tips every 5 seconds
    setInterval(nextTip, 5000);
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            prevTip();
        } else if (e.key === 'ArrowRight') {
            nextTip();
        }
    });
}

function nextTip() {
    currentTipIndex = currentTipIndex >= totalTips ? 1 : currentTipIndex + 1;
    showTip(currentTipIndex);
}

function prevTip() {
    currentTipIndex = currentTipIndex <= 1 ? totalTips : currentTipIndex - 1;
    showTip(currentTipIndex);
}

function currentTip(n) {
    currentTipIndex = n;
    showTip(n);
}

function showTip(n) {
    const tips = document.querySelectorAll('.tip-card');
    const dots = document.querySelectorAll('.dot');
    
    // Hide all tips
    tips.forEach(tip => tip.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Show selected tip
    if (tips[n - 1]) {
        tips[n - 1].classList.add('active');
    }
    
    if (dots[n - 1]) {
        dots[n - 1].classList.add('active');
    }
}

// Feature Interactions
function initFeatureInteractions() {
    // Add click handlers for feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('click', function() {
            expandFeatureCard(this);
        });
    });
    
    // Add hover effects for productivity cards
    const productivityCards = document.querySelectorAll('.productivity-card');
    productivityCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            animateProductivityCard(this);
        });
    });
    
    // Add interactions for app download buttons
    const downloadButtons = document.querySelectorAll('.app-download');
    downloadButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            showComingSoonMessage(this);
        });
    });
}

function expandFeatureCard(card) {
    // Toggle expanded state
    const isExpanded = card.classList.contains('expanded');
    
    // Remove expanded from all cards
    document.querySelectorAll('.feature-card').forEach(c => {
        c.classList.remove('expanded');
    });
    
    // Toggle current card
    if (!isExpanded) {
        card.classList.add('expanded');
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    // Add expanded styles if not already added
    if (!document.querySelector('#feature-card-styles')) {
        const styles = document.createElement('style');
        styles.id = 'feature-card-styles';
        styles.textContent = `
            .feature-card.expanded {
                transform: scale(1.02);
                box-shadow: var(--shadow-xl);
                z-index: 10;
                position: relative;
            }
            
            .feature-card.expanded .feature-demo,
            .feature-card.expanded .use-cases {
                display: block;
            }
            
            .feature-card .feature-demo,
            .feature-card .use-cases {
                display: none;
                margin-top: 1.5rem;
                animation: fadeIn 0.3s ease-in-out;
            }
        `;
        document.head.appendChild(styles);
    }
}

function animateProductivityCard(card) {
    const icon = card.querySelector('.card-icon i');
    if (icon) {
        icon.style.transform = 'scale(1.2) rotate(5deg)';
        setTimeout(() => {
            icon.style.transform = 'scale(1) rotate(0deg)';
        }, 300);
    }
}

function showComingSoonMessage(button) {
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-clock"></i> <span>เร็วๆ นี้</span>';
    button.style.opacity = '0.7';
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.opacity = '1';
    }, 2000);
}

// Code Examples Animation
function initCodeExamples() {
    const codeExamples = document.querySelectorAll('.code-example');
    
    codeExamples.forEach(example => {
        const codeRequest = example.querySelector('.code-request');
        const codeResponse = example.querySelector('.code-response');
        
        if (codeRequest && codeResponse) {
            // Initially hide response
            codeResponse.style.opacity = '0';
            codeResponse.style.transform = 'translateY(20px)';
            
            // Observe when code example comes into view
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            animateCodeResponse(codeResponse);
                        }, 1000);
                        observer.unobserve(entry.target);
                    }
                });
            });
            
            observer.observe(example);
        }
    });
}

function animateCodeResponse(codeResponse) {
    codeResponse.style.transition = 'all 0.5s ease-out';
    codeResponse.style.opacity = '1';
    codeResponse.style.transform = 'translateY(0)';
    
    // Add typing effect
    const code = codeResponse.querySelector('code');
    if (code) {
        const text = code.textContent;
        code.textContent = '';
        
        let i = 0;
        const typeInterval = setInterval(() => {
            code.textContent += text.charAt(i);
            i++;
            if (i >= text.length) {
                clearInterval(typeInterval);
            }
        }, 50);
    }
}

// Demo Animations
function initDemoAnimations() {
    // Animate auto-complete demo
    const autocompleteDemo = document.querySelector('.autocomplete-demo .typing-area');
    if (autocompleteDemo) {
        animateAutoComplete(autocompleteDemo);
    }
    
    // Animate voice steps
    const voiceSteps = document.querySelectorAll('.voice-step');
    if (voiceSteps.length > 0) {
        animateVoiceSteps(voiceSteps);
    }
    
    // Animate format grid
    const formatItems = document.querySelectorAll('.format-item');
    if (formatItems.length > 0) {
        animateFormatItems(formatItems);
    }
}

function animateAutoComplete(demo) {
    const typedText = demo.querySelector('.typed-text');
    const suggestedText = demo.querySelector('.suggested-text');
    
    // Initial state
    suggestedText.style.opacity = '0.5';
    suggestedText.style.transform = 'translateX(-10px)';
    
    // Animate suggestion appearance
    setTimeout(() => {
        suggestedText.style.transition = 'all 0.3s ease-out';
        suggestedText.style.opacity = '0.7';
        suggestedText.style.transform = 'translateX(0)';
    }, 1500);
    
    // Add click handler to simulate completion
    demo.addEventListener('click', function() {
        if (typedText && suggestedText) {
            const fullText = typedText.textContent + suggestedText.textContent;
            typedText.textContent = fullText;
            suggestedText.textContent = '';
            suggestedText.style.opacity = '0';
            
            // Show completion feedback
            demo.style.backgroundColor = '#E8F5E8';
            setTimeout(() => {
                demo.style.backgroundColor = '';
                // Reset after 3 seconds
                setTimeout(() => {
                    typedText.textContent = 'โปรดช่วย';
                    suggestedText.textContent = 'วิเคราะห์ข้อมูลยอดขายของเรา';
                    suggestedText.style.opacity = '0.7';
                }, 2000);
            }, 500);
        }
    });
}

function animateVoiceSteps(steps) {
    steps.forEach((step, index) => {
        step.addEventListener('mouseenter', function() {
            // Animate current step
            this.style.transform = 'scale(1.1)';
            this.style.backgroundColor = 'var(--primary-color)';
            this.style.color = 'white';
            this.style.borderRadius = '8px';
            
            // Dim other steps
            steps.forEach((otherStep, otherIndex) => {
                if (otherIndex !== index) {
                    otherStep.style.opacity = '0.5';
                }
            });
        });
        
        step.addEventListener('mouseleave', function() {
            // Reset all steps
            steps.forEach(s => {
                s.style.transform = 'scale(1)';
                s.style.backgroundColor = '';
                s.style.color = '';
                s.style.borderRadius = '';
                s.style.opacity = '1';
            });
        });
    });
}

function animateFormatItems(items) {
    // Create intersection observer for format items
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const items = entry.target.querySelectorAll('.format-item');
                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.animation = 'bounceIn 0.5s ease-out forwards';
                    }, index * 100);
                });
                observer.unobserve(entry.target);
            }
        });
    });
    
    const formatGrid = document.querySelector('.format-grid');
    if (formatGrid) {
        // Initially hide items
        items.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
        });
        
        observer.observe(formatGrid);
    }
    
    // Add bounce animation CSS if not exists
    if (!document.querySelector('#format-animation-styles')) {
        const styles = document.createElement('style');
        styles.id = 'format-animation-styles';
        styles.textContent = `
            @keyframes bounceIn {
                0% {
                    opacity: 0;
                    transform: translateY(20px) scale(0.9);
                }
                60% {
                    opacity: 1;
                    transform: translateY(-5px) scale(1.05);
                }
                100% {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
            }
        `;
        document.head.appendChild(styles);
    }
}

// Keyboard Shortcuts Demo
function initKeyboardShortcuts() {
    const shortcuts = document.querySelectorAll('.shortcut-item');
    
    shortcuts.forEach(shortcut => {
        shortcut.addEventListener('click', function() {
            const keys = this.querySelectorAll('kbd');
            
            // Animate key press
            keys.forEach(key => {
                key.style.transform = 'scale(0.95)';
                key.style.backgroundColor = 'var(--primary-color)';
                key.style.color = 'white';
            });
            
            setTimeout(() => {
                keys.forEach(key => {
                    key.style.transform = 'scale(1)';
                    key.style.backgroundColor = '';
                    key.style.color = '';
                });
            }, 150);
            
            // Show shortcut description
            const description = this.querySelector('span').textContent;
            showNotification(`คีย์ลัด: ${description}`, 'info');
        });
    });
}

// Template Examples Interaction
function initTemplateExamples() {
    const templateItems = document.querySelectorAll('.template-item');
    
    templateItems.forEach(item => {
        item.addEventListener('click', function() {
            const templateName = this.querySelector('.template-name').textContent;
            const templateDesc = this.querySelector('.template-desc').textContent;
            
            // Show template demo
            showTemplateDemo(templateName, templateDesc);
        });
        
        // Add hover effect
        item.addEventListener('mouseenter', function() {
            this.style.backgroundColor = 'var(--primary-color)';
            this.style.color = 'white';
            this.style.transform = 'translateY(-2px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
            this.style.color = '';
            this.style.transform = 'translateY(0)';
        });
    });
}

function showTemplateDemo(name, description) {
    const demo = document.createElement('div');
    demo.className = 'template-demo-modal';
    demo.innerHTML = `
        <div class="modal-backdrop" onclick="this.parentElement.remove()"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h3>Template: ${name}</h3>
                <button class="modal-close" onclick="this.closest('.template-demo-modal').remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <p><strong>คำอธิบาย:</strong> ${description}</p>
                <div class="demo-input">
                    <label>พิมพ์ ${name} เพื่อใช้ template นี้</label>
                    <div class="input-demo">${name}</div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(demo);
    
    // Add modal animation
    demo.style.animation = 'modalFadeIn 0.3s ease-out';
}

// Language Tags Animation
function initLanguageTags() {
    const langTags = document.querySelectorAll('.lang-tag');
    
    langTags.forEach((tag, index) => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.backgroundColor = 'var(--primary-color)';
            this.style.color = 'white';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.backgroundColor = '';
            this.style.color = '';
        });
        
        // Add staggered entrance animation
        tag.style.animationDelay = `${index * 100}ms`;
        tag.classList.add('fade-in');
    });
}

// Plugin Items Interaction
function initPluginItems() {
    const pluginItems = document.querySelectorAll('.plugin-item');
    
    pluginItems.forEach(item => {
        item.addEventListener('click', function() {
            const pluginName = this.querySelector('span').textContent;
            showPluginInfo(pluginName);
        });
    });
}

function showPluginInfo(pluginName) {
    const pluginDescriptions = {
        'Web Search': 'ค้นหาข้อมูลล่าสุดจากอินเทอร์เน็ต',
        'Calculator': 'คำนวณทางคณิตศาสตร์และสถิติ',
        'Maps': 'ค้นหาสถานที่และเส้นทาง',
        'Calendar': 'จัดการตารางเวลาและนัดหมาย',
        'Analytics': 'วิเคราะห์ข้อมูลและสร้างกราฟ',
        'Cloud Storage': 'เชื่อมต่อกับ Google Drive, Dropbox'
    };
    
    const description = pluginDescriptions[pluginName] || 'ข้อมูลเพิ่มเติมจะมาเร็วๆ นี้';
    showNotification(`${pluginName}: ${description}`, 'info', 4000);
}

// Initialize all interactions when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initKeyboardShortcuts();
    initTemplateExamples();
    initLanguageTags();
    initPluginItems();
});

// Smooth scroll for quick links
document.addEventListener('DOMContentLoaded', function() {
    const quickLinks = document.querySelectorAll('.quick-link');
    
    quickLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 100;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Add highlight effect to target section
                targetElement.style.backgroundColor = 'var(--gray-50)';
                setTimeout(() => {
                    targetElement.style.backgroundColor = '';
                }, 2000);
            }
        });
    });
});

// Progress indicator for reading
function initReadingProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    progressBar.innerHTML = '<div class="progress-fill"></div>';
    
    // Add styles
    const styles = document.createElement('style');
    styles.textContent = `
        .reading-progress {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            height: 3px;
            background: rgba(0,0,0,0.1);
            z-index: 1001;
        }
        
        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
            width: 0%;
            transition: width 0.3s ease;
        }
    `;
    
    document.head.appendChild(styles);
    document.body.appendChild(progressBar);
    
    // Update progress on scroll
    window.addEventListener('scroll', function() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrollTop = window.pageYOffset;
        
        const progress = (scrollTop / documentHeight) * 100;
        const progressFill = progressBar.querySelector('.progress-fill');
        progressFill.style.width = Math.min(progress, 100) + '%';
    });
}

// Initialize reading progress
document.addEventListener('DOMContentLoaded', initReadingProgress);

// Export function for potential external use
window.featuresGuide = {
    nextTip,
    prevTip,
    currentTip,
    showTemplateDemo,
    showPluginInfo
};