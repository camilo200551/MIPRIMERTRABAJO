// Código para el catálogo de productos
document.addEventListener('DOMContentLoaded', () => {
    
    // **IMPORTANTE**: Define aquí tu número de WhatsApp para redirigir las compras
    const WHATSAPP_NUMBER = '573000000000'; 

    // Datos de los productos
    const products = [
        {
            sku: 'PB-POLO-001',
            name: 'Polo Piqué Clásico',
            description: 'El icónico polo de piqué de algodón con el bordado del logo de la firma. Corte slim para un look moderno y elegante.',
            price: 95.00,
            image: 'https://placehold.co/400x500/0f172a/ffffff?text=POLO%20CL%C3%81SICO',
            alt: 'Polo Clásico Negro'
        },
        {
            sku: 'PB-TSHIRT-002',
            name: 'Camiseta Gráfica Neón',
            description: 'Camiseta de algodón suave con un audaz diseño gráfico en la espalda. Edición limitada de la colección "NYC Pop".',
            price: 55.00,
            image: 'https://placehold.co/400x500/1e293b/ffffff?text=CAMISETA%20NE%C3%93N',
            alt: 'Camiseta Gráfica Morada'
        },
        {
            sku: 'PB-HOODIE-003',
            name: 'Sudadera con Capucha Luxe',
            description: 'Sudadera de felpa premium, extremadamente suave, con ajuste relajado y detalles metálicos de lujo. Confort sin igual.',
            price: 150.00,
            image: 'https://placehold.co/400x500/000000/ffffff?text=SUDADERA%20LUXE',
            alt: 'Sudadera Negra con Capucha'
        },
        {
            sku: 'PB-CAP-004',
            name: 'Gorra Logo Bordado 3D',
            description: 'Gorra de béisbol de seis paneles en sarga de algodón, con el conejo bordado en 3D en color contrastante. Must-have de la temporada.',
            price: 40.00,
            image: 'https://placehold.co/400x500/44403c/ffffff?text=GORRA%203D',
            alt: 'Gorra Gris Logo 3D'
        },
        {
            sku: 'PB-SWIM-005',
            name: 'Traje de Baño Print',
            description: 'Bermuda de baño con estampado de alta densidad. Secado rápido y forro interior de malla. Ideal para el verano.',
            price: 85.00,
            image: 'https://placehold.co/400x500/065f46/ffffff?text=TRAJE%20DE%20BA%C3%91O',
            alt: 'Traje de Baño Verde'
        },
        {
            sku: 'PB-JACKET-006',
            name: 'Chaqueta Deportiva Tech',
            description: 'Chaqueta ligera con tecnología de resistencia al agua. Bolsillos con cremallera termosellada para mayor funcionalidad.',
            price: 180.00,
            image: 'https://placehold.co/400x500/3730a3/ffffff?text=CHAQUETA%20TECH',
            alt: 'Chaqueta Deportiva Azul'
        }
    ];

    const productGrid = document.getElementById('product-grid');

    // Función principal para crear y añadir la tarjeta de producto al DOM
    function renderProductCard(product) {
        // 1. URL Encoding del mensaje pre-llenado para WhatsApp
        const whatsappMessage = encodeURIComponent(
            `¡Hola! Me gustaría realizar una consulta sobre el producto "${product.name}" (SKU: ${product.sku}, Precio: $${product.price.toFixed(2)}).`
        );
        
        // 2. Creación del enlace completo de WhatsApp
        const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

        // 3. Estructura HTML de la tarjeta
        const cardHtml = `
            <div class="product-card bg-gray-900 p-6 flex flex-col justify-between border border-gray-800">
                <!-- Imagen del Producto -->
                <div class="mb-5 overflow-hidden rounded-lg">
                    <img 
                        src="${product.image}" 
                        alt="${product.alt}" 
                        class="w-full h-auto object-cover rounded-lg transform hover:scale-105 transition duration-500"
                        onerror="this.onerror=null;this.src='https://placehold.co/400x500/4b5563/ffffff?text=IMAGEN%20NO%20DISPONIBLE';"
                    >
                </div>
                
                <!-- Contenido y Descripción -->
                <div>
                    <h4 class="text-2xl font-bold mb-2 text-white">${product.name}</h4>
                    <p class="text-3xl font-extrabold mb-4 text-green-500">$${product.price.toFixed(2)}</p>
                    <p class="text-base text-gray-400 mb-5">${product.description}</p>
                    <!-- SKU para referencia interna -->
                    <p class="text-xs text-gray-600 mb-4">SKU: ${product.sku}</p>
                </div>

                <!-- Botón de Compra por WhatsApp -->
                <a 
                    href="${whatsappLink}" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    class="w-full bg-green-600 hover:bg-green-700 text-white font-extrabold py-3 px-4 rounded-full text-center transition duration-300 transform hover:shadow-lg hover:shadow-green-800/50"
                >
                    ¡COMPRAR AHORA! (WhatsApp)
                </a>
            </div>
        `;

        productGrid.innerHTML += cardHtml;
    }

    // Renderiza todos los productos
    products.forEach(renderProductCard);

});