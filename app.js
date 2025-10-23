// ======================= app.js =======================

/** Lógica para el botón flotante de WhatsApp */
document.addEventListener('DOMContentLoaded', () => {
    const whatsappBtn = document.querySelector('.whatsapp-float');
    
    if (whatsappBtn) {
        // Función para alternar la clase 'show'
        const toggleWhatsappButton = () => {
            // Muestra el botón cuando el usuario ha hecho scroll más allá de 200px
            if (window.scrollY > 200) {
                whatsappBtn.classList.add('show');
            } else {
                whatsappBtn.classList.remove('show');
            }
        };

        // Escuchar el evento scroll
        window.addEventListener('scroll', toggleWhatsappButton);

        // Ejecutar al cargar la página en caso de que ya haya scroll
        toggleWhatsappButton();
    }

    // NOTA: La lógica anterior de cálculo de pedidos fue eliminada
    // porque dependía de elementos y funciones que no estaban completas 
    // o eran maquetas (ej: formPedido, outNombre, etc.).
});