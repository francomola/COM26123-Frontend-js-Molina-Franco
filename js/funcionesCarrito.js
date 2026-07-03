import { guardarCarrito, obtenerCarrito, vaciarCarritoStorage } from "./storage.js";
import { actualizarContador, mostrarMensaje } from "./ui.js";

export const agregarAlCarrito = (producto) => {
  const carrito = obtenerCarrito();
  carrito.push(producto);
  guardarCarrito(carrito);
  actualizarContador(carrito);
  mostrarMensaje("Se agrego el producto");
};

export const eliminarProducto = (posicion) => {
  const carrito = obtenerCarrito();
  carrito.splice(posicion, 1);
  guardarCarrito(carrito);
  actualizarContador(carrito);
  mostrarMensaje("Se elimino el producto");
};

export const vaciarCarrito = () => {
  vaciarCarritoStorage();
  actualizarContador([]);
  mostrarMensaje("Se vacio el carrito");
};
