document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Content
    const categoryData = {
        app: {
            title: 'App Development',
            subject: '[INQUIRY] App Development & Engineering',
            question: 'What kind of app or software are you looking to build?'
        },
        video: {
            title: 'Video & Media',
            subject: '[INQUIRY] Video & Media Production',
            question: 'What kind of video or media project are you looking to create?'
        },
        content: {
            title: 'Content Strategy',
            subject: '[INQUIRY] Content Strategy & Marketing',
            question: 'What are your current goals for your content marketing?'
        },
        networking: {
            title: 'Networking',
            subject: '[INQUIRY] Networking & Collaboration',
            question: 'How can we collaborate or help each other out?'
        },
        general: {
            title: 'General Contact',
            subject: '[INQUIRY] General Inquiry',
            question: 'What would you like to chat about?'
        }
    };

    // DOM Selection
    const options = document.querySelectorAll('.contact-option');
    const modal = document.getElementById('modal');
    const closeBtn = document.getElementById('close-modal');
    const formSubtitle = document.getElementById('form-subtitle');
    const dynamicQuestionLabel = document.getElementById('dynamic-question-label');
    const hiddenCategory = document.getElementById('hidden-category');
    const formSubject = document.querySelector('.form-subject');
    
    const form = document.getElementById('intake-form');
    const formSuccess = document.getElementById('form-success');
    const submitBtn = document.getElementById('submit-btn');
    const successCloseBtn = document.getElementById('success-close-btn');
    const hoverSound = document.getElementById('hover-sound');

    // UI Sound Effects
    const playHover = () => {
        if (hoverSound) {
            hoverSound.currentTime = 0;
            hoverSound.volume = 0.2;
            hoverSound.play().catch(e => {}); // Catch and ignore if browser blocks auto-play before interaction
        }
    };
    
    // Wire sounds to interactive items
    document.querySelectorAll('.contact-option, .external-link, .submit-btn, .close-btn').forEach(el => {
        el.addEventListener('mouseenter', playHover);
    });

    // Open Modal
    options.forEach(option => {
        option.addEventListener('click', () => {
            const category = option.getAttribute('data-category');
            const data = categoryData[category];

            hiddenCategory.value = category;
            formSubject.value = data.subject;
            formSubtitle.innerHTML = `Inquiring about: <span style="color: #fff;">${data.title}</span>`;
            dynamicQuestionLabel.textContent = data.question;

            form.style.display = 'block';
            formSuccess.style.display = 'none';
            form.reset();

            modal.classList.add('active');
            
            // Auto focus for desktop lightly
            if(window.innerWidth > 768) {
                setTimeout(() => document.getElementById('name').focus(), 300);
            }
        });
    });

    // Close Modal
    const closeModal = () => modal.classList.remove('active');

    closeBtn.addEventListener('click', closeModal);
    successCloseBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

    // Mock Form Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if(submitBtn.disabled) return;
        
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Sending...</span>';
        submitBtn.disabled = true;

        // Mocking API call
        setTimeout(() => {
            form.style.display = 'none';
            formSuccess.style.display = 'block';
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        }, 1000);
    });
});
