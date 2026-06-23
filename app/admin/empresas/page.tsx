"use client";
import { useState } from "react";

const empresas = [
  { id: 1, nombre: "TechCorp Chile SpA", rut: "76.123.456-7", contacto: "Sofía Ramírez", empleados: 124, saldo: "$18.600.000", consumido: "$12.400.000", estado: "activa" },
  { id: 2, nombre: "Constructora Andina SA", rut: "77.234.567-8", contacto: "Roberto Fuentes", empleados: 89, saldo: "$13.350.000", consumido: "$9.800.000", estado: "activa" },
  { id: 3, nombre: "Banco Pacífico", rut: "78.345.678-9", contacto: "Claudia Herrera", empleados: 210, saldo: "$31.500.000", consumido: "$22.100.000", estado: "activa" },
  { id: 4, nombre: "Retail Group SA", rut: "79.456.789-0", contacto: "Diego Morales", empleados: 67, saldo: "$10.050.000", consumido: "$4.200.000", estado: "activa" },
  { id: 5, nombre: "Clínica del Norte", rut: "80.567.890-1", contacto: "Patricia Vega", empleados: 145, saldo: "$21.750.000", consumido: "$18.300.000", estado: "activa" },
  { id: 6, nombre: "Transportes Sur Ltda.", rut: "81.678.901-2", contacto: "Miguel Ríos", empleados: 43, saldo: "$6.450.000", consumido: "$2.100.000", estado: "pendiente" },
  { id: 7, nombre: "Minera Atacama Corp", rut: "82.789.012-3", contacto: "Lucía Castro", empleados: 169, saldo: "$25.350.000", consumido: "$20.800.000", estado: "activa" },
];

export default function EmpresasPage() {
  const [search, setSearch] = useState("");
  const filtered = empresas.filter((e) => e.nombre.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Empresas afiliadas</h1>
          <p className="text-slate-500 text-sm mt-1">{empresas.length} empresas en total</p>
        </div>
        <button className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-all text-sm shadow-sm shadow-emerald-200">
          <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Nueva empresa
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Empresas activas", value: "6", color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Empleados totales", value: "847", color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Saldo comprometido mes", value: "$127.050.000", color: "text-violet-600", bg: "bg-violet-50" },
        ].map((c) => (
          <div key={c.label} className={`${c.bg} rounded-2xl p-5`}>
            <p className={`text-2xl font-bold ${c.color}`}>{c.value}</p>
            <p className="text-slate-600 text-sm mt-1">{c.label}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            <input
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent"
              placeholder="Buscar empresa..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                {["Empresa", "RUT", "Contacto RRHH", "Empleados", "Saldo mes", "Consumido", "Estado", ""].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3.5">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((e) => (
                <tr key={e.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-700 font-bold text-xs">{e.nombre[0]}</div>
                      <span className="text-sm font-medium text-slate-900">{e.nombre}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 font-mono">{e.rut}</td>
                  <td className="px-6 py-4 text-sm text-slate-700">{e.contacto}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-slate-900">{e.empleados}</td>
                  <td className="px-6 py-4 text-sm text-slate-700">{e.saldo}</td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">{e.consumido}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${e.estado === "activa" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                      {e.estado === "activa" ? "● Activa" : "○ Pendiente"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-slate-400 hover:text-emerald-600 transition-colors">
                      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
