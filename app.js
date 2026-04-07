document.addEventListener('DOMContentLoaded', () => {

    // 0. Preloader Logic
    const preloader = document.getElementById('preloader');
    const preloaderProgress = document.getElementById('preloader-progress');
    const bodyContent = document.getElementById('body-content');

    // Start progress bar animation
    if (preloaderProgress) {
        setTimeout(() => {
            preloaderProgress.style.width = '100%';
        }, 100);
    }

    // Hide preloader when everything is loaded
    window.addEventListener('load', () => {
        // Ensure minimum display time for the brand animation
        setTimeout(() => {
            if (preloader) {
                preloader.style.opacity = '0';
                setTimeout(() => {
                    preloader.style.display = 'none';
                    if (bodyContent) {
                        bodyContent.classList.remove('overflow-hidden');
                        bodyContent.classList.add('overflow-x-hidden');
                    }
                }, 700); // Match Tailwind duration-700
            }
        }, 1500);
    });

    // 0.5 Custom Cursor Logic
    const cursor = document.getElementById('custom-cursor');
    const cursorDot = document.getElementById('custom-cursor-dot');

    if (cursor && cursorDot) {
        // Show cursor only when mouse moves
        document.addEventListener('mousemove', (e) => {
            cursor.style.opacity = '1';
            cursorDot.style.opacity = '1';

            // Move dot instantly
            cursorDot.style.left = `${e.clientX}px`;
            cursorDot.style.top = `${e.clientY}px`;

            // Move ring with slight delay for smooth effect
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
        });

        // Hide when mouse leaves window
        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
            cursorDot.style.opacity = '0';
        });

        // Add hover effect for interactive elements
        const iteractives = document.querySelectorAll('a, button, input, select, label');
        iteractives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('scale-150', 'bg-brand-accent/20');
                cursorDot.classList.add('scale-0');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('scale-150', 'bg-brand-accent/20');
                cursorDot.classList.remove('scale-0');
            });
        });
    }

    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuLinks = mobileMenu.querySelectorAll('a');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });

    // 2. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-lg', 'bg-brand-dark/95');
            navbar.classList.remove('bg-brand-dark/90');
        } else {
            navbar.classList.remove('shadow-lg', 'bg-brand-dark/95');
            navbar.classList.add('bg-brand-dark/90');
        }
    });

    // 3. Multi-Step Form Logic
    const steps = Array.from(document.querySelectorAll('.form-step'));
    const nextBtns = document.querySelectorAll('.next-btn');
    const prevBtns = document.querySelectorAll('.prev-btn');
    const formProgress = document.getElementById('form-progress');
    const form = document.getElementById('multi-step-form');

    let currentStep = 0;

    // Helper to update progress bar
    const updateProgress = () => {
        const percent = ((currentStep + 1) / steps.length) * 100;
        formProgress.style.width = `${percent}%`;
    };

    // Helper to show a specific step
    const showStep = (stepIndex) => {
        steps.forEach((step, index) => {
            if (index === stepIndex) {
                step.classList.remove('hidden');
                step.classList.add('active-step');
            } else {
                step.classList.remove('active-step');
                step.classList.add('hidden');
            }
        });
        updateProgress();
    };

    // Event listeners for Navigation
    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Validate if radio buttons are required on this step
            const currentStepEl = steps[currentStep];
            const radios = currentStepEl.querySelectorAll('input[type="radio"]');

            if (radios.length > 0) {
                let isChecked = false;
                radios.forEach(r => { if (r.checked) isChecked = true; });
                if (!isChecked) {
                    alert('Por favor, selecciona una opción para continuar.');
                    return;
                }
            }

            // Validate selects
            const selects = currentStepEl.querySelectorAll('select[required]');
            let selectsValid = true;
            selects.forEach(s => {
                if (!s.value) selectsValid = false;
            });
            if (!selectsValid) {
                alert('Por favor, completa todos los campos.');
                return;
            }

            if (currentStep < steps.length - 1) {
                currentStep++;
                showStep(currentStep);
            }
        });
    });

    prevBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (currentStep > 0) {
                currentStep--;
                showStep(currentStep);
            }
        });
    });

    // Form Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        submitBtn.innerHTML = `
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-brand-dark" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Enviando...
        `;
        submitBtn.disabled = true;

        const formData = new FormData(form);

        fetch("https://formsubmit.co/ajax/artesgrafer@gmail.com", {
            method: "POST",
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => response.json())
        .then(data => {
            // Reset state
            form.innerHTML = `
                <div class="text-center py-12 animate-fade-in-up">
                    <div class="w-24 h-24 bg-brand-accent/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(250,204,21,0.2)]">
                        <svg class="w-12 h-12 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                    </div>
                    <h3 class="text-3xl md:text-4xl font-black text-white mb-4">¡Solicitud Enviada!</h3>
                    <p class="text-gray-400 text-lg max-w-sm mx-auto">Nuestro equipo ha recibido tus requerimientos y te contactará a la brevedad.</p>
                </div>
            `;
            formProgress.style.width = '100%';
        })
        .catch(error => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            alert("Hubo un error al enviar el formulario. Por favor, inténtalo de nuevo más tarde o contáctanos por WhatsApp.");
        });

    });
    // 3.5. Show More Catalogs Logic
    const toggleCatalog = (btnId, panelId) => {
        const btn = document.getElementById(btnId);
        const panel = document.getElementById(panelId);
        if(btn && panel) {
            btn.addEventListener('click', () => {
                panel.classList.toggle('hidden');
                const textSpan = btn.querySelector('.btn-text');
                const svg = btn.querySelector('.chevron-icon');
                if(panel.classList.contains('hidden')) {
                    if(textSpan) {
                        textSpan.innerText = textSpan.innerText.includes('digitales') ? 'Ver todas las herramientas digitales' : 'Ver catálogo completo';
                    }
                    if(svg) svg.classList.remove('rotate-180');
                } else {
                    if(textSpan) {
                        textSpan.innerText = textSpan.innerText.includes('digitales') ? 'Ocultar herramientas' : 'Ocultar catálogo';
                    }
                    if(svg) svg.classList.add('rotate-180');
                }
            });
        }
    };
    toggleCatalog('btn-digital-extra', 'digital-extra');
    toggleCatalog('btn-imprenta-extra', 'imprenta-extra');

    // 4. Smooth Reveal on Scroll (Intersection Observer Optional Enhance)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
                entry.target.style.opacity = '1';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('#servicios > div > div > div, #proyectos > div > div').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });

    // 5. WhatsApp Integration on specific Product Cards
    const productsCards = document.querySelectorAll('#imprenta .group.shadow-lg, #servicios .group.shadow-lg');
    productsCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            const titleEl = card.querySelector('h3');
            if(titleEl) {
                const title = titleEl.innerText;
                const encodedMessage = encodeURIComponent(`Hola Artes Grafer, estoy interesado en Cotizar el servicio/producto: ${title}. Quisiera más información.`);
                window.open(`https://wa.me/59169663851?text=${encodedMessage}`, '_blank');
            }
        });
    });
});
