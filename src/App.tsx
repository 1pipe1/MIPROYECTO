import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Inventory from "./pages/Inventory";
import Product from "./pages/Product";
import NewSale from "./pages/NewSale";
import Dashboard from "./pages/Dashboard";
import "./styles/global.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <aside className="sidebar">
          <div className="brand">Inventarios</div>
          <nav className="nav">
            <Link to="/inventory" className="nav-link">
              Inventario
            </Link>
            <Link to="/new-sale" className="nav-link">
              Nueva venta
            </Link>
            <Link to="/dashboard" className="nav-link">
              Dashboard
            </Link>
          </nav>
        </aside>
        <div className="main-area">
          <header className="app-header">
            <h1>Control de Inventarios — PWA</h1>
          </header>
          <main className="app-main">
            <Routes>
              <Route path="/" element={<Inventory />} />
              <Route path="/inventory" element={<Inventory />} />
              <Route path="/product/:id" element={<Product />} />
              <Route path="/new-sale" element={<NewSale />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
