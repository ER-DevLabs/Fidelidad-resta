"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const semanaData = [
  { dia: "Lun", consumo: 340000 },
  { dia: "Mar", consumo: 520000 },
  { dia: "Mié", consumo: 480000 },
  { dia: "Jue", consumo: 610000 },
  { dia: "Vie", consumo: 720000 },
];

const topEmpleados = [
  { nombre: "Carlos Muñoz", cargo: "Ing. Software", consumido: "$145.000", saldo: "$5.000", pct: 97 },
  { nombre: "Ana Vargas", cargo: "Diseñadora UX", consumido: "$98.000", saldo: "$52.000", pct: 65 },
  { nombre: "Pedro Soto", cargo: "DevOps", consumido: "$132.000", saldo: "$18.000", pct: 88 },
  { nombre: "Lucía Castro", cargo: "Product Manager", consumido: "$75.000", saldo: "$75.000", pct: 50 },
];

const fmt = (n: number) => `$${(n / 1000).toFixed(0)}K`;

export default function EmpresaDashboard() {
  const pctConsumo = 68;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard RRHH</h1>
        <p className="text-slate-500 text-sm mt-1">TechCorp Chile — Junio 2026</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Empleados activos", value: "124", sub: "De 130 totales", color: "bg-blue-100 text-blue-700" },
          { label: "Saldo total asignado", value: "$18.6M", sub: "150.000 c/u promedio", color: "bg-violet-100 text-violet-700" },
          { label: "Consumido este mes", value: "$12.4M", sub: "68% del saldo total", color: "bg-orange-100 text-orange-700" },
          { label: "Saldo disponible", value: "$6.2M", sub: "32% restante", color: "bg-emerald-100 text-emerald-700" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full mb-3 ${s.color}`}>{s.sub}</span>
            <p className="text-2xl font-bold text-slate-900">{s.value}</p>
            <p className="text-slate-500 text-xs mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Avance del mes */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-900">Avance de consumo — Junio 2026</h3>
          <span className="text-sm font-bold text-slate-900">{pctConsumo}%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-3 mb-2">
          <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-3 rounded-full transition-all" style={{ width: `${pctConsumo}%` }} />
        </div>
        <div className="flex justify-between text-xs text-slate-400 mt-1">
          <span>$0</span>
          <span>$12.400.000 consumidos</span>
          <span>$18.600.000 asignados</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-900 mb-1">Consumo esta semana</h3>
          <p className="text-slate-400 text-xs mb-5">Suma de transacciones de empleados</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={semanaData} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="dia" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={fmt} tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v) => [`$${Number(v).toLocaleString("es-CL")}`, "Consumo"]} contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,.08)" }} />
              <Bar dataKey="consumo" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top empleados */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h3 className="font-semibold text-slate-900">Mayor consumo del mes</h3>
          </div>
          <div className="divide-y divide-slate-50">
            {topEmpleados.map((e) => (
              <div key={e.nombre} className="px-6 py-3.5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold text-xs flex-shrink-0">{e.nombre[0]}</div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">{e.nombre}</p>
                    <p className="text-xs text-slate-400">{e.cargo}</p>
                  </div>
                  <span className="text-sm font-semibold text-slate-900">{e.consumido}</span>
                </div>
                <div className="ml-11">
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className={`h-1.5 rounded-full ${e.pct > 90 ? "bg-red-400" : e.pct > 70 ? "bg-orange-400" : "bg-emerald-400"}`} style={{ width: `${e.pct}%` }} />
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{e.saldo} disponibles</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
