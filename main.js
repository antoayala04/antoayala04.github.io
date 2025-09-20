// Variables globales
let carrito = [];
let ordenOriginalHTML = null;

// Función para agregar productos al carrito
function comprarProducto(nombreProducto) {
    carrito.push(nombreProducto);
    // Persistir
    try { localStorage.setItem('carrito', JSON.stringify(carrito)); } catch (_) {}
    
    // Mostrar notificación
    mostrarNotificacion(`${nombreProducto} agregado en el carrito!`);

    // Animación del botón
    const botones = document.querySelectorAll('.btn-comprar');
    botones.forEach(boton => {
        if (boton.textContent.includes('Agregar')) {
            boton.style.transform = 'scale(0.95)';
            setTimeout(() => {
                boton.style.transform = 'scale(1)';
            }, 150);
        }
    });
    
    console.log('Carrito actual:', carrito);
    updateWABadge();
}

// Función para mostrar notificaciones
function mostrarNotificacion(mensaje) {
    // Crear elemento de notificación
    const notificacion = document.createElement('div');
    notificacion.textContent = mensaje;
    notificacion.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(45deg, #5D6D7E, #4a5568);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 10000;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
        font-weight: bold;
    `;
    
    document.body.appendChild(notificacion);
    
    // Mostrar notificación
    setTimeout(() => {
        notificacion.style.opacity = '1';
        notificacion.style.transform = 'translateX(0)';
    }, 100);
    
    // Ocultar y eliminar notificación
    setTimeout(() => {
        notificacion.style.opacity = '0';
        notificacion.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notificacion.parentNode) {
                document.body.removeChild(notificacion);
            }
        }, 300);
    }, 3000);
}

// Función para enviar mensaje de contacto
function enviarMensaje(event) {
    event.preventDefault();
    
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const mensaje = document.getElementById('mensaje').value;
    
    // Validación básica
    if (!nombre || !email || !mensaje) {
        mostrarNotificacion('Por favor completa todos los campos');
        return;
    }
    
    // Simulación de envío
    mostrarNotificacion(`Gracias ${nombre}! Tu mensaje ha sido enviado.`);
    
    // Limpiar formulario
    document.getElementById('nombre').value = '';
    document.getElementById('email').value = '';
    document.getElementById('mensaje').value = '';
    
    console.log('Mensaje enviado:', { nombre, email, mensaje });
}

// Animaciones de scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.fade-in');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight * 0.8) {
            element.classList.add('visible');
        }
    });
}

// Scroll suave para enlaces de navegación
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-links a, .cta-button');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(href);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Efecto parallax para el hero
function setupParallax() {
    // Desactivar en móviles para evitar mareos/shift
    if (window.innerWidth < 768) return;
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            const parallaxSpeed = 0.5;
            hero.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        }
    });
}

// Efecto de typing en el título del hero
function setupTypingEffect() {
    const heroTitle = document.querySelector('.hero h1');
    
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        const typingEffect = setInterval(() => {
            heroTitle.textContent += originalText.charAt(i);
            i++;
            
            if (i >= originalText.length) {
                clearInterval(typingEffect);
            }
        }, 100);
    }
}

// Configurar eventos de las tarjetas de productos
function setupProductCards() {
    const productCards = document.querySelectorAll('.producto-card');
    
    productCards.forEach(card => {
        // Hover effects (mantener los existentes)
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
            
        // Mejorar accesibilidad de los botones del carrusel
        const botonesCarrusel = card.querySelectorAll('.carrusel-btn');
        const indicadores = card.querySelectorAll('.indicador');
        
        botonesCarrusel.forEach(boton => {
            boton.setAttribute('tabindex', '0');
            boton.setAttribute('aria-label', 
                boton.classList.contains('prev') ? 'Imagen anterior' : 'Imagen siguiente');
        });
        
        indicadores.forEach((indicador, index) => {
            indicador.setAttribute('tabindex', '0');
            indicador.setAttribute('aria-label', `Ir a imagen ${index + 1}`);
        });
    });
}

// Función para mostrar el carrito (funcionalidad adicional)S
// Función para mostrar el carrito
function mostrarCarrito() {
    const modal = document.getElementById('modal-carrito');
    const carritoLista = document.getElementById('carrito-lista');
    const carritoTotal = document.getElementById('carrito-total');
    const body = document.body;
    
    // Limpiar lista anterior
    carritoLista.innerHTML = '';
    
    if (carrito.length === 0) {
        carritoLista.innerHTML = '<p>Tu carrito está vacío</p>';
        carritoTotal.textContent = '0.00';
    } else {
        let total = 0;
        
        // Contar productos duplicados
        const productosContados = {};
        carrito.forEach(producto => {
            productosContados[producto] = (productosContados[producto] || 0) + 1;
        });
        
        // Mostrar productos en el carrito
        Object.keys(productosContados).forEach(producto => {
            const cantidad = productosContados[producto];
            const precio = preciosProductos[producto] || 0;
            const subtotal = precio * cantidad;
            total += subtotal;
            
            const itemCarrito = document.createElement('div');
            itemCarrito.className = 'carrito-item';
            itemCarrito.innerHTML = `
                <div class="carrito-item-info">
                    <h4>${producto}</h4>
                    <p>Cantidad: ${cantidad} | Precio: US$ ${precio.toFixed(2)}</p>
                    <p><strong>Subtotal: US$ ${subtotal.toFixed(2)}</strong></p>
                </div>
            `;
            const btn = document.createElement('button');
            btn.className = 'btn-eliminar';
            btn.textContent = 'Eliminar';
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                eliminarDelCarrito(producto);
            });
            itemCarrito.appendChild(btn);
            carritoLista.appendChild(itemCarrito);
        });
        
        carritoTotal.textContent = total.toFixed(2);

        // Animación escalonada de items
        const items = Array.from(carritoLista.querySelectorAll('.carrito-item'));
        items.forEach((el, idx) => {
            el.style.transition = 'opacity 0.22s ease, transform 0.22s ease';
            setTimeout(() => el.classList.add('ci-in'), 40 * idx);
        });
    }
    
    modal.style.display = 'flex';
    // Animación de entrada
    requestAnimationFrame(() => {
        modal.classList.add('visible');
        // Asegurar que los elementos con ct-fade aparezcan
        try {
            const fades = modal.querySelectorAll('.ct-fade');
            // usar un pequeño delay para permitir aplicar la clase visible primero
            setTimeout(() => fades.forEach(el => el.classList.add('ct-in')), 20);
        } catch (_) {}
    });
    // Bloquear scroll del body
    body.classList.add('no-scroll');
    // Prefill de nombre del cliente si existe en localStorage
    try {
        const nombreGuardado = localStorage.getItem('clienteNombre') || '';
        const nombreInput = document.getElementById('cliente-nombre');
        if (nombreInput && nombreGuardado && !nombreInput.value) {
            nombreInput.value = nombreGuardado;
        }
        const notaGuardada = localStorage.getItem('clienteNota') || '';
        const notaInput = document.getElementById('cliente-nota');
        if (notaInput && notaGuardada && !notaInput.value) {
            notaInput.value = notaGuardada;
        }
        // Restablecer sección colapsable cerrada por defecto
        const extras = document.getElementById('carrito-extras');
        const toggle = document.getElementById('carrito-extras-toggle');
        if (extras) extras.classList.remove('open');
        if (toggle) {
            toggle.setAttribute('aria-expanded', 'false');
            toggle.textContent = 'Datos del pedido (opcional) ▼';
        }
    } catch (_) {}
    // Focus trap básico
    const focusable = modal.querySelectorAll('button, [href], input, textarea, [tabindex]:not([tabindex="-1"])');
    // Asegurar que el botón cerrar sea focusable y sea el inicial
    const closeBtn = modal.querySelector('.cerrar-modal');
    if (closeBtn) closeBtn.setAttribute('tabindex', '0');
    const firstEl = closeBtn || focusable[0];
    const lastEl = focusable[focusable.length - 1];
    const prevActive = document.activeElement;
    modal.dataset.prevFocus = prevActive ? '1' : '0';
    if (firstEl) firstEl.focus();

    function handleKeydown(e) {
        if (e.key === 'Escape') {
            e.preventDefault();
            cerrarCarrito();
        }
        if (e.key === 'Tab' && focusable.length) {
            // atrapar foco
            if (e.shiftKey && document.activeElement === firstEl) {
                e.preventDefault();
                lastEl.focus();
            } else if (!e.shiftKey && document.activeElement === lastEl) {
                e.preventDefault();
                firstEl.focus();
            }
        }
    }
    modal.addEventListener('keydown', handleKeydown);
    // Cerrar al hacer clic en el fondo (overlay)
    function handleOverlayClick(e) {
        if (e.target === modal) cerrarCarrito();
    }
    modal.addEventListener('click', handleOverlayClick);
    modal.dataset.overlayHandler = '1';
}

// Función para cerrar el carrito
function cerrarCarrito() {
    const modal = document.getElementById('modal-carrito');
    // Animación de salida
    // Ocultar elementos ct-fade antes de cerrar para reiniciar el estado
    try {
        const fades = modal.querySelectorAll('.ct-fade');
        fades.forEach(el => el.classList.remove('ct-in'));
    } catch (_) {}
    modal.classList.remove('visible');
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.classList.remove('no-scroll');
    }, 220);
    // Remover keydown handler si existe
    // (al estar anónimo, delegamos al propio modal: se elimina al ocultarlo)
    // Remover overlay click handler
    try { modal.removeEventListener('click', () => {}); } catch (_) {}
}

// Función para eliminar producto del carrito
function eliminarDelCarrito(nombreProducto) {
    // Eliminar solo una unidad del producto seleccionado
    const index = carrito.indexOf(nombreProducto);
    if (index === -1) return;
    carrito.splice(index, 1);
    try { localStorage.setItem('carrito', JSON.stringify(carrito)); } catch (_) {}
    mostrarNotificacion(`${nombreProducto} eliminado del carrito`);
    mostrarCarrito(); // Actualizar vista del carrito
    updateWABadge();
}

// Función para vaciar el carrito
function vaciarCarrito() {
    if (carrito.length === 0) {
        mostrarNotificacion('El carrito ya está vacío');
        return;
    }
    
    carrito = [];
    try { localStorage.setItem('carrito', JSON.stringify(carrito)); } catch (_) {}
    mostrarNotificacion('Carrito vaciado correctamente');
    mostrarCarrito(); // Actualizar vista del carrito
    console.log('Carrito vaciado');
    updateWABadge();
}

// ====== WhatsApp Checkout ======
// Número de WhatsApp en formato internacional sin + ni espacios.
const WHATSAPP_NUMBER = '5950984665737';

function enviarPedidoWhatsApp() {
    // Validar carrito
    if (!Array.isArray(carrito) || carrito.length === 0) {
        mostrarNotificacion('Tu carrito está vacío');
        return;
    }

    // Leer datos opcionales del cliente (prioriza panel de WhatsApp si existe)
    let nombreCliente = '';
    let notaPedido = '';
    try {
        const waPanel = document.getElementById('wa-panel');
        const waNombre = document.getElementById('wa-nombre');
        const waNota = document.getElementById('wa-nota');
        const usandoPanel = waPanel && waPanel.style.display !== 'none';

        if (usandoPanel) {
            nombreCliente = waNombre ? (waNombre.value || '') : '';
            // Validar nombre obligatorio si se usa el panel
            if (!nombreCliente.trim()) {
                mostrarNotificacion('Por favor ingresa tu nombre (obligatorio)');
                if (waNombre) waNombre.focus();
                return; // No continuar si falta el nombre
            }
            notaPedido = waNota ? (waNota.value || '') : '';
        } else {
            const nombreInput = document.getElementById('cliente-nombre');
            const notaInput = document.getElementById('cliente-nota');
            nombreCliente = nombreInput ? (nombreInput.value || '') : '';
            notaPedido = notaInput ? (notaInput.value || '') : '';
        }
        // Guardar en localStorage para futuros prefill
        if (nombreCliente && nombreCliente.trim()) {
            localStorage.setItem('clienteNombre', nombreCliente.trim());
        }
        if (notaPedido && notaPedido.trim()) {
            localStorage.setItem('clienteNota', notaPedido.trim());
        }
    } catch (_) {}

    // Contar productos y calcular subtotales
    const productosContados = {};
    carrito.forEach(p => {
        productosContados[p] = (productosContados[p] || 0) + 1;
    });

    let total = 0;
    const lineas = [];
    Object.keys(productosContados).forEach(nombre => {
        const cantidad = productosContados[nombre];
        const precio = preciosProductos[nombre] || 0;
        const subtotal = precio * cantidad;
        total += subtotal;
        lineas.push(`- ${cantidad} x ${nombre} — US$ ${precio.toFixed(2)} c/u — Subtotal: US$ ${subtotal.toFixed(2)}`);
    });

    const encabezadoBase = 'Hola! Quiero realizar este pedido:';
    const encabezadoConNombre = (nombreCliente && nombreCliente.trim()) ? `Hola! Soy ${nombreCliente.trim()} y quiero realizar este pedido:` : encabezadoBase;
    let pie = `\nTotal: US$ ${total.toFixed(2)}\n`;
    if (notaPedido && notaPedido.trim()) {
        pie += `Nota: ${notaPedido.trim()}\n`;
    }
    pie += `\nDesde Perfumes AGAN`;
    const mensaje = `${encabezadoConNombre}\n\n${lineas.join('\n')}${pie}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
    // Abrir en nueva pestaña/ventana para no bloquear la UI
    window.open(url, '_blank');
}

// Configurar shortcuts de teclado
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Ctrl + C para mostrar carrito
        if (e.ctrlKey && e.key === 'c') {
            e.preventDefault();
            mostrarCarrito();
        }
        
        // Ctrl + X para vaciar carrito
        if (e.ctrlKey && e.key === 'x') {
            e.preventDefault();
            vaciarCarrito();
        }
        
        // Escape para cerrar notificaciones
        if (e.key === 'Escape') {
            const notificaciones = document.querySelectorAll('[style*="position: fixed"]');
            notificaciones.forEach(notif => {
                if (notif.parentNode) {
                    notif.style.opacity = '0';
                    notif.style.transform = 'translateX(100%)';
                    setTimeout(() => {
                        if (notif.parentNode) {
                            notif.parentNode.removeChild(notif);
                        }
                    }, 300);
                }
            });
            // Cerrar dropdown si está abierto
            const dropdown = document.getElementById('dropdown-menu');
            const filtroBtn = document.querySelector('.filtro-btn-principal');
            if (dropdown && dropdown.style.display === 'block') {
                dropdown.style.display = 'none';
                const arrow = document.querySelector('.dropdown-arrow');
                if (arrow) arrow.textContent = '▼';
                if (filtroBtn) filtroBtn.setAttribute('aria-expanded', 'false');
            }
        }
    });
}

// Función para mejorar la accesibilidad
function setupAccessibility() {
    // Agregar indicadores de focus para navegación por teclado
    const focusableElements = document.querySelectorAll('a, button, input, textarea');
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '3px solid #5D6D7E';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
}

// Función para manejar el redimensionado de ventana
function handleResize() {
    window.addEventListener('resize', () => {
        // Reajustar elementos si es necesario
        animateOnScroll();
    });
}

// Función de inicialización principal
function initializeWebsite() {
    console.log('🌟 Bienvenido a Perfumes AGAN');
    console.log('💡 Atajos de teclado:');
    console.log('   Ctrl + C: Ver carrito');
    console.log('   Ctrl + X: Vaciar carrito');
    console.log('   Escape: Cerrar notificaciones');
    console.log('   ← → ↑ ↓: Navegar carrusel (cuando esté enfocado)');
    console.log('🔄 En móviles: Desliza para cambiar imágenes');
    console.log('📊 Filtros: Ordena productos por precio');
    
    // Configurar todas las funcionalidades
    setupSmoothScrolling();
    setupParallax();
    setupTypingEffect();
    setupProductCards();
    setupKeyboardShortcuts();
    setupAccessibility();
    handleResize();
    // Activar menú hamburguesa en móviles
    setupHamburgerMenu();
    
    // Configurar nuevas funcionalidades del carrusel
    updateInitializeWebsite();
    
    // Activar animaciones iniciales
    setTimeout(animateOnScroll, 500);
    
    // Listener para animaciones en scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Restaurar carrito desde localStorage
    try {
        const guardado = JSON.parse(localStorage.getItem('carrito') || '[]');
        if (Array.isArray(guardado)) carrito = guardado;
    } catch (_) {}
    // Actualizar badge con carrito restaurado
    updateWABadge();

    // Guardar el orden original de los productos una vez que el DOM inicial esté listo
    setTimeout(guardarOrdenOriginal, 100);

    // Restaurar el último orden seleccionado si existe (sin notificación)
    setTimeout(() => {
        const ultimoOrden = localStorage.getItem('ordenProductos');
        if (ultimoOrden && typeof window.ordenarProductos === 'function') {
            ordenarProductos(ultimoOrden, { silent: true, fromInit: true });
        }
    }, 150);
    
}

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', initializeWebsite);

// Función para manejar errores globales
window.addEventListener('error', function(e) {
    console.error('Error en la página:', e.error);
    // No mostrar errores técnicos al usuario, solo logearlos
});

// Exportar funciones principales para uso externo (opcional)
window.EsenciaDorada = {
    comprarProducto,
    mostrarCarrito,
    vaciarCarrito,
    mostrarNotificacion,
    carrito: () => [...carrito] // Copia del carrito para lectura
};

// Exponer funciones usadas por atributos onclick en el HTML
// Se asignan más abajo tras definir ordenarProductos y toggleDropdown

// Funciones para el carrusel de imágenes

// Función para cambiar imagen con botones prev/next
function cambiarImagen(boton, direccion) {
    const container = boton.closest('.producto-imagen-container');
    const imagenes = container.querySelectorAll('.imagen-producto');
    const indicadores = container.querySelectorAll('.indicador');

    // Encontrar imagen actual
    let indiceActual = 0;
    imagenes.forEach((img, index) => {
        if (img.classList.contains('activa')) {
            indiceActual = index;
        }
    });

    // Calcular nuevo índice
    let nuevoIndice = indiceActual + direccion;

    // Ciclo infinito
    if (nuevoIndice >= imagenes.length) nuevoIndice = 0;
    if (nuevoIndice < 0) nuevoIndice = imagenes.length - 1;

    // Animaciones de salida y entrada
    imagenes[indiceActual].classList.remove('activa', 'saliendo-izq', 'entrando-der');
    imagenes[nuevoIndice].classList.remove('activa', 'saliendo-izq', 'entrando-der');

    if (direccion > 0) {
        // Siguiente: actual sale a la izquierda, nueva entra desde la derecha
        imagenes[indiceActual].classList.add('saliendo-izq');
        imagenes[nuevoIndice].classList.add('entrando-der');
    } else {
        // Anterior: actual sale a la derecha, nueva entra desde la izquierda
        imagenes[indiceActual].classList.add('entrando-der');
        imagenes[nuevoIndice].classList.add('saliendo-izq');
    }

    // Esperar la animación y luego activar la nueva imagen
    setTimeout(() => {
        actualizarImagenActiva(container, nuevoIndice);
    }, 300); // Ajusta el tiempo según tu animación CSS

    // Agregar efecto de vibración sutil al botón
    boton.style.transform = 'translateY(-50%) scale(0.9)';
    setTimeout(() => {
        boton.style.transform = 'translateY(-50%) scale(1.1)';
    }, 100);
}

function actualizarImagenActiva(container, nuevoIndice) {
    const imagenes = container.querySelectorAll('.imagen-producto');
    const indicadores = container.querySelectorAll('.indicador');

    // Remover clases activas y de animación
    imagenes.forEach(img => {
        img.classList.remove('activa', 'saliendo-izq', 'entrando-der');
    });
    if (indicadores && indicadores.length) {
        indicadores.forEach(ind => {
            ind.classList.remove('activo');
        });
    }

    // Activar nueva imagen e indicador
    imagenes[nuevoIndice].classList.add('activa');
    if (indicadores && indicadores.length && indicadores[nuevoIndice]) {
        indicadores[nuevoIndice].classList.add('activo');
    }
}

// Función para auto-play del carrusel (opcional)
function iniciarAutoplay() {
    const containers = document.querySelectorAll('.producto-imagen-container');
    
    containers.forEach((container, containerIndex) => {
        // Auto-play cada 4 segundos por producto
        setInterval(() => {
            const botonNext = container.querySelector('.carrusel-btn.next');
            if (botonNext && !container.matches(':hover')) {
                // Solo auto-avanzar si no hay hover
                cambiarImagen(botonNext, 1);
            }
        }, 4000); // Intervalo de 4 segundos
    });
}

// Función para manejar gestos táctiles en móviles
function configurarGestosTactiles() {
    const containers = document.querySelectorAll('.producto-imagen-container');
    
    containers.forEach(container => {
        let startX = 0;
        let endX = 0;
        
        container.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        }, { passive: true });
        
        container.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            handleSwipe(container);
        }, { passive: true });
        
        function handleSwipe(container) {
            const minSwipeDistance = 50;
            const swipeDistance = endX - startX;
            
            if (Math.abs(swipeDistance) > minSwipeDistance) {
                if (swipeDistance > 0) {
                    // Swipe right - imagen anterior
                    const botonPrev = container.querySelector('.carrusel-btn.prev');
                    cambiarImagen(botonPrev, -1);
                } else {
                    // Swipe left - imagen siguiente
                    const botonNext = container.querySelector('.carrusel-btn.next');
                    cambiarImagen(botonNext, 1);
                }
            }
        }
    });
}

// Función para configurar pausa en hover
function configurarPausaHover() {
    const cards = document.querySelectorAll('.producto-card');
    
    cards.forEach(card => {
        const container = card.querySelector('.producto-imagen-container');
        
        card.addEventListener('mouseenter', () => {
            container.setAttribute('data-paused', 'true');
        });
        
        card.addEventListener('mouseleave', () => {
            container.removeAttribute('data-paused');
        });
    });
}

// Función para keyboard navigation
function configurarNavegacionTeclado() {
    document.addEventListener('keydown', (e) => {
        const focusedElement = document.activeElement;
        
        if (focusedElement.classList.contains('carrusel-btn') || 
            focusedElement.classList.contains('indicador')) {
            
            const container = focusedElement.closest('.producto-imagen-container');
            
            if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();
                const botonPrev = container.querySelector('.carrusel-btn.prev');
                cambiarImagen(botonPrev, -1);
            }
            
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                e.preventDefault();
                const botonNext = container.querySelector('.carrusel-btn.next');
                cambiarImagen(botonNext, 1);
            }
        }
    });
}

// Actualizar la función de inicialización principal
function updateInitializeWebsite() {
    // Nuevas funcionalidades del carrusel
    configurarGestosTactiles();
    configurarPausaHover();
    configurarNavegacionTeclado();
    
    // Activar primer filtro por defecto
    setTimeout(() => {
        const primerFiltro = document.querySelector('.filtro-btn');
        if (primerFiltro) {
            primerFiltro.classList.add('activo');
        }
    }, 100);
    
    // Iniciar autoplay después de 3 segundos
    setTimeout(() => {
        iniciarAutoplay();
    }, 3000);
}

function irAImagen(elemento, indice) {
    // Permitir que funcione aunque no existan indicadores
    if (!elemento) return;
    const container = elemento.closest('.producto-imagen-container');
    if (!container) return;

    // Actualizar imagen activa en el contenedor
    actualizarImagenActiva(container, indice);

    // Efecto visual opcional en el elemento clickeado (si existe)
    try {
        if (elemento.style) {
            elemento.style.transform = 'scale(0.92)';
            setTimeout(() => {
                elemento.style.transform = 'scale(1)';
            }, 120);
        }
    } catch (_) {}
}

// ...existing code...

// Menú hamburguesa
function setupHamburgerMenu() {
    const btn = document.querySelector('.nav-toggle');
    const menu = document.getElementById('nav-menu');
    if (!btn || !menu) return;

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = menu.classList.toggle('show');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Cerrar al hacer clic fuera o al hacer clic en un link
    document.addEventListener('click', (e) => {
        if (menu.classList.contains('show') && !menu.contains(e.target) && e.target !== btn) {
            menu.classList.remove('show');
            btn.setAttribute('aria-expanded', 'false');
        }
    });

    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
        if (menu.classList.contains('show')) {
            menu.classList.remove('show');
            btn.setAttribute('aria-expanded', 'false');
        }
    }));
}

// Agrega los precios de los productos aquí
// ...existing code...
const preciosProductos = {
    "Jean Paul Gaultier Ultra Male": 58.80,
    "Armaf Odyssey Mandarin Sky": 22.00,
    "Paco Rabanne 1 Million": 46.30,
    "Christian Dior Sauvage": 48.00,
    "Lattafa Bade'e Al Oud": 17.75,
    "Paco Rabanne Invictus": 45.99,
    "Lattafa Khamrah Eau de Parfum": 16.50
};

// ====== Ordenamiento de productos ======
function guardarOrdenOriginal() {
    const grid = document.querySelector('.productos-grid');
    if (grid && !ordenOriginalHTML) {
        ordenOriginalHTML = grid.innerHTML;
    }
}

function ordenarProductos(tipo, options = {}) {
    const productosGrid = document.querySelector('.productos-grid');
    if (!productosGrid) return;

    const filtroTexto = document.getElementById('filtro-texto');
    const dropdown = document.getElementById('dropdown-menu');
    const arrow = document.querySelector('.dropdown-arrow');

    if (tipo === 'original') {
        if (ordenOriginalHTML !== null) {
            productosGrid.innerHTML = ordenOriginalHTML;
        }
        if (filtroTexto) filtroTexto.textContent = 'Orden Original';
    } else {
        const productos = Array.from(productosGrid.children);
        productos.sort((a, b) => {
            const precioA = parseFloat(a.getAttribute('data-precio') || '0');
            const precioB = parseFloat(b.getAttribute('data-precio') || '0');
            if (tipo === 'menor-precio') return precioA - precioB;
            if (tipo === 'mayor-precio') return precioB - precioA;
            return 0;
        });
        productosGrid.innerHTML = '';
        productos.forEach(p => productosGrid.appendChild(p));
        if (filtroTexto) {
            filtroTexto.textContent = tipo === 'menor-precio' ? 'Menor Precio' : 'Mayor Precio';
        }
    }

    // Marcar activo en el menú (si existe)
    const items = document.querySelectorAll('#dropdown-menu .dropdown-item');
    if (items && items.length) {
        items.forEach(it => {
            const t = it.getAttribute('data-tipo');
            if (t) it.classList.toggle('activo', t === tipo);
        });
    }

    if (dropdown) dropdown.style.display = 'none';
    if (arrow) arrow.textContent = '▼';

    if (!options.silent) {
        let mensaje = 'Productos en orden original';
        if (tipo === 'menor-precio') mensaje = 'Productos ordenados por menor precio';
        if (tipo === 'mayor-precio') mensaje = 'Productos ordenados por mayor precio';
        mostrarNotificacion(mensaje);
    }

    // Guardar preferencia
    if (!options.fromInit) {
        try { localStorage.setItem('ordenProductos', tipo); } catch (_) {}
    }
}

// Función para mostrar/ocultar el dropdown
function toggleDropdown() {
    const dropdown = document.getElementById('dropdown-menu');
    const arrow = document.querySelector('.dropdown-arrow');
    const trigger = document.querySelector('.filtro-btn-principal');
    
    if (dropdown.style.display === 'block') {
        dropdown.style.display = 'none';
        arrow.textContent = '▼';
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
    } else {
        dropdown.style.display = 'block';
        arrow.textContent = '▲';
        if (trigger) trigger.setAttribute('aria-expanded', 'true');
    }
}

// Cerrar dropdown al hacer clic fuera
document.addEventListener('click', function(event) {
    const dropdown = document.getElementById('dropdown-menu');
    const filtroBtn = document.querySelector('.filtro-btn-principal');
    
    if (dropdown && filtroBtn && !filtroBtn.contains(event.target)) {
        dropdown.style.display = 'none';
        document.querySelector('.dropdown-arrow').textContent = '▼';
        filtroBtn.setAttribute('aria-expanded', 'false');
    }
});

// Evitar que los clics en controles del carrusel abran la tarjeta (navegación)
document.addEventListener('click', function(e) {
    if (e.target.closest('.carrusel-btn') || e.target.closest('.indicadores .indicador')) {
        e.stopPropagation();
    }
});

// Evitar navegación al hacer clic en el área grande de la imagen del carrusel
document.addEventListener('click', function(e) {
    if (e.target.closest('.producto-imagen-container') || e.target.closest('.carrusel-imagenes') || e.target.closest('.imagen-producto')) {
        // Si el clic fue dentro del contenedor de imagen, no navegar
        e.stopPropagation();
    }
});

// Exponer funciones para handlers inline del HTML
window.ordenarProductos = ordenarProductos;
window.guardarOrdenOriginal = guardarOrdenOriginal;
window.toggleDropdown = toggleDropdown;
// Exponer WhatsApp checkout para uso en botones del HTML
window.enviarPedidoWhatsApp = enviarPedidoWhatsApp;

// Control de sección colapsable de datos del pedido en el carrito
function toggleDatosPedido() {
    const extras = document.getElementById('carrito-extras');
    const toggle = document.getElementById('carrito-extras-toggle');
    if (!extras || !toggle) return;
    const isOpen = extras.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    // Actualizar indicador visual
    const base = 'Datos del pedido (opcional) ';
}

window.toggleDatosPedido = toggleDatosPedido;

// ====== Panel flotante de WhatsApp (no altera el modal del carrito) ======
function abrirPanelWhatsApp() {
    const panel = document.getElementById('wa-panel');
    if (!panel) return;
    // Prefill nombre/nota desde localStorage
    try {
        const nombreGuardado = localStorage.getItem('clienteNombre') || '';
        const notaGuardada = localStorage.getItem('clienteNota') || '';
        const nombreEl = document.getElementById('wa-nombre');
        const notaEl = document.getElementById('wa-nota');
        if (nombreEl && !nombreEl.value) nombreEl.value = nombreGuardado;
        if (notaEl && !notaEl.value) notaEl.value = notaGuardada;
    } catch (_) {}
    panel.style.display = 'block';
    // pequeña animación
    requestAnimationFrame(() => {
        panel.classList.add('open');
    });

    // Cerrar al hacer clic fuera (sobre el overlay)
    try {
        function handleOverlayClick(e) {
            if (e.target === panel) {
                cerrarPanelWhatsApp();
            }
        }
        // Evitar múltiples registros
        if (panel._waOverlayHandler) {
            panel.removeEventListener('click', panel._waOverlayHandler);
        }
        panel._waOverlayHandler = handleOverlayClick;
        panel.addEventListener('click', panel._waOverlayHandler);
    } catch (_) {}

    // Cerrar con tecla Escape
    try {
        function handleKeydown(e) {
            if (e.key === 'Escape') {
                e.preventDefault();
                cerrarPanelWhatsApp();
            }
        }
        if (panel._waKeyHandler) {
            document.removeEventListener('keydown', panel._waKeyHandler);
        }
        panel._waKeyHandler = handleKeydown;
        document.addEventListener('keydown', panel._waKeyHandler);
    } catch (_) {}
}

function cerrarPanelWhatsApp() {
    const panel = document.getElementById('wa-panel');
    if (!panel) return;
    panel.classList.remove('open');
    setTimeout(() => { panel.style.display = 'none'; }, 200);
    // Limpiar handlers registrados
    try {
        if (panel._waOverlayHandler) {
            panel.removeEventListener('click', panel._waOverlayHandler);
            panel._waOverlayHandler = null;
        }
        if (panel._waKeyHandler) {
            document.removeEventListener('keydown', panel._waKeyHandler);
            panel._waKeyHandler = null;
        }
    } catch (_) {}
}

window.abrirPanelWhatsApp = abrirPanelWhatsApp;
window.cerrarPanelWhatsApp = cerrarPanelWhatsApp;

// Flujo unificado para abrir panel desde FAB o desde el botón del carrito
function openWhatsAppFlow() {
    abrirPanelWhatsApp();
}

window.openWhatsAppFlow = openWhatsAppFlow;

// ====== Badge del FAB de WhatsApp ======
function updateWABadge() {
    try {
        const badge = document.getElementById('wa-badge');
        if (!badge) return;
        const count = carrito.length;
        if (count > 0) {
            badge.style.display = 'inline-flex';
            badge.textContent = count > 99 ? '99+' : String(count);
        } else {
            badge.style.display = 'none';
        }

        // Actualizar badge del botón Carrito en header si existe
        const navBadge = document.getElementById('nav-cart-badge');
        if (navBadge) {
            if (count > 0) {
                navBadge.style.display = 'inline-flex';
                navBadge.textContent = count > 99 ? '99+' : String(count);
            } else {
                navBadge.style.display = 'none';
            }
        }
    } catch (_) {}
}

window.updateWABadge = updateWABadge;