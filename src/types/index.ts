export type Role = "admin" | "vendedor";

export interface Variante {
  id: string;
  color: string;
  gramaje: string;
  talla?: string;
  stock: number;
}

export interface Producto {
  id: string;
  nombre: string;
  sku: string;
  variantes: Variante[];
  precio_venta: number;
  precio_compra?: number;
}

export interface Venta {
  id: string;
  productoId: string;
  varianteId: string;
  cantidad: number;
  total: number;
  fecha: string; // ISO
  usuarioId?: string;
}
