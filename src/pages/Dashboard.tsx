import React, { useEffect, useState } from "react";
import { getDashboardStats } from "../services/mockService";

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);
  useEffect(() => {
    getDashboardStats().then(setStats);
  }, []);
  if (!stats) return <div>Cargando...</div>;
  return (
    <div>
      <div className="header">
        <h1>Dashboard</h1>
      </div>
      <div className="grid grid-3">
        <div className="card">
          <h3>Ventas hoy</h3>
          <div className="small">{stats.ventasHoy} ventas</div>
          <div style={{ marginTop: 8, fontSize: "1.25rem" }}>
            <strong>${stats.totalHoy.toFixed(2)}</strong>
          </div>
        </div>
        <div className="card">
          <h3>Ventas semana</h3>
          <div className="small">
            {stats.totalSemana ? `${stats.totalSemana}` : "—"}
          </div>
          <div style={{ marginTop: 8, fontSize: "1.25rem" }}>
            <strong>
              $
              {stats.totalSemana?.toFixed
                ? stats.totalSemana.toFixed(2)
                : "0.00"}
            </strong>
          </div>
        </div>
        <div className="card">
          <h3>Top producto</h3>
          <div className="small">
            {stats.top?.nombre || "—"} — {stats.top?.unidades || 0} unidades
          </div>
        </div>
      </div>
    </div>
  );
}
