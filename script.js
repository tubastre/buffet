
        document.addEventListener('DOMContentLoaded', function() {
            // Navegação entre páginas
            const navLinks = document.querySelectorAll('.nav-link');
            const pages = document.querySelectorAll('.page');
            const menuToggle = document.getElementById('menu-toggle');
            const sideMenu = document.getElementById('side-menu');
            const overlay = document.getElementById('overlay');
            const closeMenu = document.getElementById('close-menu');
            const productButtons = document.querySelectorAll('.product-btn');
            const productPages = document.querySelectorAll('.product-page');
            const backButtons = document.querySelectorAll('.back-btn');
            const contactForm = document.getElementById('contact-form');
            
            // Função para mostrar uma página específica
            function showPage(pageId) {
                pages.forEach(page => {
                    page.classList.remove('active');
                });
                
                document.getElementById(pageId).classList.add('active');
            }
            
            // Event listeners para os links de navegação
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const pageId = this.getAttribute('data-page');
                    showPage(pageId);
                    
                    // Fechar menu lateral se estiver aberto
                    sideMenu.classList.remove('active');
                    overlay.classList.remove('active');
                });
            });
            
            // Abrir e fechar menu lateral (mobile)
            menuToggle.addEventListener('click', function() {
                sideMenu.classList.add('active');
                overlay.classList.add('active');
            });
            
            closeMenu.addEventListener('click', function() {
                sideMenu.classList.remove('active');
                overlay.classList.remove('active');
            });
            
            overlay.addEventListener('click', function() {
                sideMenu.classList.remove('active');
                overlay.classList.remove('active');
            });
            
            // Navegação para páginas de produtos
            productButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const productId = this.getAttribute('data-product');
                    
                    // Ocultar todas as páginas principais
                    pages.forEach(page => {
                        page.classList.remove('active');
                    });
                    
                    // Ocultar todas as páginas de produtos
                    productPages.forEach(page => {
                        page.classList.remove('active');
                    });
                    
                    // Mostrar a página do produto selecionado
                    document.getElementById(productId).classList.add('active');
                });
            });
            
            // Voltar para a página inicial a partir das páginas de produtos
            backButtons.forEach(button => {
                button.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    // Ocultar todas as páginas de produtos
                    productPages.forEach(page => {
                        page.classList.remove('active');
                    });
                    
                    // Mostrar a página inicial
                    showPage('home');
                });
            });
            
            // Envio do formulário de contato
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Coletar dados do formulário
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const phone = document.getElementById('phone').value;
                const eventType = document.getElementById('event-type').options[document.getElementById('event-type').selectedIndex].text;
                const people = document.getElementById('people').value;
                const date = document.getElementById('date').value;
                const time = document.getElementById('time').value;
                const location = document.getElementById('location').value;
                const details = document.getElementById('details').value;
                
                // Formatar a mensagem para o WhatsApp
                const message = `Olá, Buffet D'Ellas! Gostaria de solicitar um orçamento.%0A%0A*Nome:* ${name}%0A*E-mail:* ${email}%0A*Telefone:* ${phone}%0A*Tipo de Evento:* ${eventType}%0A*Quantidade de Pessoas:* ${people}%0A*Data:* ${date}%0A*Horário:* ${time}%0A*Local:* ${location}%0A*Detalhes:* ${details || 'Não informado'}`;
                
                // Abrir WhatsApp com a mensagem pré-preenchida
                window.open(`https://wa.me/5531996475484?text=${message}`, '_blank');
                
                // Limpar formulário
                contactForm.reset();
            });
        });