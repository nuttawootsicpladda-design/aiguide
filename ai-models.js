// AI Models Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initAIModelsPage();
});

function initAIModelsPage() {
    // Initialize placeholder image upload functionality
    initPlaceholderImageUpload();
    
    // Initialize model animations
    initModelAnimations();
    
    // Initialize smooth scrolling
    initSmoothScrolling();
    
    // Initialize comparison table interactions
    initComparisonTable();
    
    // Initialize choice cards interactions
    initChoiceCards();
}

// Model animations
function initModelAnimations() {
    const modelSections = document.querySelectorAll('.model-section');
    
    // Intersection Observer for fade-in animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    modelSections.forEach(section => {
        observer.observe(section);
    });
}

// Smooth scrolling for navigation
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Comparison table interactions
function initComparisonTable() {
    const tableRows = document.querySelectorAll('.comparison-table tbody tr');
    
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            // Highlight the row
            this.style.backgroundColor = 'var(--primary-light)';
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'all 0.2s ease';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
            this.style.transform = '';
        });
        
        // Add click functionality to show more details
        row.addEventListener('click', function() {
            const modelName = this.querySelector('.model-name').textContent.trim();
            showModelDetails(modelName);
        });
    });
}

// Show model details in a modal or expanded view
function showModelDetails(modelName) {
    // Find the corresponding model section
    const modelId = modelName.toLowerCase().replace(/\s+/g, '');
    const modelSection = document.getElementById(modelId);
    
    if (modelSection) {
        // Scroll to the model section
        modelSection.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
        
        // Highlight the section briefly
        modelSection.style.boxShadow = '0 0 30px rgba(74, 95, 223, 0.3)';
        modelSection.style.transform = 'scale(1.02)';
        modelSection.style.transition = 'all 0.3s ease';
        
        setTimeout(() => {
            modelSection.style.boxShadow = '';
            modelSection.style.transform = '';
        }, 2000);
        
        // Show notification
        showNotification(`กำลังแสดงรายละเอียดของ ${modelName}`, 'info');
    }
}

// Choice cards interactions
function initChoiceCards() {
    const choiceCards = document.querySelectorAll('.choice-card');
    
    choiceCards.forEach(card => {
        // Add parallax effect on mouse move
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
        
        // Add click functionality
        card.addEventListener('click', function() {
            const recommendedModel = this.querySelector('.recommended-model span').textContent;
            const modelName = recommendedModel.replace('แนะนำ: ', '');
            
            // Navigate to the recommended model
            showModelDetails(modelName);
            
            // Add visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

// Floating cards animation enhancement
function enhanceFloatingCards() {
    const floatingCards = document.querySelectorAll('.floating-card');
    
    floatingCards.forEach((card, index) => {
        // Add random movement
        setInterval(() => {
            const randomX = (Math.random() - 0.5) * 20;
            const randomY = (Math.random() - 0.5) * 20;
            
            card.style.transform += ` translate(${randomX}px, ${randomY}px)`;
            
            setTimeout(() => {
                card.style.transform = card.style.transform.replace(/ translate\([^)]+\)/g, '');
            }, 2000);
        }, 5000 + index * 1000);
    });
}

// Model section navigation
function createModelNavigation() {
    const modelSections = document.querySelectorAll('.model-section');
    const navContainer = document.createElement('div');
    navContainer.className = 'models-nav';
    navContainer.innerHTML = `
        <div class="nav-title">ข้ามไปยัง AI Model:</div>
        <div class="nav-buttons"></div>
    `;
    
    const navButtons = navContainer.querySelector('.nav-buttons');
    
    modelSections.forEach(section => {
        const modelId = section.id;
        const modelName = section.querySelector('h3').textContent;
        const modelIcon = section.querySelector('.model-icon i').className;
        
        const button = document.createElement('button');
        button.className = 'nav-button';
        button.innerHTML = `<i class="${modelIcon}"></i> ${modelName}`;
        button.addEventListener('click', () => {
            section.scrollIntoView({ behavior: 'smooth' });
        });
        
        navButtons.appendChild(button);
    });
    
    // Insert navigation before the first model section
    const firstSection = document.querySelector('.model-section');
    if (firstSection) {
        firstSection.parentNode.insertBefore(navContainer, firstSection);
    }
}

// Rating animation
function animateRatings() {
    const ratings = document.querySelectorAll('.rating');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const rating = entry.target;
                rating.style.width = '0';
                rating.style.transition = 'width 1s ease-out';
                
                setTimeout(() => {
                    rating.style.width = '60px';
                }, 200);
                
                observer.unobserve(rating);
            }
        });
    });
    
    ratings.forEach(rating => {
        observer.observe(rating);
    });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    enhanceFloatingCards();
    animateRatings();
    
    // Add smooth reveal animation for stats
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach((stat, index) => {
        const finalNumber = stat.textContent;
        stat.textContent = '0';
        
        setTimeout(() => {
            animateNumber(stat, finalNumber);
        }, index * 200);
    });
});

// Animate numbers counting up
function animateNumber(element, target) {
    const isPercentage = target.includes('%');
    const isPlusSign = target.includes('+');
    const numericValue = parseInt(target.replace(/[^0-9]/g, ''));
    
    let current = 0;
    const increment = numericValue / 30;
    const timer = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
            current = numericValue;
            clearInterval(timer);
        }
        
        let displayValue = Math.floor(current).toString();
        if (isPercentage) displayValue += '%';
        if (isPlusSign) displayValue += '+';
        
        element.textContent = displayValue;
    }, 50);
}

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    const modelSections = Array.from(document.querySelectorAll('.model-section'));
    const currentSection = modelSections.find(section => {
        const rect = section.getBoundingClientRect();
        return rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2;
    });
    
    if (currentSection) {
        const currentIndex = modelSections.indexOf(currentSection);
        
        if (e.key === 'ArrowDown' && currentIndex < modelSections.length - 1) {
            e.preventDefault();
            modelSections[currentIndex + 1].scrollIntoView({ behavior: 'smooth' });
        } else if (e.key === 'ArrowUp' && currentIndex > 0) {
            e.preventDefault();
            modelSections[currentIndex - 1].scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// Export functions for potential external use
window.AIModelsPage = {
    showModelDetails,
    animateNumber,
    initModelAnimations
};