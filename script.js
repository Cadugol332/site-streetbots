// Menu Mobile
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');

mobileMenuBtn.addEventListener('click', () => {
    mainNav.classList.toggle('active');
    mobileMenuBtn.innerHTML = mainNav.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Fechar menu ao clicar em link
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        mainNav.classList.remove('active');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Formulário de contato - ENVIA PARA EMAIL
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const service = document.getElementById('service').value;
        const message = document.getElementById('message').value;
        
        // Preparar email - SUBSTITUA PELO SEU EMAIL
        const subject = `Novo contato StreetBots - ${service}`;
        const body = `Nome: ${name}%0D%0AEmail: ${email}%0D%0AServiço: ${service}%0D%0A%0D%0AMensagem:%0D%0A${message}`;
        const yourEmail = 'streetbots0@gmail.com'; // ⬅️ SUBSTITUA AQUI PELO SEU EMAIL
        
        // Redirecionar para cliente de email
        window.open(`mailto:${yourEmail}?subject=${encodeURIComponent(subject)}&body=${body}`, '_blank');
        
        // Limpar formulário
        contactForm.reset();
        
        // Feedback
        alert('Abrindo seu cliente de email! Por favor, envie a mensagem.');
    });
}

// Navegação suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Fechar menu mobile se aberto
            if (mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            }
        }
    });
});

// Função para abrir WhatsApp (para os botões de solicitação)
function openWhatsApp(service) {
    const message = `Olá! Gostaria de solicitar um orçamento para: ${service}`;
    const phone = '5551994232475'; // Seu número já está aqui
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}