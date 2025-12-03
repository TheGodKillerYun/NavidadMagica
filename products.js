// script.js - Carga los productos navideños desde productos.json
document.addEventListener('DOMContentLoaded', () => {
    // 1. Obtener referencias de los elementos del DOM
    const loadBtn = document.getElementById('loadBtn');
    const clearBtn = document.getElementById('clearBtn');
    // Adaptamos el ID del contenedor para que coincida con tu ejemplo
    const container = document.getElementById('cardsContainer'); 

    /**
     * Función que crea y retorna el elemento HTML Card de un producto.
     * @param {Object} producto - Objeto con datos del producto (nombre, descripcion, precio, imagen).
     * @returns {HTMLElement} El elemento div con la estructura de la tarjeta Bootstrap.
     */
    function createProductCard(producto) {
        // Usaremos la estructura de Card de Bootstrap ya que se implementó en productos.html
        const cardCol = document.createElement('div');
        cardCol.className = 'col'; // Necesario para el layout responsive de Bootstrap
        
        const cardHTML = `
            <div class="card h-100 producto-card">
                <img src="img/${producto.imagen}" class="card-img-top" alt="${producto.nombre}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${producto.nombre}</h5>
                    <p class="card-text">${producto.descripcion}</p>
                    <h6 class="mt-auto mb-2 text-success fw-bold">$${producto.precio.toFixed(2)} MXN</h6>
                    <button class="btn btn-danger btn-sm mt-2">Ver más / Comprar</button>
                </div>
            </div>
        `;

        cardCol.innerHTML = cardHTML;
        
        // Pequeña animación al aparecer
        cardCol.style.opacity = 0;
        setTimeout(() => { 
            cardCol.style.opacity = 1; 
            cardCol.style.transition = 'opacity .35s ease'; 
        }, 30);
        
        return cardCol;
    }

    // 2. Event Listener para Cargar Productos
    loadBtn && loadBtn.addEventListener('click', () => {
        // Limpiamos el contenedor antes de cargar para evitar duplicados si ya hay elementos
        container.innerHTML = ''; 

        fetch('products.json')
            .then(res => { 
                if (!res.ok) throw new Error('Error al cargar products.json: El archivo no existe o hay un problema de red.'); 
                return res.json(); 
            })
            .then(data => {
                data.forEach(producto => container.appendChild(createProductCard(producto)));
            })
            .catch(err => { 
                console.error(err); 
                container.innerHTML = `<div class="alert alert-warning col-12" role="alert">
                                        Error: No se pudieron cargar los productos. Revisa la consola para más detalles.
                                       </div>`;
            });
    });

    // 3. Event Listener para Limpiar Contenedor
    clearBtn && clearBtn.addEventListener('click', () => { 
        container.innerHTML = ''; 
    });
});