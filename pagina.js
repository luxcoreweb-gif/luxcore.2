// Configurações do Site
const CONFIG = {
    instagramUrl: "https://www.instagram.com/luxcoreweb/?utm_source=ig_web_button_share_sheet",
    tiktokUrl: "perfil em manutenção",
    email: "contato@luxcoreweb.com",
    phone: "(11) 99999-9999"
};

// Estado Global
const STATE = {
    isMobileMenuOpen: false,
    isDarkTheme: true,
    isLoading: true
};

// Elementos DOM
const DOM = {
    body: document.body,
    loader: document.querySelector('.loader'),
    cursor: document.querySelector('.cursor'),
    cursorFollower: document.querySelector('.cursor-follower'),
    themeToggle: document.getElementById('themeToggle'),
    themeText: document.querySelector('.theme-text'),
    mobileToggle: document.getElementById('mobileToggle'),
    mobileMenu: document.getElementById('mobileMenu'),
    mobileClose: document.getElementById('mobileClose'),
    mobileNavLinks: document.querySelectorAll('.mobile-nav-link'),
    navLinks: document.querySelectorAll('.nav-link'),
    socialLinks: {
        instagram: [
            document.getElementById('instagramBtn'),
            document.getElementById('footerInstagram'),
            document.getElementById('mobileInstagram')
        ].filter(Boolean),
        tiktok: [
            document.getElementById('tiktokBtn'),
            document.getElementById('footerTiktok'),
            document.getElementById('mobileTiktok')
        ].filter(Boolean)
    }
};

// Inicialização
function init() {
    // Remover loader após carregamento
    setTimeout(() => {
        STATE.isLoading = false;
        DOM.loader.classList.add('loaded');
        setTimeout(() => {
            DOM.loader.style.display = 'none';
        }, 600);
    }, 1000);

    // Aplicar tema salvo
    applySavedTheme();
    
    // Configurar eventos
    setupEventListeners();
    
    // Configurar links sociais
    setupSocialLinks();
    
    // Configurar cursor personalizado
    setupCustomCursor();
    
    // Configurar observador de elementos
    setupIntersectionObserver();
    
    // Inicializar animações
    initAnimations();
}

// Aplicar tema salvo
function applySavedTheme() {
    const savedTheme = localStorage.getItem('luxcore-theme');
    if (savedTheme === 'light') {
        setLightTheme();
    } else {
        setDarkTheme();
    }
}

// Definir tema escuro
function setDarkTheme() {
    STATE.isDarkTheme = true;
    DOM.body.classList.remove('light-theme');
    DOM.body.classList.add('dark-theme');
    if (DOM.themeText) {
        DOM.themeText.textContent = 'Modo Escuro';
    }
    localStorage.setItem('luxcore-theme', 'dark');
}

// Definir tema claro
function setLightTheme() {
    STATE.isDarkTheme = false;
    DOM.body.classList.remove('dark-theme');
    DOM.body.classList.add('light-theme');
    if (DOM.themeText) {
        DOM.themeText.textContent = 'Modo Claro';
    }
    localStorage.setItem('luxcore-theme', 'light');
}

// Alternar tema
function toggleTheme() {
    if (STATE.isDarkTheme) {
        setLightTheme();
    } else {
        setDarkTheme();
    }
}

// Menu Mobile
function toggleMobileMenu() {
    STATE.isMobileMenuOpen = !STATE.isMobileMenuOpen;
    DOM.mobileMenu.classList.toggle('active', STATE.isMobileMenuOpen);
    document.body.style.overflow = STATE.isMobileMenuOpen ? 'hidden' : '';
}

function closeMobileMenu() {
    STATE.isMobileMenuOpen = false;
    DOM.mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
}

// Configurar eventos
function setupEventListeners() {
    // Toggle de tema
    if (DOM.themeToggle) {
        DOM.themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Menu mobile
    if (DOM.mobileToggle) {
        DOM.mobileToggle.addEventListener('click', toggleMobileMenu);
    }
    
    if (DOM.mobileClose) {
        DOM.mobileClose.addEventListener('click', closeMobileMenu);
    }
    
    // Fechar menu ao clicar em links
    DOM.mobileNavLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Rolagem suave para links de navegação
    DOM.navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                smoothScrollTo(targetId);
            }
        });
    });
    
    // Fechar menu ao clicar fora (mobile)
    document.addEventListener('click', (e) => {
        if (STATE.isMobileMenuOpen && 
            !DOM.mobileMenu.contains(e.target) && 
            !DOM.mobileToggle.contains(e.target)) {
            closeMobileMenu();
        }
    });
    
    // Esc para fechar menu
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && STATE.isMobileMenuOpen) {
            closeMobileMenu();
        }
    });
    
    // Cursor personalizado
    document.addEventListener('mousemove', moveCursor);
    
    // Botões com efeito
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'translateY(-3px)';
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translateY(0)';
        });
    });
}

// Configurar links sociais
function setupSocialLinks() {
    DOM.socialLinks.instagram.forEach(link => {
        link.href = CONFIG.instagramUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
    });
    
    DOM.socialLinks.tiktok.forEach(link => {
        link.href = CONFIG.tiktokUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
    });
}

// Rolagem suave
function smoothScrollTo(targetId) {
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Cursor personalizado
function setupCustomCursor() {
    if (window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener('mousemove', moveCursor);
        
        // Efeitos ao passar sobre elementos interativos
        const interactiveElements = document.querySelectorAll('a, button, .btn, .project-card, .importance-item, .social-card');
        
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                DOM.cursor.style.width = '20px';
                DOM.cursor.style.height = '20px';
                DOM.cursorFollower.style.width = '60px';
                DOM.cursorFollower.style.height = '60px';
                DOM.cursorFollower.style.borderWidth = '1px';
            });
            
            el.addEventListener('mouseleave', () => {
                DOM.cursor.style.width = '8px';
                DOM.cursor.style.height = '8px';
                DOM.cursorFollower.style.width = '40px';
                DOM.cursorFollower.style.height = '40px';
                DOM.cursorFollower.style.borderWidth = '2px';
            });
        });
    } else {
        // Desabilitar cursor personalizado em dispositivos touch
        DOM.cursor.style.display = 'none';
        DOM.cursorFollower.style.display = 'none';
    }
}

function moveCursor(e) {
    DOM.cursor.style.left = e.clientX + 'px';
    DOM.cursor.style.top = e.clientY + 'px';
    
    setTimeout(() => {
        DOM.cursorFollower.style.left = e.clientX + 'px';
        DOM.cursorFollower.style.top = e.clientY + 'px';
    }, 50);
}

// Observador de interseção para animações
function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animação
    const elementsToAnimate = document.querySelectorAll(
        '.project-card, .importance-item, .social-card, .work-card, .stat-card'
    );
    
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });
}

// Inicializar animações
function initAnimations() {
    // Animação do grid no hero
    const gridItems = document.querySelectorAll('.grid-item');
    gridItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.5}s`;
    });
    
    // Contadores animados (opcional)
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const finalValue = parseInt(stat.textContent);
        if (!isNaN(finalValue)) {
            animateCounter(stat, finalValue);
        }
    });
}

// Animação de contador
function animateCounter(element, finalValue) {
    let currentValue = 0;
    const increment = finalValue / 50;
    const timer = setInterval(() => {
        currentValue += increment;
        if (currentValue >= finalValue) {
            element.textContent = finalValue;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(currentValue);
        }
    }, 30);
}

// Verificar se é dispositivo móvel
function isMobile() {
    return window.innerWidth <= 768;
}

// Atualizar elementos baseado no tamanho da tela
function updateForScreenSize() {
    if (isMobile() && STATE.isMobileMenuOpen) {
        closeMobileMenu();
    }
}

// Event listeners para resize
window.addEventListener('resize', updateForScreenSize);

// Inicializar quando o DOM estiver carregado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Adicionar estilos para animações
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    .animate-in {
        animation: fadeInUp 0.8s ease forwards;
        opacity: 0;
        transform: translateY(30px);
    }
    
    @keyframes fadeInUp {
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(styleSheet);

// ===== FUNÇÕES PARA TROCA DE LOGO =====

// Função para atualizar todas as logos
function updateLogosForTheme() {
    const isDarkTheme = STATE.isDarkTheme;
    
    // Selecionar todas as logos na página
    const allLogos = document.querySelectorAll('img[src*="luxcore"]');
    
    allLogos.forEach(img => {
        const currentSrc = img.getAttribute('src');
        
        // Verificar se é a logo no footer (luxcorewhite.png)
        if (currentSrc.includes('luxcorewhite.png')) {
            // Logica específica para a logo do footer
            if (isDarkTheme) {
                // Tema escuro: manter luxcorewhite.png no footer
                img.style.filter = 'none';
            } else {
                // Tema claro: mudar para luxcoretransp.png no footer
                img.src = 'luxcoretransp.png';
            }
        } 
        // Para todas as outras logos
        else if (currentSrc.includes('luxcore')) {
            if (isDarkTheme) {
                // Tema escuro: usar luxcoretranspwhite.png
                img.src = 'luxcoretranspwhite.png';
                img.style.filter = 'none';
            } else {
                // Tema claro: usar luxcoretransp.png
                img.src = 'luxcoretransp.png';
                img.style.filter = 'none';
            }
        }
    });
}

// Função para atualizar favicon
function updateFaviconForTheme() {
    const isDarkTheme = STATE.isDarkTheme;
    const favicon = document.querySelector('link[rel="icon"]');
    const appleIcon = document.querySelector('link[rel="apple-touch-icon"]');
    
    if (appleIcon) {
        if (isDarkTheme) {
            appleIcon.href = 'luxcoretranspwhite.png';
        } else {
            appleIcon.href = 'luxcoretransp.png';
        }
    }
}

// ===== MODIFICAR AS FUNÇÕES EXISTENTES =====

// Modificar setDarkTheme
function setDarkTheme() {
    STATE.isDarkTheme = true;
    DOM.body.classList.remove('light-theme');
    DOM.body.classList.add('dark-theme');
    if (DOM.themeText) {
        DOM.themeText.textContent = 'Modo Escuro';
    }
    
    // Atualizar logos
    updateLogosForTheme();
    updateFaviconForTheme();
    
    localStorage.setItem('luxcore-theme', 'dark');
}

// Modificar setLightTheme
function setLightTheme() {
    STATE.isDarkTheme = false;
    DOM.body.classList.remove('dark-theme');
    DOM.body.classList.add('light-theme');
    if (DOM.themeText) {
        DOM.themeText.textContent = 'Modo Claro';
    }
    
    // Atualizar logos
    updateLogosForTheme();
    updateFaviconForTheme();
    
    localStorage.setItem('luxcore-theme', 'light');
}

// Modificar applySavedTheme para aplicar logos
function applySavedTheme() {
    const savedTheme = localStorage.getItem('luxcore-theme');
    if (savedTheme === 'light') {
        setLightTheme();
    } else {
        setDarkTheme();
    }
}

// ===== ADICIONAR CSS DINÂMICO =====

// Adicionar estilo CSS para transição suave da logo
const logoStyle = document.createElement('style');
logoStyle.textContent = `
    /* Transição suave para troca de logo */
    .logo-img, 
    .mobile-logo, 
    .display-logo, 
    .footer-logo-img {
        transition: opacity 0.3s ease, transform 0.3s ease;
    }
    
    /* Efeito de hover nas logos */
    .logo-img:hover,
    .mobile-logo:hover,
    .display-logo:hover,
    .footer-logo-img:hover {
        transform: scale(1.05);
    }
    
    /* Ajuste específico para a logo no hero */
    .display-logo {
        filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.3));
    }
    
    .light-theme .display-logo {
        filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.1));
    }
`;
document.head.appendChild(logoStyle);

// ===== INICIALIZAÇÃO =====

// Modificar a função init para garantir logos corretas
function init() {
    // Remover loader após carregamento
    setTimeout(() => {
        STATE.isLoading = false;
        DOM.loader.classList.add('loaded');
        setTimeout(() => {
            DOM.loader.style.display = 'none';
        }, 600);
    }, 1000);

    // Aplicar tema salvo (isso já vai atualizar as logos)
    applySavedTheme();
    
    // Configurar eventos
    setupEventListeners();
    
    // Configurar links sociais
    setupSocialLinks();
    
    // Configurar cursor personalizado
    setupCustomCursor();
    
    // Configurar observador de elementos
    setupIntersectionObserver();
    
    // Inicializar animações
    initAnimations();
    
    // Verificar e corrigir logos após o carregamento completo
    setTimeout(updateLogosForTheme, 100);
}