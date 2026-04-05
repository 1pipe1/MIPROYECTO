import React from "react";
import { Producto } from "../types";
import { Link } from "react-router-dom";

export default function ProductCard({ product }: { product: Producto }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="product"
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <img src="https://via.placeholder.com/64" alt="" />
      <div className="meta">
        <div>
          <strong>{product.nombre}</strong>
        </div>
        <div className="small">
          SKU: {product.sku} • {product.variantes[0]?.color} •{" "}
          {product.variantes[0]?.gramaje} • Stock:{" "}
          {product.variantes.reduce((s, v) => s + v.stock, 0)}
        </div>
      </div>
      <div className="small">${product.precio_venta.toFixed(2)}</div>
    </Link>
  );
}
