
/* =====================================================
   HUZEFA MOIZ KHOKHARWALA — PORTFOLIO JAVASCRIPT
   Navigation | Scroll Reveal | Progress | Contact Form
===================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. MOBILE NAVIGATION

    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {

        const closeMenu = () => {
            navLinks.classList.remove('open');
            menuToggle.classList.remove('active');

            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Open navigation');
        };

        const openMenu = () => {
            navLinks.classList.add('open');
            menuToggle.classList.add('active');

            menuToggle.setAttribute('aria-expanded', 'true');
            menuToggle.setAttribute('aria-label', 'Close navigation');
        };

        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.contains('open');

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        // Close menu after clicking a navigation link

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        // Close menu with Escape key

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                closeMenu();
            }
        });

        // Close menu when clicking outside navigation

        document.addEventListener('click', event => {
            if (
                navLinks.classList.contains('open') &&
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }
        });

        // Close mobile menu when returning to desktop layout

        const desktopQuery = window.matchMedia('(min-width: 761px)');

        const handleDesktopResize = event => {
            if (event.matches) {
                closeMenu();
            }
        };

        if (desktopQuery.addEventListener) {
            desktopQuery.addEventListener('change', handleDesktopResize);
        } else {
            desktopQuery.addListener(handleDesktopResize);
        }

    }


    // 2. SCROLL REVEAL ANIMATION

    const revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {

        // Activates the matching CSS animation styles

        document.body.classList.add('js-reveal');

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add('visible');

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: '0px 0px -35px 0px'
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        // Fallback for browsers without IntersectionObserver

        revealElements.forEach(element => {
            element.classList.add('visible');
        });

    }


    // 3. SCROLL PROGRESS BAR

    const progress = document.querySelector('.scroll-progress');

    if (progress) {

        let ticking = false;

        const updateProgress = () => {

            const scrollable =
                document.documentElement.scrollHeight - window.innerHeight;

            const currentScroll =
                window.scrollY || document.documentElement.scrollTop;

            const percent = scrollable > 0
                ? (currentScroll / scrollable) * 100
                : 0;

            progress.style.width =
                `${Math.min(100, Math.max(0, percent))}%`;

            ticking = false;

        };

        window.addEventListener('scroll', () => {

            if (!ticking) {
                window.requestAnimationFrame(updateProgress);
                ticking = true;
            }

        }, { passive: true });

        window.addEventListener('resize', updateProgress);

        updateProgress();

    }


    // 4. AUTOMATIC COPYRIGHT YEAR

    const yearElement = document.getElementById('year');

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // 5. PROFESSIONAL CONTACT FORM

    const contactForm = document.getElementById('contactForm');

    if (contactForm) {

        contactForm.addEventListener('submit', event => {

            event.preventDefault();

            // Validate required fields and email format

            if (!contactForm.reportValidity()) {
                return;
            }

            const formData = new FormData(contactForm);

            const name = formData.get('name').toString().trim();
            const email = formData.get('email').toString().trim();
            const subject = formData.get('subject').toString().trim();
            const message = formData.get('message').toString().trim();

            if (!name || !email || !subject || !message) {

                alert('Please complete all fields before submitting.');

                return;

            }

            // Prepare email subject

            const emailSubject = encodeURIComponent(subject);

            // Prepare professional enquiry message

            const emailBody = encodeURIComponent(
`Hello Huzefa,

My name is ${name}.

My email address: ${email}

Project / Enquiry:
${subject}

Project Details:
${message}

I look forward to discussing this further.

Regards,
${name}`
            );

            // Open the user's default email application

            const recipient = 'codecraft.tech.53@gmail.com';

            const mailtoLink =
                `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;

            window.location.href = mailtoLink;

        });

    }

});


/* =====================================================
   END OF PORTFOLIO JAVASCRIPT
===================================================== */
