/* ==========================================================================
   RICHA KADIAN | PERSONAL PORTFOLIO JAVASCRIPT
   Clean, Modular, Viva-Ready Vanilla JS Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ----------------------------------------------------------------------
       1. AUTOMATIC FOOTER YEAR INITIALIZATION
       - Dynamically sets the current calendar year in the footer.
       ---------------------------------------------------------------------- */
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }


    /* ----------------------------------------------------------------------
       2. SUBTLE FLOATING PARTICLE CANVAS ANIMATION
       - Draws interactive floating nodes with connecting lines in background.
       ---------------------------------------------------------------------- */
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray = [];
        const numberOfParticles = Math.min(Math.floor(window.innerWidth / 25), 45);

        // Resize Canvas to fill full viewport
        function setCanvasDimensions() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        setCanvasDimensions();
        window.addEventListener('resize', setCanvasDimensions);

        // Particle Class Construction
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 1;
                this.speedX = (Math.random() - 0.5) * 0.8;
                this.speedY = (Math.random() - 0.5) * 0.8;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Bounce off edges
                if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
            }

            draw() {
                ctx.fillStyle = 'rgba(56, 189, 248, 0.4)';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Populate Particle Array
        function initParticles() {
            particlesArray = [];
            for (let i = 0; i < numberOfParticles; i++) {
                particlesArray.push(new Particle());
            }
        }
        initParticles();

        // Connect nearby particles with subtle blue lines
        function connectParticles() {
            for (let a = 0; a < particlesArray.length; a++) {
                for (let b = a; b < particlesArray.length; b++) {
                    const dx = particlesArray[a].x - particlesArray[b].x;
                    const dy = particlesArray[a].y - particlesArray[b].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 110) {
                        ctx.strokeStyle = `rgba(56, 189, 248, ${0.12 - distance / 1000})`;
                        ctx.lineWidth = 0.8;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        // Animation Loop
        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
            }
            connectParticles();
            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }


    /* ----------------------------------------------------------------------
       3. HERO TYPING & DELETING ANIMATION
       - Cycles through 5 professional titles with typing effect.
       ---------------------------------------------------------------------- */
    const typingTextElement = document.getElementById('typing-text');
    const roles = [
        "AI & ML Engineer",
        "Full Stack Developer",
        "Python Developer",
        "Java Developer",
        "Problem Solver"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 100;
    const erasingSpeed = 50;
    const delayBetweenRoles = 2000;

    function typeEffect() {
        if (!typingTextElement) return;

        const currentRole = roles[roleIndex];

        if (isDeleting) {
            // Remove character
            typingTextElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            // Add character
            typingTextElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let nextTimeout = isDeleting ? erasingSpeed : typingSpeed;

        if (!isDeleting && charIndex === currentRole.length) {
            // Pause at end of word
            nextTimeout = delayBetweenRoles;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Move to next title
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            nextTimeout = 400;
        }

        setTimeout(typeEffect, nextTimeout);
    }
    typeEffect();


    /* ----------------------------------------------------------------------
       4. SCROLL PROGRESS BAR & NAVBAR SHRINK ON SCROLL
       - Updates top scroll progress bar and adds .scrolled class to navbar.
       ---------------------------------------------------------------------- */
    const navbar = document.getElementById('main-nav');
    const progressBar = document.getElementById('scroll-progress-bar');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;

        // Update progress bar
        if (progressBar) {
            progressBar.style.width = `${scrollPercent}%`;
        }

        // Shrink Navbar on Scroll
        if (navbar) {
            if (scrollTop > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        // Back to Top Button Visibility
        if (backToTopBtn) {
            if (scrollTop > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }
    });

    // Back to Top Click Action
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }


    /* ----------------------------------------------------------------------
       5. ACTIVE NAVBAR LINK HIGHLIGHT ON SCROLL (SCROLLSPY)
       - Automatically highlights the current active section in nav menu.
       ---------------------------------------------------------------------- */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    function highlightNavOnScroll() {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    window.addEventListener('scroll', highlightNavOnScroll);


    /* ----------------------------------------------------------------------
       6. SECTION REVEAL ANIMATIONS (INTERSECTION OBSERVER)
       - Reveals cards and sections smoothly as they enter viewport.
       ---------------------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        root: null,
        threshold: 0.15
    });

    revealElements.forEach(el => revealObserver.observe(el));


    /* ----------------------------------------------------------------------
       7. ANIMATED STAT COUNTERS (ACHIEVEMENTS SECTION)
       - Counts up numbers smoothly when section is scrolled into view.
       ---------------------------------------------------------------------- */
    const achievementsSection = document.getElementById('achievements');
    const counters = document.querySelectorAll('.counter');
    const decimalCounters = document.querySelectorAll('.counter-decimal');
    let countersStarted = false;

    function startCounters() {
        // Integer Counters
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 1800; // 1.8s
            const startTime = performance.now();

            function updateCount(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const currentVal = Math.floor(progress * target);

                counter.textContent = currentVal;

                if (progress < 1) {
                    requestAnimationFrame(updateCount);
                } else {
                    counter.textContent = target;
                }
            }
            requestAnimationFrame(updateCount);
        });

        // Decimal Counter (CGPA)
        decimalCounters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-target'));
            const duration = 1800;
            const startTime = performance.now();

            function updateDecimalCount(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const currentVal = (progress * target).toFixed(1);

                counter.textContent = currentVal;

                if (progress < 1) {
                    requestAnimationFrame(updateDecimalCount);
                } else {
                    counter.textContent = target.toFixed(1);
                }
            }
            requestAnimationFrame(updateDecimalCount);
        });
    }

    if (achievementsSection) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersStarted) {
                    countersStarted = true;
                    startCounters();
                }
            });
        }, { threshold: 0.3 });

        counterObserver.observe(achievementsSection);
    }


    /* ----------------------------------------------------------------------
       8. BUTTON RIPPLE EFFECT
       - Adds expanding ripple wave effect on button click.
       ---------------------------------------------------------------------- */
    const rippleButtons = document.querySelectorAll('.ripple-btn');
    rippleButtons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });


    /* ----------------------------------------------------------------------
       9. CONTACT FORM CLIENT VALIDATION & ASYNC/PROMISE SUBMISSION
       - Demonstrates ASYNC/AWAIT and PROMISE usage for viva presentation.
       - Validates inputs and simulates an async API HTTP request with Promise.
       ---------------------------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    // Helper function returning a PROMISE that resolves after a simulated delay
    function simulateServerApiCall(formData) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate successful API response (200 OK)
                resolve({
                    status: 200,
                    message: "Message successfully transmitted to server!"
                });
            }, 1200);
        });
    }

    if (contactForm) {
        // Event Listener attached to form using ASYNC callback
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Form Inputs
            const nameInput = document.getElementById('contact-name');
            const emailInput = document.getElementById('contact-email');
            const subjectInput = document.getElementById('contact-subject');
            const messageInput = document.getElementById('contact-message');

            let isValid = true;

            // Name Validation (At least 2 characters)
            if (nameInput.value.trim().length < 2) {
                nameInput.classList.add('is-invalid');
                isValid = false;
            } else {
                nameInput.classList.remove('is-invalid');
            }

            // Email Validation (Regex match)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                emailInput.classList.add('is-invalid');
                isValid = false;
            } else {
                emailInput.classList.remove('is-invalid');
            }

            // Subject Validation
            if (subjectInput.value.trim() === '') {
                subjectInput.classList.add('is-invalid');
                isValid = false;
            } else {
                subjectInput.classList.remove('is-invalid');
            }

            // Message Validation (At least 10 characters)
            if (messageInput.value.trim().length < 10) {
                messageInput.classList.add('is-invalid');
                isValid = false;
            } else {
                messageInput.classList.remove('is-invalid');
            }

            // If validation passes, handle submission asynchronously with ASYNC / AWAIT
            if (isValid) {
                const submitBtn = document.getElementById('submit-btn');
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';

                try {
                    // Collect Form Data into an object
                    const payload = {
                        name: nameInput.value.trim(),
                        email: emailInput.value.trim(),
                        subject: subjectInput.value.trim(),
                        message: messageInput.value.trim()
                    };

                    // AWAIT the Promise resolution from the asynchronous simulated API call
                    const response = await simulateServerApiCall(payload);

                    // Update UI upon Promise resolution
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fas fa-check me-2"></i>Message Sent!';

                    formStatus.classList.remove('d-none', 'text-danger');
                    formStatus.classList.add('text-success');
                    formStatus.innerHTML = `<div class="alert alert-success bg-transparent border-success text-success text-center">Thank you, Richa has received your message! (${response.message})</div>`;

                    contactForm.reset();

                    // Reset button state after 5 seconds
                    setTimeout(() => {
                        submitBtn.innerHTML = '<i class="fas fa-paper-plane me-2"></i>Send Message';
                        formStatus.classList.add('d-none');
                    }, 5000);

                } catch (error) {
                    // Handle rejected Promise or Async Errors
                    console.error("Async Form Submission Error:", error);
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fas fa-paper-plane me-2"></i>Send Message';
                    formStatus.classList.remove('d-none', 'text-success');
                    formStatus.classList.add('text-danger');
                    formStatus.innerHTML = '<div class="alert alert-danger bg-transparent border-danger text-danger text-center">Failed to send message. Please try again.</div>';
                }
            }
        });
    }


    /* ----------------------------------------------------------------------
       10. CERTIFICATE MODAL PREVIEW POPUP
       - Loads certificate image & metadata dynamically into Bootstrap modal.
       ---------------------------------------------------------------------- */
    const modalCertButtons = document.querySelectorAll('.open-cert-modal');
    const certModalTitle = document.getElementById('modal-cert-title');
    const certModalIssuer = document.getElementById('modal-cert-issuer');
    const certModalDate = document.getElementById('modal-cert-date');
    const certModalImg = document.getElementById('modal-cert-img');
    const certModalElement = document.getElementById('certModal');

    if (certModalElement && window.bootstrap) {
        const bsModal = new bootstrap.Modal(certModalElement);

        modalCertButtons.forEach(btn => {
            btn.addEventListener('click', function () {
                const title = this.getAttribute('data-title');
                const issuer = this.getAttribute('data-issuer');
                const date = this.getAttribute('data-date');
                const img = this.getAttribute('data-img');

                if (certModalTitle) certModalTitle.textContent = title;
                if (certModalIssuer) certModalIssuer.textContent = `Issuer: ${issuer}`;
                if (certModalDate) certModalDate.textContent = `Issued Year: ${date}`;
                if (certModalImg) certModalImg.src = img;

                bsModal.show();
            });
        });
    }


    /* ----------------------------------------------------------------------
       11. SIGN IN MODAL ASYNC / AWAIT & PROMISE AUTHENTICATION DEMO
       - Demonstrates real-world Promise resolution for User Login Authentication.
       ---------------------------------------------------------------------- */
    const togglePasswordBtn = document.getElementById('toggle-password-btn');
    const passwordInput = document.getElementById('signin-password');
    const togglePasswordIcon = document.getElementById('toggle-password-icon');

    // Toggle Password Visibility
    if (togglePasswordBtn && passwordInput && togglePasswordIcon) {
        togglePasswordBtn.addEventListener('click', () => {
            const isPassword = passwordInput.getAttribute('type') === 'password';
            passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
            togglePasswordIcon.className = isPassword ? 'fas fa-eye-slash' : 'fas fa-eye';
        });
    }

    // Check LOCALSTORAGE for saved email session on startup
    const savedEmail = localStorage.getItem('portfolio_user_email');
    const signinEmailInput = document.getElementById('signin-email');
    if (savedEmail && signinEmailInput) {
        signinEmailInput.value = savedEmail;
    }

    // Helper Function: Simulates asynchronous server authentication returning a PROMISE
    function simulateAdminAuthentication(email, password) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate backend validation logic
                if (email && password.length >= 6) {
                    resolve({
                        authenticated: true,
                        user: email.split('@')[0],
                        token: "jwt_token_demo_987654321"
                    });
                } else {
                    reject(new Error("Invalid credentials provided."));
                }
            }, 1500); // 1.5 second network latency simulation
        });
    }

    const signinForm = document.getElementById('signin-form');
    const signinStatus = document.getElementById('signin-status');

    if (signinForm) {
        // ASYNC Submit Handler
        signinForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const emailField = document.getElementById('signin-email');
            const passwordField = document.getElementById('signin-password');
            const submitBtn = document.getElementById('signin-submit-btn');

            let isValid = true;

            // Email check
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailField.value.trim())) {
                emailField.classList.add('is-invalid');
                isValid = false;
            } else {
                emailField.classList.remove('is-invalid');
            }

            // Password check
            if (passwordField.value.trim().length < 6) {
                passwordField.classList.add('is-invalid');
                isValid = false;
            } else {
                passwordField.classList.remove('is-invalid');
            }

            if (isValid) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Authenticating...';

                try {
                    // AWAIT asynchronous promise resolution
                    const authResult = await simulateAdminAuthentication(emailField.value.trim(), passwordField.value.trim());

                    // Save session data into LOCALSTORAGE if Remember Me is checked
                    const rememberMe = document.getElementById('remember-me');
                    if (rememberMe && rememberMe.checked) {
                        localStorage.setItem('portfolio_user_email', emailField.value.trim());
                        localStorage.setItem('portfolio_auth_token', authResult.token);
                    } else {
                        localStorage.removeItem('portfolio_user_email');
                        localStorage.removeItem('portfolio_auth_token');
                    }

                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fas fa-check-circle me-2"></i>Signed In!';

                    if (signinStatus) {
                        signinStatus.classList.remove('d-none', 'text-danger');
                        signinStatus.classList.add('text-success');
                        signinStatus.innerHTML = `<div class="alert alert-success bg-transparent border-success text-success text-center">Welcome back, <strong>${authResult.user}</strong>! Authenticated via Promise.</div>`;
                    }

                    // Automatically close modal after 1.8s upon success
                    setTimeout(() => {
                        const signInModalEl = document.getElementById('signInModal');
                        if (signInModalEl && window.bootstrap) {
                            const modalInstance = bootstrap.Modal.getInstance(signInModalEl);
                            if (modalInstance) modalInstance.hide();
                        }
                    }, 1800);

                } catch (err) {
                    // Handle Rejected Promise
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fas fa-sign-in-alt me-2"></i>Sign In Asynchronously';
                    if (signinStatus) {
                        signinStatus.classList.remove('d-none', 'text-success');
                        signinStatus.classList.add('text-danger');
                        signinStatus.innerHTML = `<div class="alert alert-danger bg-transparent border-danger text-danger text-center">${err.message}</div>`;
                    }
                }
            }
        });
    }

});