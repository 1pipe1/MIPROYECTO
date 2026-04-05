# Arquitectura del proyecto (visión general)

Capas:

- UI (React components)
- Application (state management, hooks)
- Data (servicios que exponen abstracción: mock y firebase)

Estructura de carpetas recomendada:

- public/
- src/components/
- src/pages/
- src/services/
- src/styles/
- src/types/

Modelo de datos (resumen):

- productos: { id, nombre, sku, variantes: [{color, gramaje, talla?, stock}], precio_venta, precio_compra }
- ventas: { id, productoId, variante, cantidad, total, fecha, usuarioId }
- usuarios: { id, nombre, rol }

Nota: Ver `docs/data_model.md` para el esquema completo.
