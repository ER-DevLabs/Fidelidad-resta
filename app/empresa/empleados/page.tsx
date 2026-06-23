"use client";
import { useState } from "react";

const empleados = [
  { id: 1, nombre: "Carlos Muñoz", cargo: "Ing. Software", rut: "12.345.678-9", email: "c.munoz@techcorp.cl", saldo: 150000, consumido: 145000, activo: true },
  { id: 2, nombre: "Ana Vargas", cargo: "Diseñadora UX", rut: "13.456.789-0", email: "a.vargas@techcorp.cl", saldo: 150000, consumido: 98000, activo: true },
  { id: 3, nombre: "Pedro Soto", cargo: "DevOps Engineer", rut: "14.567.890-1", email: "p.soto@techcorp.cl", saldo: 150000, consumido: 132000, activo: true },
  { id: 4, nombre: "Lucía Castro", cargo: "Product Manager", rut: "15.678.901-2", email: "l.castro@techcorp.cl", saldo: 150000, consumido: 75000, activo: true },
  { id: 5, nombre: "Roberto Fuentes", cargo: "QA Engineer", rut: "16.789.012-3", email: "r.fuentes@techcorp.cl", saldo: 150000, consumido: 62000, activo: true },
  { id: 6, nombre: "Sofía Herrera", cargo: "Scrum Master", rut: "17.890.123-4", email: "s.herrera@techcorp.cl", saldo: 150000, consumido: 118000, activo: true },
  { id: 7, nombre: "Diego Morales", cargo: "Backend Dev", rut: "18.901.234-5", email: "d.morales@techcorp.cl", saldo: 150000, consumido: 87000, activo: true },
  { id: 8, nombre: "Patricia Vega", cargo: "Data Analyst", rut: "19.012.345-6", email: "p.vega@techcorp.cl", saldo: 150000, consumido: 0, activo: false },
];

const fmt = (n: number) => `$${n.toLocaleString("es-CL")}`;

export default function EmpleadosPage() {
  const [search, setSearch] = useState("");
  const [editSaldo, setEditSaldo] = useState<number | null>(null);

  const filtered = empleados.filter((e) =>
    e.nombre.toLowerCase().includes(search.toLowerCase()) || e.cargo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Mis empleados</h1>
          <p className="text-slate-500 text-sm mt-1">{empleados.filter((e) => e.activo).length} activos de {empleados.length} totales</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 text-sm font-medium text-slate-600 px-4 py-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all">
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
            Importar CSV
          </button>
          <button className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-all text-sm shadow-sm shadow-blue-200">
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Agregar empleado
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            <input
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
              placeholder="Buscar empleado..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <span className="text-sm text-slate-500">{filtered.length} resultados</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                {["Empleado", "RUT", "Cargo", "Saldo asignado", "Consumido", "Disponible", "Estado", ""].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3.5">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((e) => {
                const disponible = e.saldo - e.consumido;
                const pct = Math.round((e.consumido / e.saldo) * 100);
                return (
                  <tr key={e.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold text-sm">{e.nombre[0]}</div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">{e.nombre}</p>
                          <p className="text-xs text-slate-400">{e.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 font-mono">{e.rut}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{e.cargo}</td>
                    <td className="px-6 py-4">
                      {editSaldo === e.id ? (
                        <div className="flex items-center gap-1">
                          <input defaultValue={e.saldo} className="w-28 text-sm border border-blue-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400" />
                          <button onClick={() => setEditSaldo(null)} className="text-emerald-600 text-xs font-semibold">✓</button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-slate-900">{fmt(e.saldo)}</span>
                          <button onClick={() => setEditSaldo(e.id)} className="text-slate-300 hover:text-blue-500 transition-colors">
                            <svg viewBox="0 0 24 24" fill="none" className="w-3.5 h-3.5" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
                            </svg>
                          </button>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-slate-900 mb-1">{fmt(e.consumido)}</p>
                        <div className="w-24 bg-slate-100 rounded-full h-1.5">
                          <div className={`h-1.5 rounded-full ${pct > 90 ? "bg-red-400" : pct > 70 ? "bg-orange-400" : "bg-emerald-400"}`} style={{ width: `${pct}%` }} />
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">{pct}%</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-slate-900">{fmt(disponible)}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${e.activo ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                        {e.activo ? "● Activo" : "○ Inactivo"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-slate-400 hover:text-blue-500 transition-colors">
                        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
