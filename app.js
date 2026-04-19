let productos = JSON.parse(localStorage.getItem("productos")) || [
  { nombre: "Pan", precio: 10, cantidad: 12 },
  { nombre: "Leche", precio: 25, cantidad: 21 },
  { nombre: "Galletas", precio: 18, cantidad: 9 }
];

let carrito = [];
let historial = JSON.parse(localStorage.getItem("historial")) || [];

function mostrar(p) {
  document.querySelectorAll('.pantalla').forEach(x => x.style.display = 'none');
  document.getElementById(p).style.display = 'block';
  actualizarTodo();
}

function guardar() {
  localStorage.setItem("productos", JSON.stringify(productos));
  localStorage.setItem("historial", JSON.stringify(historial));
}

function mostrarAlerta(msg, tipo="success") {
  let a = document.getElementById("alerta");
  a.textContent = msg;
  a.className = "alerta " + tipo;
  a.style.display = "block";
  setTimeout(()=>a.style.display="none",2000);
}

// PRODUCTOS
function agregarProducto() {
  let nombre = document.getElementById('nombre').value;
  let precio = parseFloat(document.getElementById('precio').value.replace("$",""));
  let cantidad = parseInt(document.getElementById('cantidad').value);

  if (!nombre || isNaN(precio) || isNaN(cantidad)) {
    mostrarAlerta("Completa los campos","error");
    return;
  }

  productos.push({ nombre, precio, cantidad });
  guardar();
  mostrarAlerta("Producto agregado");
  actualizarTodo();
}

function mostrarProductos() {
  let lista = document.getElementById('listaProductos');
  lista.innerHTML = "";
  productos.forEach((p,i)=>{
    let li = document.createElement("li");
    li.innerHTML = `${p.nombre} - $${p.precio} - ${p.cantidad}
    <button onclick="productos.splice(${i},1);guardar();actualizarTodo()">❌</button>`;
    lista.appendChild(li);
  });
}

// INVENTARIO
function mostrarInventario() {
  let lista = document.getElementById('listaInventario');
  lista.innerHTML="";
  productos.forEach(p=>{
    let estado = p.cantidad<=5?"⚠ Bajo":"OK";
    let li=document.createElement("li");
    li.textContent=`${p.nombre} - ${p.cantidad} - ${estado}`;
    lista.appendChild(li);
  });
}

// VENTAS
function mostrarVentas() {
  let lista=document.getElementById('listaVentas');
  lista.innerHTML="";
  productos.forEach((p,i)=>{
    let li=document.createElement("li");
    li.innerHTML=`${p.nombre} - $${p.precio}
    <button onclick="agregarCarrito(${i})">+</button>`;
    lista.appendChild(li);
  });
}

function agregarCarrito(i){
  carrito.push(productos[i]);
  actualizarCarrito();
}

function actualizarCarrito(){
  let lista=document.getElementById('carrito');
  let total=0;
  lista.innerHTML="";
  carrito.forEach(p=>{
    let li=document.createElement("li");
    li.textContent=`${p.nombre} - $${p.precio}`;
    lista.appendChild(li);
    total+=p.precio;
  });
  document.getElementById('total').textContent="Total: $"+total;
}

function finalizarVenta(){
  if(carrito.length==0){
    mostrarAlerta("Carrito vacío","error");
    return;
  }

  let total=carrito.reduce((s,p)=>s+p.precio,0);

  carrito.forEach(c=>{
    let prod=productos.find(p=>p.nombre===c.nombre);
    if(prod) prod.cantidad--;
  });

  historial.push({fecha:new Date().toLocaleDateString(),total});
  guardar();

  let contenido="";
  carrito.forEach(p=>{
    contenido+=`<p>${p.nombre} - $${p.precio}</p>`;
  });
  contenido+=`<hr><b>Total: $${total}</b>`;

  document.getElementById("ticketContenido").innerHTML=contenido;
  document.getElementById("ticket").style.display="block";

  carrito=[];
  actualizarTodo();
  mostrarAlerta("Venta realizada");
}

// OTROS
function actualizarResumen(){
  let total=productos.reduce((s,p)=>s+p.cantidad,0);
  let alertas=productos.filter(p=>p.cantidad<=5).length;
  document.getElementById('stockTotal').textContent="Stock total: "+total;
  document.getElementById('alertas').textContent="Alertas: "+alertas;
}

function actualizarTodo(){
  mostrarProductos();
  mostrarInventario();
  mostrarVentas();
  actualizarResumen();
}

actualizarTodo();
mostrar('principal');