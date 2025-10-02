// Variables globales
let contadorCarrito = 0;

// Función para inicializar la página
document.addEventListener('DOMContentLoaded', function() {
    const path = window.location.pathname;
    const page = path.split("/").pop();
    
    actualizarContadorCarrito();
    
    switch(page) {
        case 'index.html':
        case '':
            inicializarInicio();
            break;
        case 'registro.html':
            inicializarRegistro();
            break;
        case 'quienes-somos.html':
            inicializarQuienesSomos();
            break;
        case 'catalogo.html':
            inicializarCatalogo();
            break;
        case 'carrito.html':
            inicializarCarrito();
            break;
        case 'busqueda.html':
            inicializarBusqueda();
            break;
    }
});

// Página Inicio
function inicializarInicio() {
    mostrarSaludo();
}

function mostrarSaludo() {
    const ahora = new Date();
    const hora = ahora.getHours();
    let saludo = '';
    
    if (hora < 12) {
        saludo = '¡Buenos días!';
    } else if (hora < 18) {
        saludo = '¡Buenas tardes!';
    } else {
        saludo = '¡Buenas noches!';
    }
    
    const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const fecha = ahora.toLocaleDateString('es-ES', opciones);
    
    document.getElementById('saludo').textContent = `${saludo} Hoy es ${fecha}`;
}

// Página Registro
function inicializarRegistro() {
    const checkboxTerminos = document.getElementById('terminos');
    const botonEnviar = document.getElementById('btn-enviar');
    
    botonEnviar.disabled = true;
    
    checkboxTerminos.addEventListener('change', function() {
        botonEnviar.disabled = !this.checked;
    });
    
    document.getElementById('formulario-registro').addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validarFormulario()) {
            alert('¡Registro exitoso! Bienvenido a nuestra tienda.');
            this.reset();
            botonEnviar.disabled = true;
        }
    });
}

function validarFormulario() {
    const campos = ['nombre', 'email', 'password', 'fecha-nacimiento', 'telefono'];
    
    for (let campo of campos) {
        const elemento = document.getElementById(campo);
        if (!elemento.value.trim()) {
            alert(`Por favor, completa el campo ${elemento.previousElementSibling.textContent}`);
            elemento.focus();
            return false;
        }
    }
    
    return true;
}

// Página Quiénes Somos
function inicializarQuienesSomos() {
    const botonVerMas = document.getElementById('btn-ver-mas');
    const infoAdicional = document.getElementById('info-adicional');
    
    botonVerMas.addEventListener('click', function() {
        if (infoAdicional.style.display === 'block') {
            infoAdicional.style.display = 'none';
            botonVerMas.textContent = 'Ver más';
        } else {
            infoAdicional.style.display = 'block';
            botonVerMas.textContent = 'Ver menos';
        }
    });
}

// Página Catálogo
function inicializarCatalogo() {
    const botonesAgregar = document.querySelectorAll('.btn-agregar');
    
    botonesAgregar.forEach(boton => {
        boton.addEventListener('click', function() {
            const producto = this.closest('.producto');
            const nombre = producto.querySelector('h3').textContent;
            
            contadorCarrito++;
            actualizarContadorCarrito();
            
            alert(`¡${nombre} agregado al carrito!`);
        });
    });
}

// Página Carrito
function inicializarCarrito() {
    const inputsCantidad = document.querySelectorAll('.cantidad-input');
    
    inputsCantidad.forEach(input => {
        input.addEventListener('change', calcularTotal);
    });
    
    calcularTotal();
}

function calcularTotal() {
    let total = 0;
    const filas = document.querySelectorAll('.tabla-carrito tbody tr');
    
    filas.forEach(fila => {
        const precio = parseFloat(fila.querySelector('.precio-producto').textContent.replace('$', ''));
        const cantidad = parseInt(fila.querySelector('.cantidad-input').value);
        const subtotal = precio * cantidad;
        
        fila.querySelector('.subtotal').textContent = `$${subtotal.toFixed(2)}`;
        total += subtotal;
    });
    
    document.getElementById('total-compra').textContent = total.toFixed(2);
}

// Página Búsqueda
function inicializarBusqueda() {
    const formularioBusqueda = document.getElementById('formulario-busqueda');
    const inputBusqueda = document.getElementById('input-busqueda');
    const resultados = document.getElementById('resultados-busqueda');
    
    formularioBusqueda.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const termino = inputBusqueda.value.trim();
        
        if (termino) {
            resultados.innerHTML = `
                <h2>Resultados para la búsqueda de "${termino}"</h2>
                <div class="catalogo">
                    <div class="producto">
                        <img src="https://via.placeholder.com/250" alt="Producto 1">
                        <div class="info-producto">
                            <h3>${termino} Modelo A</h3>
                            <p class="precio">$49.99</p>
                            <button class="btn-agregar">Agregar al carrito</button>
                        </div>
                    </div>
                    <div class="producto">
                        <img src="https://via.placeholder.com/250" alt="Producto 2">
                        <div class="info-producto">
                            <h3>${termino} Modelo B</h3>
                            <p class="precio">$79.99</p>
                            <button class="btn-agregar">Agregar al carrito</button>
                        </div>
                    </div>
                </div>
            `;
            
            const nuevosBotones = resultados.querySelectorAll('.btn-agregar');
            nuevosBotones.forEach(boton => {
                boton.addEventListener('click', function() {
                    const producto = this.closest('.producto');
                    const nombre = producto.querySelector('h3').textContent;
                    
                    contadorCarrito++;
                    actualizarContadorCarrito();
                    alert(`¡${nombre} agregado al carrito!`);
                });
            });
        } else {
            resultados.innerHTML = '<p>Por favor, ingresa un término de búsqueda.</p>';
        }
    });
}

// Función auxiliar
function actualizarContadorCarrito() {
    const contador = document.getElementById('contador-carrito');
    if (contador) {
        contador.textContent = contadorCarrito;
    }
}