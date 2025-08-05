const menu = [
  { nombre: "Hamburguesa Clásica", precio: 15000 },
  { nombre: "Pizza Margarita", precio: 18000 },
  { nombre: "Ensalada César", precio: 12000 },
];

const lista = document.getElementById("lista-menu");

menu.forEach((item) => {
  const li = document.createElement("li");
  li.textContent = `${item.nombre} - $${item.precio}`;
  lista.appendChild(li);
});
