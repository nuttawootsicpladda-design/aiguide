// JavaScript for guide pages functionality

document.addEventListener('DOMContentLoaded', function() {
    initFAQ();
    initTableOfContents();
    initProgressIndicator();
});

// FAQ Toggle Functionality
function toggleFAQ(element) {
    const faqItem = element.parentElement;
    const answer = faqItem.querySelector('.faq-answer');
    const isActive = element.classList.contains('active');
    
    // Close all other FAQ items
    document.querySelectorAll('.faq-question').forEach(question => {
        question.classList.remove('active');
        const otherAnswer = question.parentElement.querySelector('.faq-answer');
        otherAnswer.classList.remove('show');
    });
    
    // Toggle current item
    if (!isActive) {
        element.classList.add('active');
        answer.classList.add('show');
    }
}

// Initialize FAQ functionality
function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            toggleFAQ(this);
        });
    });
}

// Table of Contents Generator
function initTableOfContents() {
    const tocContainer = document.querySelector('#table-of-contents');
    if (!tocContainer) return;
    
    const headings = document.querySelectorAll('h2[id], h3[id]');
    if (headings.length === 0) return;
    
    let tocHTML = '<nav class="toc-nav"><h3>สารบัญ</h3><ul class="toc-list">';
    
    headings.forEach(heading => {
        const id = heading.getAttribute('id');
        const text = heading.textContent;
        const level = heading.tagName.toLowerCase();
        const className = level === 'h3' ? 'toc-sub' : '';
        
        tocHTML += `<li class="toc-item ${className}">
            <a href="#${id}" class="toc-link">${text}</a>
        </li>`;
    });
    
    tocHTML += '</ul></nav>';
    tocContainer.innerHTML = tocHTML;
    
    // Add smooth scroll behavior to TOC links
    const tocLinks = document.querySelectorAll('.toc-link');
    tocLinks.forEach(link => {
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
                
                // Update active TOC link
                updateActiveTOCLink(targetId);
            }
        });
    });
    
    // Update active TOC link on scroll
    window.addEventListener('scroll', updateActiveTOCOnScroll);
}

// Update active TOC link
function updateActiveTOCLink(activeId) {
    document.querySelectorAll('.toc-link').forEach(link => {
        link.classList.remove('active');
    });
    
    const activeLink = document.querySelector(`.toc-link[href="#${activeId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

// Update active TOC link on scroll
function updateActiveTOCOnScroll() {
    const headings = document.querySelectorAll('h2[id], h3[id]');
    const scrollPosition = window.scrollY + 150;
    
    let activeHeading = null;
    
    headings.forEach(heading => {
        const headingTop = heading.offsetTop;
        if (scrollPosition >= headingTop) {
            activeHeading = heading.getAttribute('id');
        }
    });
    
    if (activeHeading) {
        updateActiveTOCLink(activeHeading);
    }
}

// Progress Indicator
function initProgressIndicator() {
    const progressContainer = document.querySelector('#reading-progress');
    if (!progressContainer) return;
    
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    progressBar.innerHTML = '<div class="progress-fill"></div>';
    
    progressContainer.appendChild(progressBar);
    
    window.addEventListener('scroll', updateProgressIndicator);
}

function updateProgressIndicator() {
    const progressFill = document.querySelector('.progress-fill');
    if (!progressFill) return;
    
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrollTop = window.pageYOffset;
    
    const progress = (scrollTop / documentHeight) * 100;
    progressFill.style.width = Math.min(progress, 100) + '%';
}

// Copy to Clipboard with enhanced feedback
window.copyToClipboard = function(text, button) {
    navigator.clipboard.writeText(text).then(() => {
        // Original button text
        const originalText = button ? button.innerHTML : '';
        
        if (button) {
            button.innerHTML = '<i class="fas fa-check"></i> คัดลอกแล้ว!';
            button.style.background = 'var(--success-color)';
            
            setTimeout(() => {
                button.innerHTML = originalText;
                button.style.background = '';
            }, 2000);
        }
        
        showNotification('คัดลอกลิงก์แล้ว!', 'success');
    }).catch(() => {
        showNotification('ไม่สามารถคัดลอกได้', 'error');
    });
};

// Enhanced image zoom functionality
function initImageZoom() {
    const images = document.querySelectorAll('img:not(.no-zoom)');
    
    images.forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', function() {
            openImageModal(this);
        });
    });
}

function openImageModal(img) {
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="image-modal-content">
            <img src="${img.src}" alt="${img.alt}">
            <button class="close-modal" onclick="closeImageModal()">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <div class="image-modal-backdrop" onclick="closeImageModal()"></div>
    `;
    
    // Add modal styles if not already added
    if (!document.querySelector('#image-modal-styles')) {
        const styles = document.createElement('style');
        styles.id = 'image-modal-styles';
        styles.textContent = `
            .image-modal {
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
            
            .image-modal-backdrop {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.8);
            }
            
            .image-modal-content {
                position: relative;
                max-width: 90vw;
                max-height: 90vh;
                z-index: 2;
            }
            
            .image-modal-content img {
                max-width: 100%;
                max-height: 90vh;
                object-fit: contain;
                border-radius: 8px;
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
            }
            
            .close-modal {
                position: absolute;
                top: -15px;
                right: -15px;
                background: var(--white);
                border: none;
                border-radius: 50%;
                width: 40px;
                height: 40px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
                color: var(--gray-700);
                font-size: 1.2rem;
                transition: all 0.3s ease;
            }
            
            .close-modal:hover {
                background: var(--error-color);
                color: var(--white);
                transform: scale(1.1);
            }
            
            @keyframes modalFadeIn {
                from {
                    opacity: 0;
                    transform: scale(0.9);
                }
                to {
                    opacity: 1;
                    transform: scale(1);
                }
            }
        `;
        document.head.appendChild(styles);
    }
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
}

window.closeImageModal = function() {
    const modal = document.querySelector('.image-modal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
    }
};

// Print functionality
function initPrintFunction() {
    const printButton = document.querySelector('#print-guide');
    if (!printButton) return;
    
    printButton.addEventListener('click', function() {
        // Hide navigation and other non-essential elements
        const elementsToHide = document.querySelectorAll('.navbar, .quick-links, .page-navigation, .footer');
        elementsToHide.forEach(el => el.style.display = 'none');
        
        // Add print-specific styles
        const printStyles = document.createElement('style');
        printStyles.id = 'print-styles';
        printStyles.textContent = `
            @media print {
                body { font-size: 12pt; line-height: 1.4; }
                .image-placeholder-guide { border: 1px solid #ccc !important; }
                .step-content { box-shadow: none !important; border: 1px solid #ddd; }
                .info-card { box-shadow: none !important; border: 1px solid #ddd; }
                .code-block { background: #f5f5f5 !important; color: #333 !important; }
            }
        `;
        document.head.appendChild(printStyles);
        
        // Print
        window.print();
        
        // Restore elements after printing
        setTimeout(() => {
            elementsToHide.forEach(el => el.style.display = '');
            printStyles.remove();
        }, 1000);
    });
}

// Search functionality within page
function initPageSearch() {
    const searchInput = document.querySelector('#page-search');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        searchInPage(searchTerm);
    });
}

function searchInPage(term) {
    const content = document.querySelector('.main-content');
    const textNodes = getTextNodes(content);
    
    // Clear previous highlights
    clearHighlights();
    
    if (!term) return;
    
    let matchCount = 0;
    textNodes.forEach(node => {
        const text = node.textContent;
        if (text.toLowerCase().includes(term)) {
            highlightText(node, term);
            matchCount++;
        }
    });
    
    updateSearchResults(matchCount);
}

function getTextNodes(element) {
    const textNodes = [];
    const walker = document.createTreeWalker(
        element,
        NodeFilter.SHOW_TEXT,
        null,
        false
    );
    
    let node;
    while (node = walker.nextNode()) {
        if (node.textContent.trim()) {
            textNodes.push(node);
        }
    }
    
    return textNodes;
}

function highlightText(textNode, term) {
    const text = textNode.textContent;
    const regex = new RegExp(`(${term})`, 'gi');
    const highlightedText = text.replace(regex, '<mark class="search-highlight">$1</mark>');
    
    if (highlightedText !== text) {
        const span = document.createElement('span');
        span.innerHTML = highlightedText;
        textNode.parentNode.replaceChild(span, textNode);
    }
}

function clearHighlights() {
    const highlights = document.querySelectorAll('.search-highlight');
    highlights.forEach(highlight => {
        const parent = highlight.parentNode;
        parent.replaceChild(document.createTextNode(highlight.textContent), highlight);
        parent.normalize();
    });
}

function updateSearchResults(count) {
    const resultsElement = document.querySelector('#search-results');
    if (!resultsElement) return;
    
    if (count > 0) {
        resultsElement.textContent = `พบ ${count} รายการ`;
        resultsElement.style.color = 'var(--success-color)';
    } else {
        resultsElement.textContent = 'ไม่พบรายการที่ตรงกัน';
        resultsElement.style.color = 'var(--error-color)';
    }
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + F for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        const searchInput = document.querySelector('#page-search');
        if (searchInput) {
            e.preventDefault();
            searchInput.focus();
        }
    }
    
    // Ctrl/Cmd + P for print
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        const printButton = document.querySelector('#print-guide');
        if (printButton) {
            e.preventDefault();
            printButton.click();
        }
    }
    
    // ESC to close modals
    if (e.key === 'Escape') {
        closeImageModal();
    }
});

// Initialize additional functionality
document.addEventListener('DOMContentLoaded', function() {
    initImageZoom();
    initPrintFunction();
    initPageSearch();
});

// Lazy loading for performance
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                img.classList.add('fade-in');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
}

// Back to top button
function initBackToTop() {
    const backToTopButton = document.createElement('button');
    backToTopButton.className = 'back-to-top';
    backToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopButton.setAttribute('aria-label', 'กลับไปด้านบน');
    
    // Add styles
    if (!document.querySelector('#back-to-top-styles')) {
        const styles = document.createElement('style');
        styles.id = 'back-to-top-styles';
        styles.textContent = `
            .back-to-top {
                position: fixed;
                bottom: 20px;
                right: 20px;
                width: 50px;
                height: 50px;
                background: var(--primary-color);
                color: var(--white);
                border: none;
                border-radius: 50%;
                cursor: pointer;
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
                z-index: 1000;
                box-shadow: var(--shadow-lg);
            }
            
            .back-to-top.show {
                opacity: 1;
                visibility: visible;
            }
            
            .back-to-top:hover {
                background: var(--primary-dark);
                transform: translateY(-3px);
            }
        `;
        document.head.appendChild(styles);
    }
    
    document.body.appendChild(backToTopButton);
    
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Show/hide based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });
}

// Initialize back to top button
document.addEventListener('DOMContentLoaded', initBackToTop);