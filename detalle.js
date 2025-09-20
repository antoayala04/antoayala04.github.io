// Base de datos de productos con información completa
const productosDB = {
    "jean-paul-gaultier": {
        id: "jean-paul-gaultier",
        nombre: "Jean Paul Gaultier Ultra Male",
        precio: 58.80,
        descripcion: "Un perfume intenso, dulce y seductor para hombres modernos. Ultra Male es una fragancia que combina notas frescas de pera y bergamota con un corazón especiado de canela y lavanda, sobre una base sensual de vainilla y ámbar.",
        imagenes: [
            "jeanpaul-primera-foto.png",
            "jeanpaul-segunda-foto.png",
            "jeanpaul-tercera-foto.png"
        ],
        detalles: [
            "Tipo: Eau de Toilette",
            "Volumen: 125ml",
            "Familia olfativa: Oriental Especiada",
            "Notas de salida: Pera, Bergamota, Menta",
            "Notas de corazón: Canela, Cumin, Lavanda",
            "Notas de fondo: Vainilla, Ámbar, Cedro"
        ],
        categoria: "masculino"
    },
    "armaf-odyssey-mandarin": {
        id: "armaf-odyssey-mandarin",
        nombre: "Armaf Odyssey Mandarin Sky",
        precio: 22.00,
        descripcion: "Fragancia fresca y elegante, ideal para cualquier ocasión. Una composición vibrante que combina cítricos frescos con notas florales y una base amaderada sofisticada.",
        imagenes: [
            "armaf-mandarin-segunda-foto.png",
            "armaf-mandarin-primera-foto.png",
            "armaf-mandarin-tercera-foto.png"
        ],
        detalles: [
            "Tipo: Eau de Parfum",
            "Volumen: 100ml",
            "Familia olfativa: Cítrica Fresca",
            "Notas de salida: Mandarina, Limón, Bergamota",
            "Notas de corazón: Jazmín, Rosa, Neroli",
            "Notas de fondo: Sándalo, Almizcle, Cedro"
        ],
        categoria: "unisex"
    },
    "paco-rabanne-1-million": {
        id: "paco-rabanne-1-million",
        nombre: "Paco Rabanne 1 Million",
        precio: 46.30,
        descripcion: "El clásico dorado, símbolo de éxito y lujo masculino. Una fragancia audaz y seductora que combina notas especiadas con un corazón floral y una base amaderada intensa.",
        imagenes: [
            "paco-rabanne-segunda-foto.png",
            "paco-rabanne-primera-foto.png",
            "paco-rabanne-tercera-foto.png"
        ],
        detalles: [
            "Tipo: Eau de Toilette",
            "Volumen: 100ml",
            "Familia olfativa: Oriental Especiada",
            "Notas de salida: Pomelo, Menta, Mandarina",
            "Notas de corazón: Rosa, Canela, Especias",
            "Notas de fondo: Ámbar, Cuero, Madera"
        ],
        categoria: "masculino"
    },
    "christian-dior-sauvage": {
        id: "christian-dior-sauvage",
        nombre: "Christian Dior Sauvage",
        precio: 48.00,
        descripcion: "Una fragancia fresca y poderosa, inspirada en la naturaleza. Sauvage es una composición radical que combina la nobleza de la bergamota de Calabria con la intensidad de la pimienta de Sichuan.",
        imagenes: [
            "christian-dior-sauvage.png",
            "christian-dior-sauvage-segunda.png",
            "christian-dior-sauvage-tercera.png"
        ],
        detalles: [
            "Tipo: Eau de Toilette",
            "Volumen: 100ml",
            "Familia olfativa: Aromática Fresca",
            "Notas de salida: Bergamota de Calabria",
            "Notas de corazón: Pimienta de Sichuan, Lavanda, Geranio",
            "Notas de fondo: Ambroxan, Cedro, Labdanum"
        ],
        categoria: "masculino"
    },
    "lattafa-bade-al-oud": {
        id: "lattafa-bade-al-oud",
        nombre: "Lattafa Bade'e Al Oud",
        precio: 17.75,
        descripcion: "Perfume árabe con notas intensas y exóticas de oud y especias. Una fragancia rica y compleja que evoca la tradición y el lujo del Medio Oriente con su composición profunda y duradera.",
        imagenes: [
            "lattafa-bade-e-al-oud.jpg",
            "lattafa-bade-e-al-oud-segunda.jpg",
            "lattafa-bade-e-al-oud-tercera.png"
        ],
        detalles: [
            "Tipo: Eau de Parfum",
            "Volumen: 100ml",
            "Familia olfativa: Oriental Amaderada",
            "Notas de salida: Azafrán, Nuez moscada, Lavanda",
            "Notas de corazón: Oud, Rosa, Pachulí",
            "Notas de fondo: Ámbar, Almizcle, Sándalo"
        ],
        categoria: "unisex"
    },
    "paco-rabanne-invictus": {
        id: "paco-rabanne-invictus",
        nombre: "Paco Rabanne Invictus",
        precio: 45.99,
        descripcion: "Frescura y energía en una fragancia deportiva y moderna. Invictus es el perfume de la victoria, una composición dinámica que combina notas acuáticas con maderas nobles.",
        imagenes: [
            "paco-rabanne-invictus.png",
            "paco-rabanne-invictus-segunda-foto.png",
            "paco-rabanne-invictus-tercera-foto.png"
        ],
        detalles: [
            "Tipo: Eau de Toilette",
            "Volumen: 100ml",
            "Familia olfativa: Acuática Amaderada",
            "Notas de salida: Pomelo, Hoja de laurel, Notas marinas",
            "Notas de corazón: Jazmín, Hoja de violeta, Palo de rosa",
            "Notas de fondo: Ámbar gris, Palo de Guayaco, Roble"
        ],
        categoria: "masculino"
    },
    "lattafa-khamrah": {
        id: "lattafa-khamrah",
        nombre: "Lattafa Khamrah Eau de Parfum",
        precio: 16.50,
        descripcion: "Sumérgete en una fragancia cálida, especiada y lujosa, diseñada para quienes buscan dejar huella. Khamrah es una composición rica que combina frutas dulces con especias orientales y maderas preciosas.",
        imagenes: [
            "lataffa-parfum.png",
            "lattafa-parfum-segunda-foto.jpg",
            "lattafa-parfum-tercera-foto.png"
        ],
        detalles: [
            "Tipo: Eau de Parfum",
            "Volumen: 100ml",
            "Familia olfativa: Oriental Gourmand",
            "Notas de salida: Canela, Nuez moscada, Bergamota",
            "Notas de corazón: Dátiles, Praline, Tuberosa",
            "Notas de fondo: Vainilla, Tonka, Ámbar, Benzoin"
        ],
        categoria: "unisex"
    }
};

// Variables globales para la página de detalle
let productoActual = null;
let cantidadSeleccionada = 1;

// Función principal para cargar el producto desde la URL
function cargarProductoDesdeURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const productoId = urlParams.get('producto');
    
    if (!productoId || !productosDB[productoId]) {
        mostrarErrorProducto();
        return;
    }
    
    productoActual = productosDB[productoId];
    cargarDatosProducto(productoActual);
    cargarProductosRelacionados(productoActual.categoria, productoActual.id);
}

// Función para mostrar error si no se encuentra el producto
function mostrarErrorProducto() {
    document.querySelector('.detalle-producto').innerHTML = `
        <div class="error-producto">
            <h2>Producto no encontrado</h2>
            <p>Lo sentimos, el producto que buscas no existe o ha sido removido.</p>
            <a href="index.html#productos" class="btn-regreso">Volver a Productos</a>
        </div>
    `;
}

// Función para cargar todos los datos del producto en la página
function cargarDatosProducto(producto) {
    // Actualizar título de la página
    document.title = `${producto.nombre} - Perfumes AGAN`;
    
    // Actualizar breadcrumb
    document.getElementById('breadcrumb-producto').textContent = producto.nombre;
    
    // Cargar información básica
    document.getElementById('producto-nombre').textContent = producto.nombre;
    document.getElementById('producto-precio').textContent = `US$ ${producto.precio.toFixed(2)}`;
    document.getElementById('producto-descripcion-texto').textContent = producto.descripcion;
    
    // Cargar imágenes
    cargarImagenesProducto(producto.imagenes, producto.nombre);
    // Cargar detalles del producto
    cargarDetallesProducto(producto.detalles);
    
}

// Variables para el carrusel de detalle
let imagenActualDetalle = 0;
let imagenesDetalle = [];

// Función para cargar las imágenes del producto
function cargarImagenesProducto(imagenes, nombreProducto) {
    const contenedorCarrusel = document.querySelector('.carrusel-imagenes-detalle');
    const contenedorMiniaturas = document.getElementById('imagenes-miniatura');
    const contenedorIndicadores = document.getElementById('indicadores-detalle');
    
    // Guardar imágenes globalmente
    imagenesDetalle = imagenes;
    imagenActualDetalle = 0;
    
    // Limpiar contenedores
    contenedorCarrusel.innerHTML = '';
    contenedorMiniaturas.innerHTML = '';
    if (contenedorIndicadores) contenedorIndicadores.innerHTML = '';
    
    // Crear imágenes del carrusel
    imagenes.forEach((imagen, index) => {
        const imagenDiv = document.createElement('div');
        imagenDiv.className = `imagen-producto-detalle ${index === 0 ? 'activa' : ''}`;
        imagenDiv.innerHTML = `<img src="${imagen}" alt="${nombreProducto} - Vista ${index + 1}" loading="lazy">`;
        contenedorCarrusel.appendChild(imagenDiv);
        
        // Ya no se crean indicadores (puntos). Si en el futuro se requiere, verificar que contenedorIndicadores exista antes de usarlo.
        
        // Crear miniaturas
        const miniatura = document.createElement('div');
        miniatura.className = `miniatura ${index === 0 ? 'activa' : ''}`;
        miniatura.innerHTML = `<img src="${imagen}" alt="${nombreProducto} - Vista ${index + 1}" loading="lazy">`;
        miniatura.addEventListener('click', () => irAImagenDetalle(index));
        contenedorMiniaturas.appendChild(miniatura);
    });
    
}

// Funciones del carrusel de detalle
function cambiarImagenDetalle(direccion) {
    if (imagenesDetalle.length === 0) return;
    
    const imagenes = document.querySelectorAll('.imagen-producto-detalle');
    const indicadores = document.querySelectorAll('.indicador-detalle');
    const miniaturas = document.querySelectorAll('.miniatura');
    
    // Remover clase activa actual
    imagenes[imagenActualDetalle].classList.remove('activa');
    if (indicadores && indicadores.length && indicadores[imagenActualDetalle]) {
        indicadores[imagenActualDetalle].classList.remove('activo');
    }
    if (miniaturas && miniaturas.length && miniaturas[imagenActualDetalle]) {
        miniaturas[imagenActualDetalle].classList.remove('activa');
    }
    
    // Calcular nueva imagen
    imagenActualDetalle += direccion;
    
    // Ciclo infinito
    if (imagenActualDetalle >= imagenesDetalle.length) imagenActualDetalle = 0;
    if (imagenActualDetalle < 0) imagenActualDetalle = imagenesDetalle.length - 1;
    
    // Activar nueva imagen
    imagenes[imagenActualDetalle].classList.add('activa');
    if (indicadores && indicadores.length && indicadores[imagenActualDetalle]) {
        indicadores[imagenActualDetalle].classList.add('activo');
    }
    if (miniaturas && miniaturas.length && miniaturas[imagenActualDetalle]) {
        miniaturas[imagenActualDetalle].classList.add('activa');
    }
}

function irAImagenDetalle(indice) {
    if (imagenesDetalle.length === 0) return;
    
    const imagenes = document.querySelectorAll('.imagen-producto-detalle');
    const indicadores = document.querySelectorAll('.indicador-detalle');
    const miniaturas = document.querySelectorAll('.miniatura');
    
    // Remover clases activas
    if (imagenes[imagenActualDetalle]) {
        imagenes[imagenActualDetalle].classList.remove('activa');
    }
    if (indicadores && indicadores.length && indicadores[imagenActualDetalle]) {
        indicadores[imagenActualDetalle].classList.remove('activo');
    }
    if (miniaturas && miniaturas.length && miniaturas[imagenActualDetalle]) {
        miniaturas[imagenActualDetalle].classList.remove('activa');
    }
    
    // Actualizar índice
    imagenActualDetalle = indice;
    
    // Activar nueva imagen
    if (imagenes[imagenActualDetalle]) {
        imagenes[imagenActualDetalle].classList.add('activa');
    }
    if (indicadores && indicadores.length && indicadores[imagenActualDetalle]) {
        indicadores[imagenActualDetalle].classList.add('activo');
    }
    if (miniaturas && miniaturas.length && miniaturas[imagenActualDetalle]) {
        miniaturas[imagenActualDetalle].classList.add('activa');
    }
}

// Función para cargar los detalles del producto
function cargarDetallesProducto(detalles) {
    const listaDetalles = document.getElementById('producto-detalles-lista');
    listaDetalles.innerHTML = '';
    
    detalles.forEach(detalle => {
        const li = document.createElement('li');
        li.textContent = detalle;
        listaDetalles.appendChild(li);
    });
}

// Función para cargar productos relacionados
function cargarProductosRelacionados(categoria, productoActualId) {
    const contenedorRelacionados = document.getElementById('productos-relacionados-grid');
    contenedorRelacionados.innerHTML = '';
    
    // Filtrar productos de la misma categoría, excluyendo el actual
    const productosRelacionados = Object.values(productosDB)
        .filter(producto => producto.categoria === categoria && producto.id !== productoActualId)
        .slice(0, 3); // Mostrar máximo 3 productos relacionados
    
    if (productosRelacionados.length === 0) {
        document.querySelector('.productos-relacionados').style.display = 'none';
        return;
    }
    
    productosRelacionados.forEach(producto => {
        const productoCard = document.createElement('div');
        productoCard.className = 'producto-relacionado-card';
        productoCard.innerHTML = `
            <div class="producto-relacionado-imagen">
                <img src="${producto.imagenes[0]}" alt="${producto.nombre}" loading="lazy">
            </div>
            <div class="producto-relacionado-info">
                <h4>${producto.nombre}</h4>
                <p class="precio">US$ ${producto.precio.toFixed(2)}</p>
            </div>
        `;
        
        // Hacer que toda la tarjeta sea clickeable
        productoCard.addEventListener('click', () => {
            window.location.href = `detalle.html?producto=${producto.id}`;
        });
        contenedorRelacionados.appendChild(productoCard);
    });
}

// Funciones para el control de cantidad
function cambiarCantidad(cambio) {
    const inputCantidad = document.getElementById('cantidad');
    let nuevaCantidad = parseInt(inputCantidad.value) + cambio;
    
    // Validar límites
    if (nuevaCantidad < 1) nuevaCantidad = 1;
    if (nuevaCantidad > 10) nuevaCantidad = 10;
    
    inputCantidad.value = nuevaCantidad;
    cantidadSeleccionada = nuevaCantidad;
}

// Función para agregar al carrito desde la página de detalle
function agregarAlCarritoDetalle() {
    if (!productoActual) return;
    
    const cantidad = parseInt(document.getElementById('cantidad').value);
    
    // Agregar múltiples veces según la cantidad seleccionada
    for (let i = 0; i < cantidad; i++) {
        comprarProducto(productoActual.nombre);
    }
    
    // Mostrar notificación personalizada
    mostrarNotificacion(`${cantidad} x ${productoActual.nombre} agregado${cantidad > 1 ? 's' : ''} al carrito!`);
    
    // Efecto visual en el botón
    const boton = document.querySelector('.btn-agregar-carrito');
    boton.style.transform = 'scale(0.95)';
    boton.textContent = '¡Agregado!';
    
    setTimeout(() => {
        boton.style.transform = 'scale(1)';
        boton.textContent = 'Agregar al Carrito';
    }, 1000);
}

// Función para comprar ahora
function comprarAhora() {
    if (!productoActual) return;
    
    agregarAlCarritoDetalle();
    
    // Simular redirección a checkout
    setTimeout(() => {
        mostrarNotificacion('Redirigiendo al proceso de compra...');
        // Aquí podrías redirigir a una página de checkout
        // window.location.href = 'checkout.html';
    }, 1500);
}

// Función para actualizar el precio total basado en la cantidad
function actualizarPrecioTotal() {
    if (!productoActual) return;
    
    const cantidad = parseInt(document.getElementById('cantidad').value);
    const precioTotal = productoActual.precio * cantidad;
    
    // Si quieres mostrar el precio total, puedes agregarlo al HTML
    const elementoPrecio = document.getElementById('producto-precio');
    if (cantidad > 1) {
        elementoPrecio.innerHTML = `
            <span class="precio-unitario">US$ ${productoActual.precio.toFixed(2)} c/u</span>
            <span class="precio-total">Total: US$ ${precioTotal.toFixed(2)}</span>
        `;
    } else {
        elementoPrecio.textContent = `US$ ${productoActual.precio.toFixed(2)}`;
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Cargar producto al cargar la página
    cargarProductoDesdeURL();
    
    // Listener para cambios en la cantidad
    const inputCantidad = document.getElementById('cantidad');
    if (inputCantidad) {
        inputCantidad.addEventListener('change', function() {
            cantidadSeleccionada = parseInt(this.value);
            actualizarPrecioTotal();
        });
    }
    
    // Agregar efecto de zoom a la imagen principal
    const imagenPrincipal = document.getElementById('imagen-principal');
    if (imagenPrincipal) {
        imagenPrincipal.addEventListener('click', function() {
            this.classList.toggle('zoom-activo');
        });
    }
});

// Función para obtener información del producto por ID (útil para otras funciones)
function obtenerProductoPorId(id) {
    return productosDB[id] || null;
}

// Función para obtener todos los productos (útil para búsquedas)
function obtenerTodosLosProductos() {
    return Object.values(productosDB);
}

// Exportar funciones para uso en otros archivos
if (typeof window !== 'undefined') {
    window.DetalleProducto = {
        cargarProductoDesdeURL,
        obtenerProductoPorId,
        obtenerTodosLosProductos,
        cambiarCantidad,
        agregarAlCarritoDetalle,
        comprarAhora
    };
}
