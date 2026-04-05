# Modelo de datos (Firestore) - propuesta inicial

Colecciones propuestas:

- `productos` (documento por producto)
  - id: string
  - nombre: string
  - sku: string
  - variantes: array of {id, color, gramaje, talla?, stock}
  - precio_venta: number
  - precio_compra: number (opcional)
  - imagenUrl: string (opcional)

- `ventas`
  - id
  - productoId
  - varianteId
  - cantidad
  - total
  - fecha (timestamp)
  - usuarioId

- `users`
  - id
  - nombre
  - rol (admin|vendedor)

Índices: consultas por fecha para reportes (fecha), por producto para histórico.

Notas: Diseñar SKU consistente para combinar color+gramaje+talla.
