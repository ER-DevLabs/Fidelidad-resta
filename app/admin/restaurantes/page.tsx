"use client";
import { useState } from "react";

const catColors: Record<string, string> = {
  "Menú ejecutivo": "bg-emerald-100 text-emerald-700",
  "Cafetería": "bg-amber-100 text-amber-700",
  "Oriental": "bg-red-100 text-red-700",
  "Parrilla / Carnes": "bg-orange-100 text-orange-700",
  "Italiana": "bg-green-100 text-green-700",
  "Comida rápida": "bg-blue-100 text-blue-700",
  "Peruana": "bg-yellow-100 text-yellow-700",
  "Saludable": "bg-teal-100 text-teal-700",
};

const restaurantes = [
  { id: 1, nombre: "El Rincón del Sabor", cat: "Menú ejecutivo", dir: "Av. Providencia 1234", txn: 142, total: "$2.130.000", estado: "activo" },
  { id: 2, nombre: "Café Bistró Central", cat: "Cafetería", dir: "Calle Merced 456", txn: 98, total: "$980.000", estado: "activo" },
  { id: 3, nombre: "Sushi Express", cat: "Oriental", dir: "Av. Apoquindo 789", txn: 76, total: "$1.520.000", estado: "activo" },
  { id: 4, nombre: "La Parrilla Grande", cat: "Parrilla / Carnes", dir: "San Martín 321", txn: 64, total: "$1.280.000", estado: "activo" },
  { id: 5, nombre: "Pizza Napoli", cat: "Italiana", dir: "Av. Las Condes 555", txn: 51, total: "$765.000", estado: "activo" },
  { id: 6, nombre: "Menú Rápido Sta. Rosa", cat: "Comida rápida", dir: "Sta. Rosa 890", txn: 44, total: "$440.000", estado: "activo" },
  { id: 7, nombre: "Sazón Peruano", cat: "Peruana", dir: "Manuel Montt 234", txn: 38, total: "$760.000", estado: "activo" },
  { id: 8, nombre: "Ensaladas Verdes", cat: "Saludable", dir: "Av. Italia 120", txn: 29, total: "$348.000", estado: "pendiente" },
];

const categorias = ["Todas", "Menú ejecutivo", "Cafetería", "Oriental", "Parrilla / Carnes", "Italiana", "Comida rápida", "Saludable", "Peruana"];

export default function RestaurantesPage() {
  const [cat, setCat] = useState("Todas");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = cat === "Todas" ? restaurantes : restaurantes.filter((r) => r.cat === cat);

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Restaurantes afiliados</h1>
          <p className="text-slate-500 text-sm mt-1">{restaurantes.length} restaurantes en total</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-white border border-slate-200 rounded-xl p-1">
            <button onClick={() => setView("grid")} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${view === "grid" ? "bg-slate-900 text-white" : "text-slate-500"}`}>
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M3 3h8v8H3zm0 10h8v8H3zm10-10h8v8h-8zm0 10h8v8h-8z" opacity=".5"/>
                <path d="M3 3h8v8H3zm0 10h8v8H3zm10-10h8v8h-8zm0 10h8v8h-8z"/>
              </svg>
            </button>
            <button onClick={() => setView("list")} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${view === "list" ? "bg-slate-900 text-white" : "text-slate-500"}`}>
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />
              </svg>
            </button>
          </div>
          <button className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-all text-sm shadow-sm shadow-emerald-200">
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Agregar restaurante
          </button>
        </div>
      </div>

      {/* Category filters */}
      <div className="flex gap-2 flex-wrap mb-6">
        {categorias.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${cat === c ? "bg-slate-900 text-white" : "bg-white border border-slate-200 text-slate-600 hover:border-slate-400"}`}
          >
            {c}
          </button>
        ))}
      </div>

      {view === "grid" ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((r) => (
            <div key={r.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow group cursor-pointer">
              <div className={`h-24 flex items-center justify-center text-2xl font-bold ${catColors[r.cat] ?? "bg-slate-100 text-slate-600"}`}>
                {r.nombre[0]}
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-semibold text-slate-900 text-sm leading-tight">{r.nombre}</h3>
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 mt-1 ${r.estado === "activo" ? "bg-emerald-500" : "bg-amber-400"}`} />
                </div>
                <p className="text-xs text-slate-400 mb-3">{r.cat}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400">Transacciones</p>
                    <p className="text-sm font-bold text-slate-900">{r.txn}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400">Total mes</p>
                    <p className="text-sm font-bold text-emerald-600">{r.total}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                {["Restaurante", "Categoría", "Dirección", "Transacciones", "Total mes", "Estado"].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3.5">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${catColors[r.cat] ?? "bg-slate-100 text-slate-600"}`}>
                        {r.nombre[0]}
                      </div>
                      <span className="text-sm font-medium text-slate-900">{r.nombre}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{r.cat}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{r.dir}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-slate-900">{r.txn}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-emerald-600">{r.total}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${r.estado === "activo" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                      {r.estado === "activo" ? "● Activo" : "○ Pendiente"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
