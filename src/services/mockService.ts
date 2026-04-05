import { Producto, Venta } from "../types";

let productos: Producto[] = [
  {
    id: "p1",
    nombre: "Camisa básica",
    sku: "CAM-001",
    variantes: [
      { id: "v1", color: "Azul", gramaje: "180g", stock: 12 },
      { id: "v2", color: "Blanco", gramaje: "220g", stock: 6 },
    ],
    precio_venta: 12,
  },
  {
    id: "p2",
    nombre: "Camisa premium",
    sku: "CAM-002",
    variantes: [{ id: "v3", color: "Negro", gramaje: "220g", stock: 4 }],
    precio_venta: 18,
  },
];

let ventas: Venta[] = [];

export async function getProducts() {
  return Promise.resolve(productos);
}

export async function getProductById(id: string) {
  const p = productos.find((x) => x.id === id);
  return Promise.resolve(p);
}

export async function createSale(
  productId: string,
  varianteId: string,
  cantidad: number,
  usuarioId?: string,
) {
  const producto = productos.find((p) => p.id === productId);
  if (!producto) throw new Error("Producto no encontrado");
  const variante = producto.variantes.find((v) => v.id === varianteId);
  if (!variante) throw new Error("Variante no encontrada");
  if (variante.stock < cantidad) throw new Error("Stock insuficiente");
  variante.stock -= cantidad;
  const total = producto.precio_venta * cantidad;
  const venta: Venta = {
    id: `s_${Date.now()}`,
    productoId: productId,
    varianteId,
    cantidad,
    total,
    fecha: new Date().toISOString(),
    usuarioId,
  };
  ventas.push(venta);
  return Promise.resolve(venta);
}

export async function getDashboardStats() {
  const today = new Date().toISOString().slice(0, 10);
  const ventasHoy = ventas.filter((v) => v.fecha.slice(0, 10) === today);
  const totalHoy = ventasHoy.reduce((s, a) => s + a.total, 0);
  const totalSemana = ventas.reduce((s, a) => s + a.total, 0);
  const top = productos
    .map((p) => ({
      nombre: p.nombre,
      unidades: ventas
        .filter((v) => v.productoId === p.id)
        .reduce((s, a) => s + a.cantidad, 0),
    }))
    .sort((a, b) => b.unidades - a.unidades)[0];
  return Promise.resolve({
    ventasHoy: ventasHoy.length,
    totalHoy,
    totalSemana,
    top,
  });
}
