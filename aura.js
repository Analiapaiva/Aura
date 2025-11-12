 // Inicializar AOS
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });
        
        // Inicializar Particles.js
        particlesJS('particles-js', {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } },
                color: { value: "#00F5D4" },
                shape: { type: "circle" },
                opacity: { value: 0.5, random: true },
                size: { value: 3, random: true },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#00C4B4",
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: "none",
                    random: true,
                    straight: false,
                    out_mode: "out",
                    bounce: false
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: { enable: true, mode: "repulse" },
                    onclick: { enable: true, mode: "push" },
                    resize: true
                }
            }
        });
        
        $(document).ready(function() {
            // Navbar scroll effect
            $(window).scroll(function() {
                if ($(window).scrollTop() > 50) {
                    $('.navbar').addClass('scrolled');
                } else {
                    $('.navbar').removeClass('scrolled');
                }
                
                // Active nav link on scroll
                var scrollDistance = $(window).scrollTop() + 100;
                
                $('section').each(function(i) {
                    if ($(this).position().top <= scrollDistance) {
                        $('.navbar-nav .nav-link.active').removeClass('active');
                        $('.navbar-nav .nav-link').eq(i).addClass('active');
                    }
                });
            }).scroll();
            
            // Smooth scrolling for nav links
            $('a.nav-link').on('click', function(event) {
                if (this.hash !== "") {
                    event.preventDefault();
                    var hash = this.hash;
                    $('html, body').animate({
                        scrollTop: $(hash).offset().top - 70
                    }, 800, function() {
                        window.location.hash = hash;
                    });
                }
            });
            
            // Form validation
            $('#contactForm').on('submit', function(e) {
                e.preventDefault();
                let isValid = true;
                
                // Validar nombre
                if ($('#name').val().trim() === '') {
                    $('#name').addClass('is-invalid');
                    isValid = false;
                } else {
                    $('#name').removeClass('is-invalid');
                }
                
                // Validar email
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test($('#email').val())) {
                    $('#email').addClass('is-invalid');
                    isValid = false;
                } else {
                    $('#email').removeClass('is-invalid');
                }
                
                // Validar servicio
                if (!$('#service').val()) {
                    $('#service').addClass('is-invalid');
                    isValid = false;
                } else {
                    $('#service').removeClass('is-invalid');
                }
                
                // Validar mensaje
                if ($('#message').val().trim() === '') {
                    $('#message').addClass('is-invalid');
                    isValid = false;
                } else {
                    $('#message').removeClass('is-invalid');
                }
                
                if (isValid) {
                    // Simular envío
                    $('.btn-primary').html('<span class="spinner-border spinner-border-sm me-2" role="status"></span>Enviando...');
                    setTimeout(function() {
                        alert('Formulario enviado correctamente. Nos pondremos en contacto contigo pronto.');
                        $('#contactForm')[0].reset();
                        $('.btn-primary').html('Enviar mensaje');
                    }, 2000);
                }
            });
            
            // Hover effects
            $('.service-card, .portfolio-item, .price-table, .founder-card').hover(
                function() {
                    $(this).addClass('animate__animated animate__pulse');
                },
                function() {
                    $(this).removeClass('animate__animated animate__pulse');
                }
            );
            
            // Counter animation
            $('.counter').each(function() {
                $(this).prop('Counter', 0).animate({
                    Counter: $(this).data('target')
                }, {
                    duration: 2000,
                    easing: 'swing',
                    step: function(now) {
                        $(this).text(Math.ceil(now));
                    }
                });
            });
            
            // Typing effect
            function typeWriter(element, text, speed) {
                let i = 0;
                element.innerHTML = '';
                
                function typing() {
                    if (i < text.length) {
                        element.innerHTML += text.charAt(i);
                        i++;
                        setTimeout(typing, speed);
                    }
                }
                
                typing();
            }
            
            // Activar efecto de escritura en el título
            const heroTitle = document.querySelector('.hero-content h1');
            if (heroTitle) {
                const text = heroTitle.innerText;
                typeWriter(heroTitle, text, 100);
            }
        });