// Base de datos para la información de los Pop-ups
// Base de datos para la información de los Pop-ups (Validada con Manual LUZ)
const modalData = {
    "carac-1": {
        title: "Singularidad en Ingeniería",
        text: "Incluso si se construye un software o un edificio similar a uno anterior, las condiciones del terreno, el hardware o los requisitos del cliente siempre exigirán soluciones a la medida, haciendo al proyecto irrepetible."
    },
    "carac-2": {
        title: "Interdependencia",
        text: "La fase de diseño arquitectónico de una base de datos debe concluir antes de que comience la codificación. Estas dependencias estructuran la 'ruta crítica' del proyecto."
    },
    "carac-3": {
        title: "Ciclo de Vida",
        text: "Todo proyecto nace (concepción), se planifica (diseño y viabilidad), se ejecuta (construcción), se monitorea para evitar desviaciones y finalmente se cierra formalmente."
    },
    "carac-4": {
        title: "Multidisciplinariedad",
        text: "Un proyecto exitoso no solo necesita ingenieros programando o diseñando circuitos; requiere analistas de calidad, gestores financieros y expertos en normativas legales trabajando en sincronía."
    }
};

// Capturamos los elementos del DOM (HTML)
const modal = document.getElementById('info-modal');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const closeModalBtn = document.getElementById('close-modal');
const popupTriggers = document.querySelectorAll('.popup-trigger');

// Lógica para abrir el modal al hacer clic en "Ver más"
popupTriggers.forEach(button => {
    button.addEventListener('click', () => {
        // Obtenemos el identificador único del botón
        const infoKey = button.getAttribute('data-info');
        
        // Si el identificador existe en nuestros datos, actualizamos y mostramos el modal
        if (modalData[infoKey]) {
            modalTitle.textContent = modalData[infoKey].title;
            modalText.textContent = modalData[infoKey].text;
            modal.classList.remove('hidden');
        }
    });
});


closeModalBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
});


window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.classList.add('hidden');
    }
});


// Lógica definitiva para la navegación por pestañas
// Lógica definitiva para la navegación por pestañas (Metodología de Proyectos)
const tabBtns = document.querySelectorAll('.tab-btn');
const secDefinicion = document.getElementById('sec-definicion');
const secCaracteristicas = document.getElementById('sec-caracteristicas');
const secElementos = document.getElementById('sec-elementos');
const secVentajas = document.getElementById('sec-ventajas');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Ocultamos todas
        secDefinicion.classList.add('hidden');
        secCaracteristicas.classList.add('hidden');
        secElementos.classList.add('hidden');
        secVentajas.classList.add('hidden');
        
        // Mostramos la correcta
        if (btn.id === 'btn-definicion') {
            secDefinicion.classList.remove('hidden');
        } else if (btn.id === 'btn-caracteristicas') {
            secCaracteristicas.classList.remove('hidden');
        } else if (btn.id === 'btn-elementos') {
            secElementos.classList.remove('hidden');
        } else if (btn.id === 'btn-ventajas') {
            secVentajas.classList.remove('hidden');
        }
    });
});


// Lógica para el Modal de Fuentes Bibliográficas
const btnFuentes = document.getElementById('btn-fuentes');
const modalFuentes = document.getElementById('fuentes-modal');
const closeFuentesBtn = document.getElementById('close-fuentes');

// Abrir modal de fuentes
btnFuentes.addEventListener('click', () => {
    modalFuentes.classList.remove('hidden');
});

// Cerrar modal con la "X"
closeFuentesBtn.addEventListener('click', () => {
    modalFuentes.classList.add('hidden');
});

// Cerrar modal de fuentes al hacer clic fuera de la caja
window.addEventListener('click', (event) => {
    if (event.target === modalFuentes) {
        modalFuentes.classList.add('hidden');
    }
});