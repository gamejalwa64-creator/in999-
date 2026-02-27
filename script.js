// Scroll Reveal — runs on page load, observes .reveal elements
(function() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.addEventListener('DOMContentLoaded', () => {
        // Auto-tag these elements for reveal animation
        const selectors = [
            '.guide-section',
            '.guide-section-reverse',
            '.toc',
            '.game-categories',
            '.trust-badges',
            '.bonus-grid',
            '.invite-code-box',
            '.faq-list',
            '.lead-text',
            'h2.highlight-heading',
            '.rating-widget'
        ];
        selectors.forEach(sel => {
            document.querySelectorAll(sel).forEach(el => {
                el.classList.add('reveal');
                observer.observe(el);
            });
        });
    });
})();

document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const mainNav = document.getElementById('main-nav');

    menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });

    // Rating stars minimal interaction visual
    const stars = document.querySelectorAll('#rating-stars span');
    
    stars.forEach(star => {
        star.addEventListener('click', () => {
            const val = parseInt(star.getAttribute('data-value'), 10);
            
            stars.forEach(s => {
                if (parseInt(s.getAttribute('data-value'), 10) <= val) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
        });
        
        star.style.cursor = 'pointer';
    });
});

// FAQ Accordion
function toggleFaq(btn) {
    const answer = btn.nextElementSibling;
    const isOpen = btn.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq-q').forEach(q => {
        q.classList.remove('open');
        q.nextElementSibling.classList.remove('open');
    });

    // Open clicked if not already open
    if (!isOpen) {
        btn.classList.add('open');
        answer.classList.add('open');
    }
}

// Copy Invite Code
function copyInviteCode() {
    const code = document.getElementById('invite-code').textContent;
    navigator.clipboard.writeText(code).then(() => {
        const btn = document.getElementById('copy-invite-btn');
        btn.textContent = '✅ Copied!';
        setTimeout(() => { btn.textContent = '📋 Copy Code'; }, 2000);
    }).catch(() => {
        // Fallback for older browsers
        const el = document.createElement('textarea');
        el.value = code;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        const btn = document.getElementById('copy-invite-btn');
        btn.textContent = '✅ Copied!';
        setTimeout(() => { btn.textContent = '📋 Copy Code'; }, 2000);
    });
}

// Copy Gift Code
function copyGiftCode() {
    const code = document.getElementById('daily-gift-code').textContent.trim();
    const btn = document.getElementById('copy-gift-btn');
    navigator.clipboard.writeText(code).then(() => {
        btn.textContent = '✅ Copied!';
        setTimeout(() => { btn.textContent = '📋 Copy Gift Code'; }, 2000);
    }).catch(() => {
        const el = document.createElement('textarea');
        el.value = code;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        btn.textContent = '✅ Copied!';
        setTimeout(() => { btn.textContent = '📋 Copy Gift Code'; }, 2000);
    });
}

