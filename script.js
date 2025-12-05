
        // 1. INIT EMAILJS (Variables alignées avec le template)
        emailjs.init("jPmDlnjujkbpDazIf");
        const header = document.getElementById('header');
        const themeToggle = document.getElementById('themeToggle');
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navMenu = document.getElementById('navMenu');
        const toast = document.getElementById('toast');
        const contactForm = document.getElementById('contactForm');

        // 2. SPOTLIGHT
        const cards = document.querySelectorAll('.card, .bento-item');
        cards.forEach(card => {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
            });
        });

        // 3. SCROLL LOGIC
        window.addEventListener('scroll', () => { 
            header.classList.toggle('scrolled', window.scrollY > 50); 
            updateActiveLink();
            
            // Progress Bar
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            document.getElementById("progressBar").style.width = (winScroll / height) * 100 + "%";
        });

        // 4. TYPEWRITER (TERMINAL)
        const terminalText = [
            '<span class="keyword">const</span> <span class="property">dev</span> = {',
            '    <span class="property">name</span>: <span class="string">"Aristide Nna"</span>,',
            '    <span class="property">skill</span>: <span class="string">"Fullstack"</span>,',
            '    <span class="property">passion</span>: <span class="string">"100%"</span>',
            '};',
            '<span class="keyword">console</span>.log(<span class="string">"Hello World!"</span>);'
        ];
        const terminalContainer = document.getElementById('terminalContent');
        let lineIndex = 0;

        function typeWriter() {
            if (lineIndex < terminalText.length) {
                const p = document.createElement('p');
                p.innerHTML = terminalText[lineIndex];
                p.style.opacity = 0;
                p.style.transform = 'translateX(-10px)';
                p.style.transition = 'all 0.3s ease';
                terminalContainer.appendChild(p);
                setTimeout(() => { p.style.opacity = 1; p.style.transform = 'translateX(0)'; }, 100);
                lineIndex++;
                setTimeout(typeWriter, 800);
            } else {
                const cursor = document.createElement('span');
                cursor.className = 'cursor';
                terminalContainer.lastChild.appendChild(cursor);
            }
        }

        // 5. PROJECT FILTER
        const filterBtns = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.getAttribute('data-filter');
                projectCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    if (filter === 'all' || category === filter) {
                        card.style.display = 'block';
                        setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 100);
                    } else {
                        card.style.opacity = '0'; card.style.transform = 'scale(0.9)';
                        setTimeout(() => { card.style.display = 'none'; }, 300);
                    }
                });
            });
        });

        // 6. OBSERVER (ANIMATIONS & COUNTERS)
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Skills Animation (Bars & Counters)
                    if (entry.target.classList.contains('card')) {
                        const bars = entry.target.querySelectorAll('.progress-fill');
                        const percents = entry.target.querySelectorAll('.skill-percent');
                        
                        // Animate Bars
                        bars.forEach(bar => setTimeout(() => bar.style.width = bar.getAttribute('data-width'), 200));
                        
                        // Animate Numbers
                        percents.forEach(percent => {
                            const target = parseInt(percent.getAttribute('data-target'));
                            let count = 0;
                            const updateCount = () => {
                                const increment = target / 30; // Vitesse
                                if(count < target) {
                                    count += increment;
                                    percent.innerText = Math.ceil(count) + '%';
                                    requestAnimationFrame(updateCount);
                                } else {
                                    percent.innerText = target + '%';
                                }
                            };
                            updateCount();
                        });
                    }
                    
                    // Terminal Trigger
                    if (entry.target.classList.contains('terminal-window')) {
                        typeWriter();
                        observer.unobserve(entry.target);
                    }
                }
            });
        }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

        document.querySelectorAll('.fade-up, .terminal-window').forEach(el => observer.observe(el));

        // 7. UTILS
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.replace(navMenu.classList.contains('active') ? 'fa-bars' : 'fa-times', navMenu.classList.contains('active') ? 'fa-times' : 'fa-bars');
        });
        document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => { navMenu.classList.remove('active'); mobileMenuBtn.querySelector('i').classList.replace('fa-times', 'fa-bars'); }));

        if (localStorage.getItem('theme') === 'dark') { document.body.classList.add('dark-mode'); themeToggle.querySelector('i').classList.replace('fa-moon', 'fa-sun'); }
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            themeToggle.querySelector('i').classList.replace(isDark ? 'fa-moon' : 'fa-sun', isDark ? 'fa-sun' : 'fa-moon');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            showToast(`Mode ${isDark ? 'sombre' : 'clair'} activé`, 'success');
        });

        function updateActiveLink() {
            const sections = document.querySelectorAll('section');
            let current = '';
            sections.forEach(section => { if (scrollY >= section.offsetTop - 150) current = section.getAttribute('id'); });
            document.querySelectorAll('.nav-link').forEach(link => link.classList.toggle('active', link.getAttribute('href').includes(current)));
        }

        function showToast(message, type) {
            const msgEl = document.getElementById('toastMessage');
            msgEl.textContent = message;
            const icon = toast.querySelector('i');
            icon.className = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';
            icon.style.color = type === 'success' ? 'var(--secondary)' : '#ef4444';
            toast.style.borderLeftColor = type === 'success' ? 'var(--secondary)' : '#ef4444';
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 3000);
        }

        // 8. FORM SUBMISSION (UPDATED FOR NEW TEMPLATE)
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = document.getElementById('submitBtn');
            const originalContent = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi...';
            
            // Remplacez 'service_57ltkrh' et 'template_kud7mnx' par vos IDs réels si différents
            emailjs.sendForm('service_57ltkrh', 'template_kud7mnx', contactForm).then(() => {
                btn.innerHTML = '<i class="fas fa-check"></i> Envoyé';
                showToast('Message envoyé avec succès !', 'success');
                contactForm.reset();
                setTimeout(() => { btn.disabled = false; btn.innerHTML = originalContent; }, 3000);
            }, (err) => {
                btn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Erreur';
                showToast('Erreur d\'envoi.', 'error');
                setTimeout(() => { btn.disabled = false; btn.innerHTML = originalContent; }, 3000);
            });
        });

        document.getElementById('downloadCV').addEventListener('click', (e) => {
            e.preventDefault();
            showToast('Téléchargement lancé...', 'success');
            setTimeout(() => {
                const a = document.createElement('a');
                a.href = `data:text/plain;charset=utf-8,${encodeURIComponent("CV Aristide Nna - Fullstack\nExpérience: 2 ans")}`;
                a.download = "CV_Aristide_NNA_Developpeur_Fullstack.pdf";
                a.style.display = 'none';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
            }, 1000);
        });

        // 9. DYNAMIC TITLE
        let docTitle = document.title;
        window.addEventListener("blur", () => { document.title = "Revenez, j'ai des cookies ! 🍪"; });
        window.addEventListener("focus", () => { document.title = docTitle; });
 