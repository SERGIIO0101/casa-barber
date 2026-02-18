/**
 * Lógica de Negocio - Casa Barber
 * Desarrollado por: GOLDEN
 */

let servicioSeleccionado = "";
let precioSeleccionado = "";
const modalAgendamiento = new bootstrap.Modal(document.getElementById('bookingModal'));

/**
 * Captura el servicio y prepara el modal
 */
function selectService(nombre, precio) {
    servicioSeleccionado = nombre;
    precioSeleccionado = precio;
    
    // Actualizar los textos dentro del modal de forma dinámica
    const display = document.getElementById('displayService');
    if (display) {
        display.innerText = `${nombre.toUpperCase()} — $${precio.toLocaleString()}`;
    }
    
    // Limpiar campos por si hubo un intento previo
    document.getElementById('clientName').value = "";
    
    // Bloquear fechas pasadas en el calendario
    const fechaInput = document.getElementById('bookingDate');
    const hoy = new Date().toISOString().split('T')[0];
    fechaInput.setAttribute('min', hoy);

    modalAgendamiento.show();
}

/**
 * Procesa la reserva y genera la experiencia de Ticket Digital
 */
function completeBooking() {
    const nombre = document.getElementById('clientName').value;
    const fecha = document.getElementById('bookingDate').value;
    const hora = document.getElementById('bookingTime').value;

    // Validación de campos vacíos
    if (!nombre || !fecha || !hora) {
        alert("Por favor, completa todos los campos para agendar tu cita.");
        return;
    }

    // Efecto visual en el botón para simular procesamiento
    const btn = document.querySelector('.btn-confirm-lux');
    const textoOriginal = btn.innerText;
    btn.innerText = "PROCESANDO RESERVA...";
    btn.disabled = true;

    // Simulación de respuesta del servidor (1.5 segundos)
    setTimeout(() => {
        const modalBody = document.querySelector('.modal-body');
        
        // Transformación dinámica del modal a Ticket de Lujo
        modalBody.innerHTML = `
            <div class="ticket-animation p-4 text-center">
                <div class="ticket-header mb-4">
                    <img src="logo.png" style="width: 80px; filter: grayscale(1); margin-bottom: 15px;">
                    <h4 class="oswald" style="letter-spacing: 2px;">CITA CONFIRMADA</h4>
                    <div style="width: 40px; height: 2px; background: #c5a059; margin: 10px auto;"></div>
                </div>
                
                <div class="ticket-details text-start mb-4" style="font-size: 0.9rem; line-height: 2;">
                    <div class="d-flex justify-content-between border-bottom py-2">
                        <span class="text-muted">CLIENTE:</span>
                        <span class="fw-bold">${nombre.toUpperCase()}</span>
                    </div>
                    <div class="d-flex justify-content-between border-bottom py-2">
                        <span class="text-muted">SERVICIO:</span>
                        <span class="fw-bold">${servicioSeleccionado}</span>
                    </div>
                    <div class="d-flex justify-content-between border-bottom py-2">
                        <span class="text-muted">FECHA:</span>
                        <span class="fw-bold">${fecha}</span>
                    </div>
                    <div class="d-flex justify-content-between border-bottom py-2">
                        <span class="text-muted">HORA:</span>
                        <span class="fw-bold">${hora}</span>
                    </div>
                </div>

                <div class="ticket-footer">
                    <p class="small text-muted mb-4">Muestra esta pantalla al llegar al estudio.</p>
                    <button class="btn btn-dark w-100 py-3" onclick="location.reload()" style="border-radius: 0; letter-spacing: 2px; font-family: 'Oswald';">FINALIZAR</button>
                </div>
            </div>
        `;
        
        console.log("Reserva Exitosa - Registro Interno Golden:", {
            cliente: nombre,
            servicio: servicioSeleccionado,
            fecha: fecha,
            hora: hora,
            timestamp: new Date().toISOString()
        });

    }, 1500);
}

// Escuchar si se cierra el modal para resetear el botón (opcional)
document.getElementById('bookingModal').addEventListener('hidden.bs.modal', function () {
    const btn = document.querySelector('.btn-confirm-lux');
    if (btn) {
        btn.innerText = "CONFIRMAR AGENDAMIENTO";
        btn.disabled = false;
    }
});