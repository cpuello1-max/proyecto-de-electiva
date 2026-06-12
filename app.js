const productos = [
    {name: 'Carne Llanera', precio: 20, img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800'},
    {name: 'Costilla BBQ', precio: 25, img: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=800'},
    {name: 'Hamburguesa Highland', precio: 15, img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800'},
    {name: 'Papas Francesas', precio: 5, img: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=800'},
    {name: 'Limonada Llanera', precio: 4, img: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=800'},
    {name: 'Cheesecake Regional', precio: 8, img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800'}
];

let carrito = [];
let score = 0;

function render() {
    const contenedor = document.getElementById('productos');
    if (!contenedor) return;
    
    contenedor.innerHTML = ''; 
    productos.forEach((p, i) => {
        contenedor.innerHTML += `
        <div class='card'>
            <img src='${p.img}' alt='${p.name}'>
            <h3>${p.name}</h3>
            <p>$${p.precio}.00</p>
            <div style="display: flex; gap: 10px;">
                <button onclick='agregar(${i})' style="flex:1;">Agregar</button>
                <button onclick='detalle(${i})' style="background:#ddd; color:#333;">Info</button>
            </div>
        </div>`;
    });
}

function agregar(i) {
    carrito.push(productos[i]);
    actualizar();
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizar();
}

function actualizar() {
    const lista = document.getElementById('lista');
    if (!lista) return;
    
    lista.innerHTML = '';
    let subtotal = 0;
    
    carrito.forEach((item, index) => {
        subtotal += item.precio;
        lista.innerHTML += `<li>${item.name} - $${item.precio} <span onclick="eliminarDelCarrito(${index})" style="color:red; cursor:pointer; margin-left:10px;">❌</span></li>`;
    });
    
    let iva = subtotal * 0.19;
    let total = subtotal + iva;

    document.getElementById('subtotal').innerText = 'Subtotal: $' + subtotal.toFixed(2);
    document.getElementById('iva').innerText = 'IVA (19%): $' + iva.toFixed(2);
    document.getElementById('total').innerText = 'TOTAL: $' + total.toFixed(2);
}

function detalle(i) {
    alert(`${productos[i].name}\nPrecio: $${productos[i].precio}\nEspecialidad premium de la casa Rancho Llanero.`);
}

function vaciar() {
    carrito = [];
    actualizar();
}

function pagar() {
    if (carrito.length === 0) {
        alert("El carrito está vacío. Agrega productos antes de procesar el pago.");
        return;
    }

    let resumen = "Factura de Compra - Rancho Llanero\n";
    resumen += "--------------------------------------\n";
    
    let subtotal = 0;
    carrito.forEach((item, index) => {
        resumen += `${index + 1}. ${item.name} ($${item.precio})\n`;
        subtotal += item.precio;
    });

    let iva = subtotal * 0.19;
    let total = subtotal + iva;

    resumen += "--------------------------------------\n";
    resumen += `Subtotal: $${subtotal.toFixed(2)}\n`;
    resumen += `IVA (19%): $${iva.toFixed(2)}\n`;
    resumen += `Total Pagado: $${total.toFixed(2)}\n`;
    resumen += "--------------------------------------\n";
    resumen += "¡Gracias por tu compra! Tu pedido está en cocina.";

    alert(resumen);
    vaciar();
}

function realizarReserva(event) {
    event.preventDefault();
    const nombre = document.getElementById('resNombre').value;
    const fecha = document.getElementById('resFecha').value;
    const hora = document.getElementById('resHora').value;
    const personas = document.getElementById('resPersonas').value;
    
    alert(`Reserva Confirmada\nNombre: ${nombre}\nFecha: ${fecha}\nHora: ${hora}\nPersonas: ${personas}`);
    document.getElementById('reservationForm').reset();
}
function toggleTheme() {
    const body = document.body;
    if (body.classList.contains('dark-theme')) {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
    } else {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
    }
}
function jugar() {
    score++;
    document.getElementById('score').innerText = score;

    const btn = document.getElementById('cowBtn');
    btn.style.transform = `scale(1.2) rotate(${Math.random() * 40 - 20}deg)`;
    
    setTimeout(() => { 
        btn.style.transform = 'scale(1)'; 
    }, 100);
}
document.body.classList.add('light-theme'); 
render();
actualizar();