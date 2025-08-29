// TrainingSystemMVC - Modern Interactive Features
// Developed by [Your Name]

// Add fade-in animation to elements when they come into view
document.addEventListener('DOMContentLoaded', function() {
    // Initialize animations
    initializeAnimations();
    
    // Initialize tooltips
    initializeTooltips();
    
    // Add smooth scrolling
    initializeSmoothScrolling();
    
    // Add developer signature interaction
    initializeDeveloperSignature();
});

// Initialize fade-in animations
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards and feature elements
    document.querySelectorAll('.card, .feature-card, .stat-item').forEach(el => {
        observer.observe(el);
    });
}

// Initialize Bootstrap tooltips
function initializeTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

// Initialize smooth scrolling for anchor links
function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Initialize developer signature interactions
function initializeDeveloperSignature() {
    const signature = document.querySelector('.developer-signature');
    if (signature) {
        signature.addEventListener('click', function() {
            // Add a subtle animation when clicked
            this.style.transform = 'rotate(0deg) scale(1.1)';
            
            // Show a tooltip or notification
            showDeveloperNotification();
            
            setTimeout(() => {
                this.style.transform = 'rotate(2deg) scale(1)';
            }, 200);
        });
    }
}

// Show developer notification
function showDeveloperNotification() {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'developer-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-code"></i>
            <span>Developed by [Your Name]</span>
            <small>Full Stack Developer</small>
        </div>
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add loading animation for forms
function initializeFormLoading() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function() {
            const submitBtn = this.querySelector('button[type="submit"]');
            if (submitBtn) {
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Processing...';
                submitBtn.disabled = true;
                
                // Re-enable after a delay (in case of validation errors)
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 3000);
            }
        });
    });
}

// Add table row hover effects
function initializeTableEffects() {
    const tableRows = document.querySelectorAll('tbody tr');
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.01)';
            this.style.transition = 'transform 0.2s ease';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Add card hover effects
function initializeCardEffects() {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '';
        });
    });
}

// Initialize all effects when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeFormLoading();
    initializeTableEffects();
    initializeCardEffects();
});

// Add a custom console message for developers
console.log(`
%cTrainingSystemMVC
%cDeveloped by [Your Name]
%cA modern training management system built with ASP.NET Core MVC

%cFeatures:
%c- Modern responsive design
%c- Clean MVC architecture
%c- User authentication system
%c- Course management functionality
%c- Professional UI/UX

%cBuilt with ❤️ using ASP.NET Core 8.0
`, 
'color: #2563eb; font-size: 24px; font-weight: bold;',
'color: #64748b; font-size: 16px; font-weight: bold;',
'color: #64748b; font-size: 14px;',
'color: #10b981; font-size: 16px; font-weight: bold;',
'color: #64748b; font-size: 14px;',
'color: #64748b; font-size: 14px;',
'color: #64748b; font-size: 14px;',
'color: #64748b; font-size: 14px;',
'color: #64748b; font-size: 14px;',
'color: #64748b; font-size: 14px;',
'color: #ef4444; font-size: 14px; font-weight: bold;'
);
