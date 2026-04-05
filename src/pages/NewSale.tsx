import React, { useEffect, useState } from "react";
import { getProducts, createSale } from "../services/mockService";
import { Producto } from "../types";
import { useNavigate } from "react-router-dom";

export default function NewSale() {
  const [products, setProducts] = useState<Producto[]>([]);
  const [productId, setProductId] = useState("");
  const [variantId, setVariantId] = useState("");
  const [cantidad, setCantidad] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  useEffect(() => {
    if (productId) {
      const p = products.find((p) => p.id === productId);
      setVariantId(p?.variantes[0]?.id || "");
    }
  }, [productId, products]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await createSale(productId, variantId, cantidad);
      navigate("/dashboard");
    } catch (err: any) {
      alert(err.message);
    }
  }

  return (
    <div>
      <div className="header">
        <h1>Nueva venta</h1>
      </div>
      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-col">
              <select
                className="input"
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
              >
                <option value="">Selecciona producto</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nombre}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-col">
              <select
                className="input"
                value={variantId}
                onChange={(e) => setVariantId(e.target.value)}
              >
                {products
                  .find((p) => p.id === productId)
                  ?.variantes.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.color} — {v.gramaje}
                    </option>
                  ))}
              </select>
            </div>
            <div style={{ width: 120 }}>
              <input
                className="input"
                type="number"
                min={1}
                value={cantidad}
                onChange={(e) => setCantidad(Number(e.target.value))}
              />
            </div>
          </div>
          <div style={{ marginTop: 12 }}>
            <button className="btn" type="submit">
              Registrar venta
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
