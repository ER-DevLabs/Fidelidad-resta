"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const weekData = [
  { day: "Lun", monto: 420000 },
  { day: "Mar", monto: 680000 },
  { day: "Mié", monto: 590000 },
  { day: "Jue", monto: 740000 },
  { day: "Vie", monto: 910000 },
  { day: "Sáb", monto: 180000 },
];

const monthData = [
  { mes: "Ene", comision: 180000 },
  { mes: "Feb", comision: 220000 },
  { mes: "Mar", comision: 195000 },
  { mes: "Abr", comision: 310000 },
  { mes: "May", comision: 285000 },
  { mes: "Jun", comision: 360000 },
];

const topRest = [
  { name: "El Rincón del Sabor", cat: "Menú ejecutivo", txn: 142, total: "$2.130.000" },
  { name: "Café Bistró Central", cat: "Cafetería", txn: 98, total: "$980.000" },
  { name: "Sushi Express", cat: "Oriental", txn: 76, total: "$1.520.000" },
  { name: "La Parrilla Grande", cat: "Parrilla", txn: 64, total: "$1.280.000" },
];

const recentActivity = [
  { emp: "Carlos Muñoz", empresa: "Constructora Andina", rest: "El Rincón del Sabor", monto: "$8.500", hora: "13:42" },
  { emp: "Ana Vargas", empresa: "TechCorp Chile", rest: "Café Bistró", monto: "$4.200", hora: "13:38" },
  { emp: "Pedro Soto", empresa: "Banco Pacífico", rest: "Sushi Express", monto: "$12.000", hora: "13:25" },
  { emp: "María Torres", empresa: "Retail Group SA", rest: "La Parrilla", monto: "$9.800", hora: "13:10" },
];

const fmt = (n: number) => `$${(n / 1000).toFixed(0)}K`;

export default function AdminDashboard() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Junio 2026 — resumen en tiempo real</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Empresas activas", value: "24", delta: "+2 este mes", color: "bg-blue-500", dot: "bg-blue-100" },
          { label: "Empleados activos", value: "847", delta: "+34 este mes", color: "bg-violet-500", dot: "bg-violet-100" },
          { label: "Restaurantes", value: "38", delta: "+3 este mes", color: "bg-orange-500", dot: "bg-orange-100" },
          { label: "Comisión acumulada", value: "$360K", delta: "+26% vs mayo", color: "bg-emerald-500", dot: "bg-emerald-100" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-8 h-8 ${s.dot} rounded-lg`} />
              <span className={`${s.color} text-white text-xs font-semibold px-2 py-0.5 rounded-full`}>↑</span>
            </div>
            <p className="text-2xl font-bold text-slate-900">{s.value}</p>
            <p className="text-slate-500 text-xs mt-1">{s.label}</p>
            <p className="text-emerald-600 text-xs font-medium mt-1">{s.delta}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Bar chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-900 mb-1">Consumo esta semana</h3>
          <p className="text-slate-400 text-xs mb-5">Total transacciones por día</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weekData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={fmt} tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v) => [`$${Number(v).toLocaleString("es-CL")}`, "Consumo"]} contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,.08)" }} />
              <Bar dataKey="monto" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Line chart */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-900 mb-1">Mis comisiones</h3>
          <p className="text-slate-400 text-xs mb-4">15% sobre cada transacción</p>
          <p className="text-3xl font-bold text-emerald-600 mb-4">$360.000</p>
          <ResponsiveContainer width="100%" height={120}>
            <LineChart data={monthData}>
              <Line type="monotone" dataKey="comision" stroke="#10b981" strokeWidth={2.5} dot={false} />
              <XAxis dataKey="mes" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v) => [`$${Number(v).toLocaleString("es-CL")}`, "Comisión"]} contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,.08)" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top restaurantes */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h3 className="font-semibold text-slate-900">Top restaurantes del mes</h3>
          </div>
          <div className="divide-y divide-slate-50">
            {topRest.map((r, i) => (
              <div key={r.name} className="flex items-center gap-4 px-6 py-3.5">
                <span className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center ${i === 0 ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-500"}`}>{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">{r.name}</p>
                  <p className="text-xs text-slate-400">{r.cat}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-900">{r.total}</p>
                  <p className="text-xs text-slate-400">{r.txn} transacciones</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actividad reciente */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h3 className="font-semibold text-slate-900">Actividad reciente</h3>
          </div>
          <div className="divide-y divide-slate-50">
            {recentActivity.map((a) => (
              <div key={a.emp + a.hora} className="flex items-center gap-4 px-6 py-3.5">
                <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700 font-bold text-xs flex-shrink-0">
                  {a.emp[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">{a.emp}</p>
                  <p className="text-xs text-slate-400 truncate">{a.empresa} → {a.rest}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-semibold text-slate-900">{a.monto}</p>
                  <p className="text-xs text-slate-400">{a.hora}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
