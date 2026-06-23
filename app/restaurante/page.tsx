"use client";
import { useState } from "react";
import Link from "next/link";

const transacciones = [
  { emp: "Carlos Muñoz", empresa: "TechCorp Chile", hora: "13:42", monto: 8500, estado: "aprobado" },
  { emp: "Ana Vargas", empresa: "TechCorp Chile", hora: "13:38", monto: 6200, estado: "aprobado" },
  { emp: "Roberto Fuentes", empresa: "TechCorp Chile", hora: "13:25", monto: 9800, estado: "aprobado" },
  { emp: "Claudia Herrera", empresa: "Banco Pacífico", hora: "13:10", monto: 7500, estado: "aprobado" },
  { emp: "Diego Morales", empresa: "TechCorp Chile", hora: "12:58", monto: 8200, estado: "aprobado" },
  { emp: "Patricia Vega", empresa: "Retail Group", hora: "12:45", monto: 5500, estado: "aprobado" },
];

const totalHoy = transacciones.reduce((s, t) => s + t.monto, 0);

export default function RestaurantePage() {
  const [codigo, setCodigo] = useState("");
  const [monto, setMonto] = useState("");
  const [step, setStep] = useState<"form" | "confirm" | "success">("form");
  const [empleadoFound] = useState({ nombre: "Juan Pérez", empresa: "Constructora Andina", saldoDisp: 95000 });

  const handleBuscar = (e: React.FormEvent) => {
    e.preventDefault();
    if (codigo && monto) setStep("confirm");
  };

  const handleConfirm = () => {
    setStep("success");
    setTimeout(() => {
      setStep("form");
      setCodigo("");
      setMonto("");
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-100 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-emerald-500 rounded-lg flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
              <path d="M18.364 2.636a1 1 0 010 1.414L16.95 5.464A9 9 0 015.464 16.95l-1.414 1.414a1 1 0 01-1.414-1.414L4.05 15.536A9 9 0 0115.536 4.05l1.414-1.414a1 1 0 011.414 0zM12 6a6 6 0 100 12A6 6 0 0012 6z"/>
            </svg>
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-bold text-slate-900">El Rincón del Sabor</p>
            <p className="text-xs text-slate-400">Portal Restaurante</p>
          </div>
        </div>
        <Link href="/" className="text-xs text-slate-400 hover:text-slate-600 transition-colors">← Cambiar portal</Link>
      </nav>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-5">
        {/* Stats del día */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Transacciones hoy", v: `${transacciones.length}`, color: "bg-orange-50 text-orange-700" },
            { label: "Total a cobrar", v: `$${totalHoy.toLocaleString("es-CL")}`, color: "bg-emerald-50 text-emerald-700" },
            { label: "Neto (85%)", v: `$${Math.round(totalHoy * 0.85).toLocaleString("es-CL")}`, color: "bg-blue-50 text-blue-700" },
          ].map((s) => (
            <div key={s.label} className={`rounded-2xl p-4 ${s.color.split(" ")[0]} border border-slate-100`}>
              <p className={`text-xl font-bold ${s.color.split(" ")[1]}`}>{s.v}</p>
              <p className="text-xs text-slate-500 mt-1 leading-tight">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Registro de consumo */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-5 py-4 bg-slate-900 text-white">
            <h2 className="font-semibold">Registrar consumo</h2>
            <p className="text-slate-400 text-xs mt-0.5">Ingresa el código del empleado o escanea su QR</p>
          </div>

          <div className="p-5">
            {step === "form" && (
              <form onSubmit={handleBuscar} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Código de empleado</label>
                  <input
                    value={codigo}
                    onChange={(e) => setCodigo(e.target.value)}
                    placeholder="Ej: 48291-C"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Monto del consumo ($)</label>
                  <input
                    value={monto}
                    onChange={(e) => setMonto(e.target.value)}
                    placeholder="Ej: 8500"
                    type="number"
                    min="100"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent"
                    required
                  />
                </div>
                <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 rounded-xl transition-all shadow-sm shadow-emerald-200 active:scale-98">
                  Verificar código
                </button>
              </form>
            )}

            {step === "confirm" && (
              <div className="space-y-4">
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold">{empleadoFound.nombre[0]}</div>
                    <div>
                      <p className="font-semibold text-slate-900">{empleadoFound.nombre}</p>
                      <p className="text-xs text-slate-500">{empleadoFound.empresa}</p>
                    </div>
                    <span className="ml-auto bg-emerald-500 text-white text-xs px-2 py-1 rounded-full font-semibold">✓ Válido</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="bg-white rounded-lg p-3">
                      <p className="text-xs text-slate-400">Saldo disponible</p>
                      <p className="font-bold text-slate-900">${empleadoFound.saldoDisp.toLocaleString("es-CL")}</p>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                      <p className="text-xs text-slate-400">Monto a cobrar</p>
                      <p className="font-bold text-emerald-600">${Number(monto).toLocaleString("es-CL")}</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep("form")} className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-all">Cancelar</button>
                  <button onClick={handleConfirm} className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl transition-all shadow-sm shadow-emerald-200">
                    Confirmar cobro
                  </button>
                </div>
              </div>
            )}

            {step === "success" && (
              <div className="text-center py-6">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 text-emerald-600" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <p className="text-xl font-bold text-slate-900 mb-1">¡Cobro exitoso!</p>
                <p className="text-slate-500 text-sm">${Number(monto).toLocaleString("es-CL")} descontados del saldo de {empleadoFound.nombre}</p>
                <p className="text-xs text-slate-400 mt-2">Cerrando en 3 segundos...</p>
              </div>
            )}
          </div>
        </div>

        {/* Transacciones del día */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900">Transacciones de hoy</h3>
            <span className="text-xs text-slate-400">{new Date().toLocaleDateString("es-CL", { weekday: "long", day: "numeric", month: "long" })}</span>
          </div>
          <div className="divide-y divide-slate-50">
            {transacciones.map((t) => (
              <div key={t.hora + t.emp} className="flex items-center gap-4 px-5 py-3.5">
                <div className="w-9 h-9 bg-orange-100 rounded-full flex items-center justify-center text-orange-700 font-bold text-sm flex-shrink-0">{t.emp[0]}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">{t.emp}</p>
                  <p className="text-xs text-slate-400 truncate">{t.empresa}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-bold text-slate-900">${t.monto.toLocaleString("es-CL")}</p>
                  <p className="text-xs text-slate-400">{t.hora}</p>
                </div>
                <span className="bg-emerald-100 text-emerald-600 text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0">✓</span>
              </div>
            ))}
          </div>
          <div className="px-5 py-3 bg-slate-50 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">TOTAL BRUTO</span>
            <span className="text-sm font-bold text-slate-900">${totalHoy.toLocaleString("es-CL")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
