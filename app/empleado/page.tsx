"use client";
import { useState } from "react";
import Link from "next/link";

const historial = [
  { rest: "El Rincón del Sabor", fecha: "Hoy 13:42", monto: "-$8.500" },
  { rest: "Café Bistró Central", fecha: "Ayer 13:15", monto: "-$4.200" },
  { rest: "Sushi Express", fecha: "Mar 13:30", monto: "-$12.000" },
  { rest: "La Parrilla Grande", fecha: "Lun 13:05", monto: "-$9.800" },
  { rest: "Pizza Napoli", fecha: "Vie 12:58", monto: "-$7.500" },
];

const restaurantes = [
  { nombre: "El Rincón del Sabor", cat: "Menú ejecutivo", dist: "150m", abierto: true },
  { nombre: "Café Bistró Central", cat: "Cafetería", dist: "280m", abierto: true },
  { nombre: "Sushi Express", cat: "Oriental", dist: "420m", abierto: true },
  { nombre: "Pizza Napoli", cat: "Italiana", dist: "600m", abierto: false },
];

function QRCode() {
  const cells = Array.from({ length: 21 }, (_, r) =>
    Array.from({ length: 21 }, (_, c) => {
      const corner = (r < 7 && c < 7) || (r < 7 && c > 13) || (r > 13 && c < 7);
      const inner = (r >= 2 && r <= 4 && c >= 2 && c <= 4) || (r >= 2 && r <= 4 && c >= 16 && c <= 18) || (r >= 16 && r <= 18 && c >= 2 && c <= 4);
      const frame = (r === 0 || r === 6) && c < 7 || (c === 0 || c === 6) && r < 7 || (r === 0 || r === 6) && c > 13 || (c === 14 || c === 20) && r < 7 || (r === 14 || r === 20) && c < 7 || (c === 0 || c === 6) && r > 13;
      const data = !corner && !frame && Math.random() > 0.55;
      return corner || inner || frame ? "dark" : data ? "dark" : "light";
    })
  );

  return (
    <div className="inline-grid gap-0.5 p-3 bg-white rounded-xl shadow-inner" style={{ gridTemplateColumns: "repeat(21, 1fr)" }}>
      {cells.map((row, r) =>
        row.map((cell, c) => (
          <div key={`${r}-${c}`} className={`w-2.5 h-2.5 rounded-sm ${cell === "dark" ? "bg-slate-900" : "bg-white"}`} />
        ))
      )}
    </div>
  );
}

export default function EmpleadoPage() {
  const saldoTotal = 150000;
  const consumido = 42000;
  const disponible = saldoTotal - consumido;
  const pct = Math.round((consumido / saldoTotal) * 100);
  const [showQR, setShowQR] = useState(false);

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
          <span className="font-bold text-slate-900 text-sm">Fidelidad</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-violet-100 rounded-full flex items-center justify-center text-violet-700 font-bold text-sm">C</div>
            <div className="hidden sm:block">
              <p className="text-xs font-semibold text-slate-900">Carlos Muñoz</p>
              <p className="text-xs text-slate-400">TechCorp Chile</p>
            </div>
          </div>
          <Link href="/" className="text-xs text-slate-400 hover:text-slate-600 transition-colors ml-1">Salir</Link>
        </div>
      </nav>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-4">
        {/* Balance card */}
        <div className="bg-gradient-to-br from-violet-600 via-violet-500 to-purple-600 rounded-3xl p-6 text-white relative overflow-hidden shadow-xl shadow-violet-500/20">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/3 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative">
            <p className="text-violet-200 text-sm mb-1">Saldo disponible</p>
            <p className="text-4xl font-bold mb-1">${disponible.toLocaleString("es-CL")}</p>
            <p className="text-violet-200 text-xs mb-5">de ${saldoTotal.toLocaleString("es-CL")} asignados en Junio</p>

            <div className="w-full bg-white/20 rounded-full h-2 mb-2">
              <div className="bg-white h-2 rounded-full" style={{ width: `${pct}%` }} />
            </div>
            <div className="flex justify-between text-xs text-violet-200">
              <span>{pct}% consumido</span>
              <span>${consumido.toLocaleString("es-CL")} gastados</span>
            </div>
          </div>
        </div>

        {/* QR Button */}
        <button
          onClick={() => setShowQR(!showQR)}
          className="w-full flex items-center justify-center gap-3 py-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-2xl transition-all shadow-sm active:scale-98"
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5zM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0113.5 9.375v-4.5z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 6.75h.75v.75h-.75v-.75zM6.75 16.5h.75v.75h-.75v-.75zM16.5 6.75h.75v.75h-.75v-.75zM13.5 13.5h.75v.75h-.75v-.75zM13.5 19.5h.75v.75h-.75v-.75zM19.5 13.5h.75v.75h-.75v-.75zM19.5 19.5h.75v.75h-.75v-.75zM16.5 16.5h.75v.75h-.75v-.75z" />
          </svg>
          {showQR ? "Ocultar código QR" : "Mostrar mi QR para pagar"}
        </button>

        {/* QR Panel */}
        {showQR && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-center">
            <p className="text-sm font-semibold text-slate-900 mb-1">Tu código de hoy</p>
            <p className="text-xs text-slate-400 mb-5">Muéstralo al restaurante · Válido 5 minutos</p>
            <div className="flex justify-center mb-4">
              <QRCode />
            </div>
            <div className="bg-slate-50 rounded-xl px-4 py-3">
              <p className="font-mono text-lg font-bold text-slate-900 tracking-widest">48291-C</p>
              <p className="text-xs text-slate-400 mt-1">Código alternativo si no leen el QR</p>
            </div>
            <div className="flex items-center justify-center gap-1.5 mt-4">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <p className="text-xs text-emerald-600 font-medium">Activo · Expira en 4:32</p>
            </div>
          </div>
        )}

        {/* Restaurantes cercanos */}
        <div>
          <h2 className="font-semibold text-slate-900 mb-3">Restaurantes cercanos</h2>
          <div className="space-y-2">
            {restaurantes.map((r) => (
              <div key={r.nombre} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 font-bold text-sm flex-shrink-0">{r.nombre[0]}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-slate-900">{r.nombre}</p>
                    {r.abierto ? (
                      <span className="text-xs text-emerald-600 font-medium">Abierto</span>
                    ) : (
                      <span className="text-xs text-slate-400">Cerrado</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400">{r.cat} · {r.dist}</p>
                </div>
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-slate-300" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </div>
            ))}
          </div>
        </div>

        {/* Historial */}
        <div>
          <h2 className="font-semibold text-slate-900 mb-3">Historial del mes</h2>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="divide-y divide-slate-50">
              {historial.map((h) => (
                <div key={h.fecha} className="flex items-center gap-4 px-5 py-3.5">
                  <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-slate-600 font-bold text-xs flex-shrink-0">{h.rest[0]}</div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">{h.rest}</p>
                    <p className="text-xs text-slate-400">{h.fecha}</p>
                  </div>
                  <p className="text-sm font-bold text-slate-900">{h.monto}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
