// Typewriter Effect
class TypeWriter {
    constructor(element, words, wait = 3000) {
        this.element = element;
        this.words = words;
        this.txt = '';
        this.wordIndex = 0;
        this.wait = parseInt(wait, 10);
        this.type();
        this.isDeleting = false;
    }

    type() {
        const current = this.wordIndex % this.words.length;
        const fullTxt = this.words[current];

        if (this.isDeleting) {
            this.txt = fullTxt.substring(0, this.txt.length - 1);
        } else {
            this.txt = fullTxt.substring(0, this.txt.length + 1);
        }

        this.element.innerHTML = `<span class="txt">${this.txt}</span>`;

        let typeSpeed = 100;

        if (this.isDeleting) {
            typeSpeed /= 2;
        }

        if (!this.isDeleting && this.txt === fullTxt) {
            typeSpeed = this.wait;
            this.isDeleting = true;
        } else if (this.isDeleting && this.txt === '') {
            this.isDeleting = false;
            this.wordIndex++;
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// Matrix Rain Effect
class MatrixRain {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%+-/~{[|`]}";
        this.matrixArray = this.matrix.split("");
        
        this.init();
    }

    init() {
        const matrixBg = document.getElementById('matrix-bg');
        matrixBg.appendChild(this.canvas);
        
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.canvas.style.position = 'absolute';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.zIndex = '-1';
        this.canvas.style.opacity = '0.1';

        this.fontSize = 16;
        this.columns = this.canvas.width / this.fontSize;
        this.drops = [];

        for (let x = 0; x < this.columns; x++) {
            this.drops[x] = 1;
        }

        this.draw();
        
        window.addEventListener('resize', () => this.resize());
    }

    draw() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.fillStyle = '#00ff41';
        this.ctx.font = this.fontSize + 'px monospace';

        for (let i = 0; i < this.drops.length; i++) {
            const text = this.matrixArray[Math.floor(Math.random() * this.matrixArray.length)];
            this.ctx.fillText(text, i * this.fontSize, this.drops[i] * this.fontSize);

            if (this.drops[i] * this.fontSize > this.canvas.height && Math.random() > 0.975) {
                this.drops[i] = 0;
            }
            this.drops[i]++;
        }
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.columns = this.canvas.width / this.fontSize;
        this.drops = [];

        for (let x = 0; x < this.columns; x++) {
            this.drops[x] = 1;
        }
    }

    start() {
        setInterval(() => this.draw(), 35);
    }
}

// Smooth Scrolling
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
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

// Mobile Navigation
function initMobileNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));
}

// Skill Bar Animation
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const width = skillBar.getAttribute('data-width');
                skillBar.style.width = width;
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => observer.observe(bar));
}

// Scroll Animations
function initScrollAnimations() {
    const elementsToAnimate = document.querySelectorAll('.fade-in');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
}

// Add fade-in class to sections
function addFadeInClasses() {
    const sections = document.querySelectorAll('section > .container');
    sections.forEach(section => {
        section.classList.add('fade-in');
    });
}

// Glitch Effect for Hero Title
function initGlitchEffect() {
    const glitchElements = document.querySelectorAll('.glitch');
    
    glitchElements.forEach(element => {
        setInterval(() => {
            if (Math.random() > 0.9) {
                element.style.textShadow = `
                    2px 0 #ff0080,
                    -2px 0 #00ff41,
                    0 2px #0ff,
                    0 -2px #ff0080
                `;
                
                setTimeout(() => {
                    element.style.textShadow = 'none';
                }, 100);
            }
        }, 2000);
    });
}

// Terminal Command Animation
function animateTerminalCommand() {
    const commands = [
        'whoami',
        'ls -la /projects',
        'cat skills.txt',
        'python hack.py --ethical',
        'nmap -sS target.com',
        'git commit -m "Making world safer"'
    ];

    const typewriterElement = document.getElementById('typewriter');
    
    if (typewriterElement) {
        new TypeWriter(typewriterElement, commands, 2000);
    }
}

// Contact Form Handler
function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalText = submitBtn.textContent;
            
            // Simulate form submission
            submitBtn.textContent = 'Отправляется...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.textContent = 'Отправлено!';
                submitBtn.style.background = '#28ca42';
                
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                    contactForm.reset();
                }, 2000);
            }, 1500);
        });
    }
}

// Button Click Effects and Navigation
function initButtonEffects() {
    // Hero buttons - more specific targeting
    const heroButtons = document.querySelectorAll('.hero-buttons .btn-primary, .hero-buttons .btn-secondary');
    
    heroButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            console.log('Button clicked:', this.textContent); // Debug log
            
            // Ripple effect
            const ripple = document.createElement('span');
            const diameter = Math.max(this.clientWidth, this.clientHeight);
            const radius = diameter / 2;
            
            ripple.style.width = ripple.style.height = diameter + 'px';
            ripple.style.left = (e.clientX - this.offsetLeft - radius) + 'px';
            ripple.style.top = (e.clientY - this.offsetTop - radius) + 'px';
            ripple.classList.add('ripple');
            
            // Add ripple styles
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.3)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.pointerEvents = 'none';
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
            
            // Handle button actions
            const buttonText = this.textContent.toLowerCase().trim();
            console.log('Button text:', buttonText); // Debug log
            
            if (buttonText.includes('проект') || buttonText.includes('project')) {
                console.log('Navigating to projects'); // Debug log
                showNotification('🚀 Переходим к проектам!', 'success');
                setTimeout(() => {
                    document.querySelector('#projects').scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }, 300);
            } else if (buttonText.includes('связаться') || buttonText.includes('contact')) {
                console.log('Navigating to contact'); // Debug log
                showNotification('📞 Переходим к контактам!', 'success');
                setTimeout(() => {
                    document.querySelector('#contact').scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }, 300);
            }
        });
    });
    
    // All other buttons
    const allOtherButtons = document.querySelectorAll('.btn-primary:not(.hero-buttons .btn-primary), .btn-secondary:not(.hero-buttons .btn-secondary), .btn-submit');
    
    allOtherButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Ripple effect
            const ripple = document.createElement('span');
            const diameter = Math.max(this.clientWidth, this.clientHeight);
            const radius = diameter / 2;
            
            ripple.style.width = ripple.style.height = diameter + 'px';
            ripple.style.left = (e.clientX - this.offsetLeft - radius) + 'px';
            ripple.style.top = (e.clientY - this.offsetTop - radius) + 'px';
            ripple.classList.add('ripple');
            
            // Add ripple styles
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.3)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.pointerEvents = 'none';
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Handle project links
    const projectLinks = document.querySelectorAll('.project-link');
    projectLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const linkText = this.textContent.toLowerCase();
            
            if (linkText.includes('github')) {
                // Show GitHub message
                showNotification('🚀 GitHub репозиторий откроется в новой вкладке!', 'success');
                setTimeout(() => {
                    // In real scenario, this would open actual GitHub link
                    window.open('#', '_blank');
                }, 1000);
            } else if (linkText.includes('demo')) {
                // Show Demo message
                showNotification('✨ Демо версия загружается...', 'info');
                setTimeout(() => {
                    showNotification('🎯 Демо готово к просмотру!', 'success');
                }, 2000);
            }
        });
    });
}

// Project Card Hover Effects
function initProjectCardEffects() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) rotateX(5deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateX(0deg)';
        });
    });
}

// Navbar Scroll Effect
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
            navbar.style.backdropFilter = 'blur(20px)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        }
    });
}

// Cursor Trail Effect
function initCursorTrail() {
    const trail = [];
    const trailLength = 20;
    
    document.addEventListener('mousemove', (e) => {
        trail.push({
            x: e.clientX,
            y: e.clientY,
            time: Date.now()
        });
        
        // Remove old trail points
        while (trail.length > trailLength) {
            trail.shift();
        }
        
        // Update existing trail elements
        trail.forEach((point, index) => {
            let trailElement = document.getElementById(`trail-${index}`);
            
            if (!trailElement) {
                trailElement = document.createElement('div');
                trailElement.id = `trail-${index}`;
                trailElement.className = 'cursor-trail';
                trailElement.style.cssText = `
                    position: fixed;
                    width: 4px;
                    height: 4px;
                    background: #00ff41;
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 9999;
                    opacity: ${1 - (index / trailLength)};
                `;
                document.body.appendChild(trailElement);
            }
            
            trailElement.style.left = point.x - 2 + 'px';
            trailElement.style.top = point.y - 2 + 'px';
            trailElement.style.opacity = (1 - (index / trailLength)) * 0.5;
        });
    });
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    // Handle multiline text properly
    if (message.includes('\n')) {
        notification.innerHTML = message.replace(/\n/g, '<br>');
    } else {
        notification.textContent = message;
    }
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? 'var(--primary-color)' : type === 'error' ? 'var(--error-color)' : 'var(--secondary-color)'};
        color: var(--bg-color);
        border-radius: 12px;
        font-family: 'Fira Code', monospace;
        font-weight: 500;
        font-size: 0.9rem;
        line-height: 1.4;
        box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
        border: 1px solid ${type === 'success' ? 'rgba(0, 255, 65, 0.3)' : type === 'error' ? 'rgba(255, 0, 128, 0.3)' : 'rgba(0, 255, 255, 0.3)'};
        backdrop-filter: blur(10px);
        z-index: 10000;
        transform: translateX(100%);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        max-width: 350px;
        min-width: 280px;
        word-wrap: break-word;
        white-space: pre-line;
        cursor: pointer;
    `;
    
    document.body.appendChild(notification);
    
    // Click to dismiss
    notification.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    });
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 6 seconds (longer for detailed messages)
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }
    }, 6000);
}

// Social Links Handler
function initSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const linkText = this.textContent.toLowerCase();
            
            if (linkText.includes('github')) {
                showNotification('🔗 Переход на GitHub профиль...', 'info');
                setTimeout(() => {
                    window.open('https://github.com', '_blank');
                }, 1000);
            } else if (linkText.includes('linkedin')) {
                showNotification('💼 Открываю LinkedIn профиль...', 'info');
                setTimeout(() => {
                    window.open('https://linkedin.com', '_blank');
                }, 1000);
            } else if (linkText.includes('twitter')) {
                showNotification('🐦 Переход в Twitter...', 'info');
                setTimeout(() => {
                    window.open('https://twitter.com', '_blank');
                }, 1000);
            }
        });
    });
}

// Contact Methods Handler
function initContactMethods() {
    const contactMethods = document.querySelectorAll('.contact-method');
    
    contactMethods.forEach(method => {
        method.addEventListener('click', function() {
            const text = this.textContent.toLowerCase();
            
            if (text.includes('@')) {
                // Email
                const email = this.textContent.match(/[\w.-]+@[\w.-]+\.[\w.-]+/)[0];
                navigator.clipboard.writeText(email).then(() => {
                    showNotification('📧 Email скопирован в буфер обмена!', 'success');
                }).catch(() => {
                    showNotification('📧 Email: ' + email, 'info');
                });
            } else if (text.includes('+') || text.includes('xxx')) {
                // Phone
                const phone = '+7 (999) 123-45-67'; // Example phone
                navigator.clipboard.writeText(phone).then(() => {
                    showNotification('📱 Телефон скопирован в буфер обмена!', 'success');
                }).catch(() => {
                    showNotification('📱 Телефон: ' + phone, 'info');
                });
            } else if (text.includes('россия')) {
                // Location
                showNotification('📍 Локация: Россия, Москва', 'info');
            }
        });
    });
}

// Logo Click Handler
function initLogoClick() {
    const logo = document.querySelector('.nav-logo');
    
    logo.addEventListener('click', function() {
        // Smooth scroll to top
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        showNotification('🏠 Добро пожаловать домой!', 'success');
    });
}

// Enhanced Terminal Click
function initTerminalInteraction() {
    const terminal = document.querySelector('.terminal-window');
    
    terminal.addEventListener('click', function() {
        const messages = [
            '💻 Терминал активирован!',
            '🔐 Система безопасна!',
            '🚀 Инициализация завершена!',
            '🎯 Готов к работе!',
            '⚡ Все системы в норме!'
        ];
        
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        showNotification(randomMessage, 'success');
    });
}

// Tech Tags Click Handler
function initTechTagsInteraction() {
    const techTags = document.querySelectorAll('.tech-tag');
    console.log('Found tech tags:', techTags.length); // Debug log
    
    const techDescriptions = {
        'python': {
            name: 'Python',
            description: 'Высокоуровневый язык программирования с простым синтаксисом и мощными возможностями',
            emoji: '🐍',
            capabilities: 'Веб-разработка, машинное обучение, автоматизация, анализ данных, скриптинг, API',
            useCase: 'Идеальный для быстрой разработки, прототипирования и сложных вычислений'
        },
        'tkinter': {
            name: 'Tkinter',
            description: 'Стандартная библиотека Python для создания графических пользовательских интерфейсов',
            emoji: '🖼️',
            capabilities: 'GUI приложения, виджеты, диалоги, меню, события, canvas для графики',
            useCase: 'Создание десктопных приложений с графическим интерфейсом на Python'
        },
        'requests': {
            name: 'Requests',
            description: 'Элегантная и простая HTTP библиотека для Python с человеко-понятным API',
            emoji: '🌐',
            capabilities: 'HTTP запросы, REST API, аутентификация, сессии, загрузка файлов, JSON',
            useCase: 'Взаимодействие с веб-сервисами, API интеграция, веб-скрапинг'
        },
        'scapy': {
            name: 'Scapy',
            description: 'Мощная Python библиотека для манипуляции сетевыми пакетами и анализа трафика',
            emoji: '📡',
            capabilities: 'Захват пакетов, создание пакетов, сканирование сети, анализ протоколов',
            useCase: 'Сетевая безопасность, пентестинг, анализ трафика, исследование протоколов'
        },
        'machine learning': {
            name: 'Machine Learning',
            description: 'Область искусственного интеллекта для создания систем, обучающихся на данных',
            emoji: '🧠',
            capabilities: 'Классификация, регрессия, кластеризация, нейронные сети, обработка естественного языка',
            useCase: 'Предсказательная аналитика, распознавание образов, автоматизация решений'
        },
        'node.js': {
            name: 'Node.js',
            description: 'JavaScript runtime среда для серверной разработки с высокой производительностью',
            emoji: '⚡',
            capabilities: 'Серверные приложения, API, микросервисы, real-time приложения, NPM экосистема',
            useCase: 'Создание быстрых и масштабируемых сетевых приложений'
        },
        'socket.io': {
            name: 'Socket.io',
            description: 'Библиотека для real-time двусторонней коммуникации между клиентом и сервером',
            emoji: '🔌',
            capabilities: 'WebSocket соединения, real-time чаты, уведомления, комнаты, автоматическое переподключение',
            useCase: 'Чаты, онлайн игры, коллаборативные приложения, live обновления'
        },
        'cryptography': {
            name: 'Cryptography',
            description: 'Наука о методах обеспечения конфиденциальности, целостности и аутентификации данных',
            emoji: '🔐',
            capabilities: 'Шифрование, цифровые подписи, хеширование, сертификаты, защищенные протоколы',
            useCase: 'Защита данных, безопасные коммуникации, аутентификация, цифровая безопасность'
        }
    };
    
    techTags.forEach((tag, index) => {
        console.log(`Setting up tech tag ${index}:`, tag.textContent); // Debug log
        
        tag.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation(); // Prevent event bubbling to project card
            
            const tagText = this.textContent.toLowerCase().trim();
            console.log('Tech tag clicked:', tagText); // Debug log
            
            // Ripple effect
            const ripple = document.createElement('div');
            ripple.className = 'tech-ripple';
            ripple.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                width: 8px;
                height: 8px;
                background: var(--primary-color);
                border-radius: 50%;
                transform: translate(-50%, -50%) scale(0);
                animation: tech-ripple 0.5s ease-out;
                pointer-events: none;
                z-index: 1000;
            `;
            
            this.style.position = 'relative';
            this.appendChild(ripple);
            
            setTimeout(() => {
                if (ripple.parentNode) {
                    ripple.remove();
                }
            }, 500);
            
            // Find matching technology
            let techInfo = null;
            
            // Direct match first
            if (techDescriptions[tagText]) {
                techInfo = techDescriptions[tagText];
            } else {
                // Partial match
                for (const [key, value] of Object.entries(techDescriptions)) {
                    if (tagText.includes(key.toLowerCase()) || key.toLowerCase().includes(tagText)) {
                        techInfo = value;
                        break;
                    }
                }
            }
            
            if (techInfo) {
                // Show detailed notification
                showNotification(
                    `${techInfo.emoji} ${techInfo.name}\n${techInfo.description}\n\n🚀 Возможности: ${techInfo.capabilities}\n\n💡 Применение: ${techInfo.useCase}`,
                    'info'
                );
                console.log('Showed notification for tech:', techInfo.name); // Debug log
            } else {
                // Fallback notification
                showNotification(
                    `⚙️ ${this.textContent}\nСовременная технология для разработки и инноваций\n\n🔧 Мощный инструмент в арсенале разработчика`,
                    'info'
                );
                console.log('Showed fallback notification for tech:', this.textContent); // Debug log
            }
            
            // Add temporary highlight effect
            this.style.transition = 'all 0.3s ease';
            this.style.boxShadow = '0 0 20px var(--primary-color)';
            this.style.borderColor = 'var(--primary-color)';
            this.style.backgroundColor = 'var(--primary-color)';
            this.style.color = 'var(--bg-color)';
            this.style.transform = 'scale(1.1)';
            
            setTimeout(() => {
                this.style.boxShadow = '';
                this.style.borderColor = '';
                this.style.backgroundColor = '';
                this.style.color = '';
                this.style.transform = 'scale(1)';
            }, 1200);
        });
        
        // Enhanced hover effects for tech tags
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.boxShadow = '0 5px 15px rgba(0, 255, 65, 0.3)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '';
        });
        
        // Visual feedback on mouse down
        tag.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        tag.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1.05)';
        });
    });
}

// Tool Items Click Handler
function initToolsInteraction() {
    const toolItems = document.querySelectorAll('.tool-item');
    console.log('Found tool items:', toolItems.length); // Debug log
    
    const toolDescriptions = {
        'kali linux': {
            name: 'Kali Linux',
            description: 'Дистрибутив Linux для пентестинга и этичного хакинга с предустановленными инструментами безопасности',
            emoji: '🐉',
            capabilities: 'Nmap, Metasploit, Burp Suite, Wireshark, John the Ripper, Hashcat, Aircrack-ng, SQLmap'
        },
        'metasploit': {
            name: 'Metasploit',
            description: 'Мощный фреймворк для разработки, тестирования и выполнения эксплойтов против удаленных целей',
            emoji: '💥',
            capabilities: 'Сканирование уязвимостей, создание пейлоадов, пост-эксплуатация, социальная инженерия'
        },
        'burp suite': {
            name: 'Burp Suite',
            description: 'Интегрированная платформа для тестирования безопасности веб-приложений',
            emoji: '🕷️',
            capabilities: 'Перехват HTTP трафика, сканирование уязвимостей, повторная отправка запросов, анализ'
        },
        'nmap': {
            name: 'Nmap',
            description: 'Сканер портов и инструмент исследования сети для аудита безопасности',
            emoji: '🗺️',
            capabilities: 'Сканирование портов, обнаружение ОС, определение версий сервисов, NSE скрипты'
        },
        'wireshark': {
            name: 'Wireshark',
            description: 'Анализатор сетевого трафика для глубокого анализа протоколов и пакетов',
            emoji: '🦈',
            capabilities: 'Захват трафика, анализ протоколов, фильтрация пакетов, экспорт данных'
        },
        'docker': {
            name: 'Docker',
            description: 'Платформа контейнеризации для упаковки и развертывания приложений',
            emoji: '🐳',
            capabilities: 'Контейнеры, образы, оркестрация, микросервисы, CI/CD, изоляция приложений'
        },
        'git': {
            name: 'Git',
            description: 'Распределенная система контроля версий для отслеживания изменений в коде',
            emoji: '📚',
            capabilities: 'Версионирование, ветвление, слияние, откат изменений, коллаборация'
        },
        'vs code': {
            name: 'VS Code',
            description: 'Современный редактор кода от Microsoft с богатой экосистемой расширений',
            emoji: '💻',
            capabilities: 'Подсветка синтаксиса, отладка, Git интеграция, расширения, терминал'
        }
    };
    
    toolItems.forEach((tool, index) => {
        console.log(`Setting up tool ${index}:`, tool.textContent); // Debug log
        
        tool.addEventListener('click', function(e) {
            e.preventDefault();
            const toolText = this.textContent.toLowerCase().trim();
            console.log('Tool clicked:', toolText); // Debug log
            
            // Ripple effect
            const ripple = document.createElement('div');
            ripple.className = 'tool-ripple';
            ripple.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                width: 10px;
                height: 10px;
                background: var(--primary-color);
                border-radius: 50%;
                transform: translate(-50%, -50%) scale(0);
                animation: tool-ripple 0.6s ease-out;
                pointer-events: none;
                z-index: 1000;
            `;
            
            // Ensure element has relative positioning for ripple
            this.style.position = 'relative';
            this.appendChild(ripple);
            
            setTimeout(() => {
                if (ripple.parentNode) {
                    ripple.remove();
                }
            }, 600);
            
            // Find matching tool with improved matching
            let toolInfo = null;
            
            // Direct match first
            if (toolDescriptions[toolText]) {
                toolInfo = toolDescriptions[toolText];
            } else {
                // Partial match
                for (const [key, value] of Object.entries(toolDescriptions)) {
                    if (toolText.includes(key.toLowerCase()) || key.toLowerCase().includes(toolText)) {
                        toolInfo = value;
                        break;
                    }
                }
            }
            
            if (toolInfo) {
                // Show detailed notification with capabilities
                showNotification(
                    `${toolInfo.emoji} ${toolInfo.name}:\n${toolInfo.description}\n\n🔧 Возможности: ${toolInfo.capabilities}`, 
                    'info'
                );
                console.log('Showed notification for:', toolInfo.name); // Debug log
            } else {
                // Fallback notification
                showNotification(
                    `🛠️ ${this.textContent}:\nМощный инструмент для разработки и кибербезопасности`, 
                    'info'
                );
                console.log('Showed fallback notification for:', this.textContent); // Debug log
            }
            
            // Add temporary glow effect
            this.style.transition = 'all 0.3s ease';
            this.style.boxShadow = '0 0 25px var(--primary-color), inset 0 0 25px rgba(0, 255, 65, 0.1)';
            this.style.borderColor = 'var(--primary-color)';
            this.style.backgroundColor = 'rgba(0, 255, 65, 0.05)';
            
            setTimeout(() => {
                this.style.boxShadow = '';
                this.style.borderColor = '';
                this.style.backgroundColor = '';
            }, 1500);
        });
        
        // Enhanced hover effects
        tool.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.05)';
            this.style.boxShadow = '0 15px 40px rgba(0, 255, 65, 0.3)';
        });
        
        tool.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '';
        });
        
        // Add visual feedback on mouse down
        tool.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(-4px) scale(0.98)';
        });
        
        tool.addEventListener('mouseup', function() {
            this.style.transform = 'translateY(-8px) scale(1.05)';
        });
    });
}

// Backup Button Handlers
function initBackupButtonHandlers() {
    // Direct event delegation for all buttons
    document.addEventListener('click', function(e) {
        // Check if clicked element is a button
        if (e.target.matches('button') || e.target.matches('.btn-primary') || e.target.matches('.btn-secondary')) {
            console.log('Backup handler triggered for:', e.target.textContent);
            
            const buttonText = e.target.textContent.toLowerCase().trim();
            
            if (buttonText.includes('проект') || buttonText.includes('project')) {
                showNotification('🚀 Переходим к проектам!', 'success');
                setTimeout(() => {
                    document.querySelector('#projects').scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }, 300);
            } else if (buttonText.includes('связаться') || buttonText.includes('contact')) {
                showNotification('📞 Переходим к контактам!', 'success');
                setTimeout(() => {
                    document.querySelector('#contact').scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }, 300);
            }
        }
    });
}

// Add ripple animation keyframes
function addRippleAnimation() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .notification {
            cursor: pointer;
        }
        
        .notification:hover {
            transform: translateX(-5px) !important;
        }
        
        /* Ensure buttons are clickable */
        .btn-primary, .btn-secondary {
            cursor: pointer !important;
            user-select: none;
        }
        
        .btn-primary:hover, .btn-secondary:hover {
            opacity: 0.9;
        }
        
        /* Tool ripple animation */
        @keyframes tool-ripple {
            to {
                transform: translate(-50%, -50%) scale(8);
                opacity: 0;
            }
        }
        
        /* Tech tag ripple animation */
        @keyframes tech-ripple {
            to {
                transform: translate(-50%, -50%) scale(6);
                opacity: 0;
            }
        }
        
        /* Enhanced tool items */
        .tool-item {
            cursor: pointer !important;
            user-select: none;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
        }
        
        .tool-item:hover {
            transform: translateY(-8px) scale(1.05) !important;
            box-shadow: 0 15px 40px rgba(0, 255, 65, 0.2) !important;
        }
        
        .tool-item:active {
            transform: translateY(-4px) scale(0.98) !important;
        }
        
        /* Enhanced tech tags */
        .tech-tag {
            cursor: pointer !important;
            user-select: none;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
            position: relative;
            overflow: hidden;
        }
        
        .tech-tag:hover {
            transform: scale(1.05) !important;
            box-shadow: 0 5px 15px rgba(0, 255, 65, 0.3) !important;
        }
        
        .tech-tag:active {
            transform: scale(0.95) !important;
        }
    `;
    document.head.appendChild(style);
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Matrix Rain Effect
    const matrixRain = new MatrixRain();
    matrixRain.start();
    
    // Initialize all features
    initSmoothScrolling();
    initMobileNavigation();
    animateSkillBars();
    addFadeInClasses();
    initScrollAnimations();
    initGlitchEffect();
    animateTerminalCommand();
    initContactForm();
    initButtonEffects();
    initProjectCardEffects();
    initNavbarScroll();
    initCursorTrail();
    addRippleAnimation();
    
    // Initialize new interactive features
    initSocialLinks();
    initContactMethods();
    initLogoClick();
    initTerminalInteraction();
    initToolsInteraction();
    initTechTagsInteraction();
    
    // Additional button handler as backup
    initBackupButtonHandlers();
    
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease';
        document.body.style.opacity = '1';
    }, 100);
    
    // Console message for visitors
    console.log(`
    %c
    ╔══════════════════════════════════════╗
    ║                                      ║
    ║           WELCOME, HACKER!           ║
    ║                                      ║
    ║    You found the developer console   ║
    ║    This site was built with ❤️       ║
    ║                                      ║
    ║    Contact: developer@hacker.com     ║
    ║                                      ║
    ╚══════════════════════════════════════╝
    `, 'color: #00ff41; font-family: monospace; font-size: 12px;');
});

// Handle page visibility changes
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        document.title = '👨‍💻 Come back, hacker!';
    } else {
        document.title = 'IT Programmer & Hacker';
    }
});

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.code);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Easter egg activated!
        document.body.style.filter = 'hue-rotate(180deg)';
        
        setTimeout(() => {
            document.body.style.filter = '';
            alert('🎉 Easter egg found! You\'re a true hacker!');
        }, 2000);
        
        konamiCode = [];
    }
});
