function crearProducto() {
fetch('http://localhost:3000/api/products', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({
nombre: nombre.value,
categoria: categoria.value,
stock: stock.value,
precio: precio.value
})
}).then(() => alert('Producto creado'));
}