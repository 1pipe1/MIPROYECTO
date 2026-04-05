import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/mockService";
import { Producto } from "../types";

export default function Inventory() {
  const [products, setProducts] = useState<Producto[]>([]);
  useEffect(() => {
    getProducts().then(setProducts);
  }, []);
  return (
    <div>
      <div className="header">
        <h1>Inventario</h1>
      </div>
      <div className="card">
        <input className="input" placeholder="Buscar producto..." />
      </div>
      <div style={{ marginTop: 12 }}>
        <div className="list">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
