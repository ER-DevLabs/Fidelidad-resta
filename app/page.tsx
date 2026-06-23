"use client";
import Link from "next/link";

const roles = [
  {
    href: "/admin",
    label: "Administrador",
    desc: "Panel de control general, empresas, restaurantes y reportes",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    color: "from-emerald-500 to-teal-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    text: "text-emerald-700",
  },
  {
    href: "/empresa",
    label: "Empresa / RRHH",
    desc: "Gestión de empleados, asignación de saldos y reportes mensuales",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
      </svg>
    ),
    color: "from-blue-500 to-indigo-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-700",
  },
  {
    href: "/empleado",
    label: "Empleado",
    desc: "Ver saldo disponible, generar QR y consultar restaurantes afiliados",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    color: "from-violet-500 to-purple-600",
    bg: "bg-violet-50",
    border: "border-violet-200",
    text: "text-violet-700",
  },
  {
    href: "/restaurante",
    label: "Restaurante",
    desc: "Registrar consumos, ver transacciones del día y estadísticas",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z" />
      </svg>
    ),
    color: "from-orange-500 to-amber-500",
    bg: "bg-orange-50",
    border: "border-orange-200",
    text: "text-orange-700",
  },
];

export default function LoginPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex-col justify-between p-12 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-500/5 rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="relative">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                <path d="M18.364 2.636a1 1 0 010 1.414L16.95 5.464A9 9 0 015.464 16.95l-1.414 1.414a1 1 0 01-1.414-1.414L4.05 15.536A9 9 0 0115.536 4.05l1.414-1.414a1 1 0 011.414 0zM12 6a6 6 0 100 12A6 6 0 0012 6z"/>
              </svg>
            </div>
            <span className="text-white font-bold text-xl tracking-tight">Fidelidad</span>
          </div>

          <h1 className="text-4xl font-bold text-white leading-tight mb-4">
            Beneficios de<br />
            <span className="text-emerald-400">alimentación</span><br />
            empresarial
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed max-w-sm">
            Conecta empresas, empleados y restaurantes en un solo ecosistema de beneficios.
          </p>
        </div>

        <div className="relative space-y-4">
          {[
            { n: "12 empresas afiliadas" },
            { n: "847 empleados activos" },
            { n: "$2.4M en beneficios este mes" },
          ].map((s) => (
            <div key={s.n} className="flex items-center gap-3 text-slate-300">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full flex-shrink-0" />
              <span className="text-sm">{s.n}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex flex-col justify-center px-8 py-12 bg-slate-50">
        <div className="max-w-md mx-auto w-full">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-10 lg:hidden">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                <path d="M18.364 2.636a1 1 0 010 1.414L16.95 5.464A9 9 0 015.464 16.95l-1.414 1.414a1 1 0 01-1.414-1.414L4.05 15.536A9 9 0 0115.536 4.05l1.414-1.414a1 1 0 011.414 0zM12 6a6 6 0 100 12A6 6 0 0012 6z"/>
              </svg>
            </div>
            <span className="font-bold text-slate-900">Fidelidad</span>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mb-1">Demo interactivo</h2>
          <p className="text-slate-500 mb-8">Selecciona el portal que quieres explorar</p>

          <div className="space-y-3">
            {roles.map((role) => (
              <Link
                key={role.href}
                href={role.href}
                className={`flex items-center gap-4 p-4 rounded-2xl border ${role.border} ${role.bg} hover:shadow-md transition-all group`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${role.color} flex items-center justify-center text-white flex-shrink-0 shadow-sm`}>
                  {role.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-semibold text-sm ${role.text}`}>{role.label}</p>
                  <p className="text-slate-500 text-xs mt-0.5 leading-snug">{role.desc}</p>
                </div>
                <svg viewBox="0 0 24 24" fill="none" className={`w-5 h-5 ${role.text} opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all flex-shrink-0`} stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </Link>
            ))}
          </div>

          <p className="text-center text-xs text-slate-400 mt-8">
            Versión demo — sin datos reales
          </p>
        </div>
      </div>
    </div>
  );
}
