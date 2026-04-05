import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../services/mockService";
import { Producto } from "../types";

export default function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState<Producto | undefined>();
  useEffect(() => {
    if (id) getProductById(id).then(setProduct);
  }, [id]);
  if (!product) return <div>Cargando...</div>;
  return (
    <div>
      <div className="header">
        <h1>Detalle producto</h1>
      </div>
      <div className="grid grid-3">
        <div className="card">
          <img
            src="https://via.placeholder.com/300x200"
            style={{ width: "100%", borderRadius: 6, objectFit: "cover" }}
            alt=""
          />
        </div>
        <div className="card">
          <h2>{product.nombre}</h2>
          <p className="small">SKU: {product.sku}</p>
          <p>Descripción breve del producto.</p>
          <div className="small">
            Precio venta: ${product.precio_venta.toFixed(2)}
          </div>
          <div style={{ marginTop: 12 }}>
            <strong>Variantes:</strong>
            <ul>
              {product.variantes.map((v) => (
                <li key={v.id}>
                  {v.color} — {v.gramaje} — Stock: {v.stock}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="card">
          <h3>Acciones</h3>
          <div style={{ display: "flex", gap: 8 }}>
            <Link className="btn" to="#">
              Editar
            </Link>
            <Link className="btn" to="#">
              Eliminar
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
