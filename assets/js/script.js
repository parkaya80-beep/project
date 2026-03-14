// Toggle mobile menu
const menuToggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('.main-nav ul');

if (menuToggle && navList) {
    menuToggle.addEventListener('click', () => {
        navList.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded', 
            menuToggle.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
    });

    // Close menu when clicking on a link
    navList.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// Settings dropdown functionality
const settingsToggle = document.querySelector('.settings-toggle');
const settingsDropdown = document.querySelector('.settings-dropdown');
const darkModeToggle = document.getElementById('darkModeToggle');
const languageToggle = document.getElementById('languageToggle');

// Load saved preferences
const savedTheme = localStorage.getItem('theme');
const savedLanguage = localStorage.getItem('language');

// Apply saved theme
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    darkModeToggle.checked = true;
}

// Apply saved language
if (savedLanguage === 'en') {
    document.documentElement.setAttribute('dir', 'ltr');
    document.documentElement.setAttribute('lang', 'en');
    languageToggle.checked = true;
    updateLanguage('en');
}

// Force language update on page load
document.addEventListener('DOMContentLoaded', function() {
    const currentLanguage = localStorage.getItem('language') || 'ar';
    if (currentLanguage === 'en') {
        updateLanguage('en');
        updateAriaLabels('en');
    }
});

// Toggle settings dropdown
if (settingsToggle && settingsDropdown) {
    settingsToggle.addEventListener('click', () => {
        const isExpanded = settingsToggle.getAttribute('aria-expanded') === 'true';
        settingsToggle.setAttribute('aria-expanded', !isExpanded);
        settingsDropdown.classList.toggle('active');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!settingsToggle.contains(e.target) && !settingsDropdown.contains(e.target)) {
            settingsDropdown.classList.remove('active');
            settingsToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

// Dark mode toggle functionality
if (darkModeToggle) {
    darkModeToggle.addEventListener('change', () => {
        if (darkModeToggle.checked) {
            document.body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
        }
    });
}

// Language toggle functionality
if (languageToggle) {
    languageToggle.addEventListener('change', () => {
        if (languageToggle.checked) {
            // Switch to English
            document.documentElement.setAttribute('dir', 'ltr');
            document.documentElement.setAttribute('lang', 'en');
            localStorage.setItem('language', 'en');
            updateLanguage('en');
            updateAriaLabels('en');
        } else {
            // Switch to Arabic
            document.documentElement.setAttribute('dir', 'rtl');
            document.documentElement.setAttribute('lang', 'ar');
            localStorage.setItem('language', 'ar');
            updateLanguage('ar');
            updateAriaLabels('ar');
        }
    });
}

// Update language function
function updateLanguage(lang) {
    // Update all elements with data-ar and data-en attributes
    const elements = document.querySelectorAll('[data-ar][data-en]');
    elements.forEach(element => {
        if (element.tagName === 'INPUT' && element.type === 'submit') {
            element.value = element.getAttribute(`data-${lang}`);
        } else {
            element.textContent = element.getAttribute(`data-${lang}`);
        }
    });

    // Update elements with data-ar-label and data-en-label (for aria-label)
    const labelElements = document.querySelectorAll('[data-ar-label][data-en-label]');
    labelElements.forEach(element => {
        element.setAttribute('aria-label', element.getAttribute(`data-${lang}-label`));
    });

    // Update page title
    const titleElement = document.querySelector('title');
    if (titleElement && titleElement.hasAttribute(`data-${lang}`)) {
        titleElement.textContent = titleElement.getAttribute(`data-${lang}`);
    }

    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription && metaDescription.hasAttribute(`data-${lang}`)) {
        metaDescription.setAttribute('content', metaDescription.getAttribute(`data-${lang}`));
    }

    // Update meta keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords && metaKeywords.hasAttribute(`data-${lang}`)) {
        metaKeywords.setAttribute('content', metaKeywords.getAttribute(`data-${lang}`));
    }
}

// Update aria labels for accessibility
function updateAriaLabels(lang) {
    const settingsButton = document.querySelector('.settings-toggle');
    const menuButton = document.querySelector('.menu-toggle');
    
    if (settingsButton) {
        settingsButton.setAttribute('aria-label', settingsButton.getAttribute(`data-${lang}-label`));
    }
    
    if (menuButton) {
        menuButton.setAttribute('aria-label', menuButton.getAttribute(`data-${lang}-label`));
    }
}

// Contact form validation
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        formFeedback.textContent = '';
        formFeedback.style.color = '';
        
        let valid = true;
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        
        // Reset styles
        name.style.borderColor = '';
        email.style.borderColor = '';
        
        // Validate name
        if (!name.value.trim()) {
            valid = false;
            name.style.borderColor = '#af0215';
            formFeedback.textContent += 'الاسم مطلوب. ';
        } else {
            name.style.borderColor = '#07b596';
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim()) {
            valid = false;
            email.style.borderColor = '#af0215';
            formFeedback.textContent += 'البريد الإلكتروني مطلوب. ';
        } else if (!emailRegex.test(email.value)) {
            valid = false;
            email.style.borderColor = '#af0215';
            formFeedback.textContent = 'الرجاء إدخال بريد إلكتروني صحيح. ';
        } else {
            email.style.borderColor = '#07b596';
        }
        
        if (valid) {
            formFeedback.textContent = 'تم الإرسال بنجاح! شكراً للتواصل معنا.';
            formFeedback.style.color = '#07b596';
            contactForm.reset();
            name.style.borderColor = '';
            email.style.borderColor = '';
            
            // Clear success message after 5 seconds
            setTimeout(() => {
                formFeedback.textContent = '';
            }, 5000);
        } else {
            formFeedback.style.color = '#af0215';
        }
    });
    
    // Clear error border on focus
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.style.borderColor = '';
        });
    });
}
