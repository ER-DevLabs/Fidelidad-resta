"use client";

const reportes = [
  { mes: "Mayo 2026", empresas: 23, empleados: 821, totalConsumo: "$38.200.000", comision: "$5.730.000", estado: "cerrado" },
  { mes: "Abril 2026", empresas: 21, empleados: 798, totalConsumo: "$35.100.000", comision: "$5.265.000", estado: "cerrado" },
  { mes: "Marzo 2026", empresas: 20, empleados: 754, totalConsumo: "$31.400.000", comision: "$4.710.000", estado: "cerrado" },
  { mes: "Febrero 2026", empresas: 18, empleados: 701, totalConsumo: "$27.800.000", comision: "$4.170.000", estado: "cerrado" },
  { mes: "Enero 2026", empresas: 18, empleados: 701, totalConsumo: "$28.500.000", comision: "$4.275.000", estado: "cerrado" },
];

const mesActual = {
  mes: "Junio 2026",
  empresas: 24,
  empleados: 847,
  totalConsumo: "$24.800.000",
  comision: "$3.720.000",
  porcentajeAvance: 68,
};

export default function ReportesPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Reportes mensuales</h1>
        <p className="text-slate-500 text-sm mt-1">Resumen de facturación y comisiones</p>
      </div>

      {/* Mes actual */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 mb-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full translate-x-1/3 -translate-y-1/3" />
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-slate-400 text-sm">Mes en curso</p>
              <h2 className="text-white text-xl font-bold">{mesActual.mes}</h2>
            </div>
            <span className="bg-emerald-500/20 text-emerald-400 text-xs font-semibold px-3 py-1.5 rounded-full border border-emerald-500/30">En progreso</span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-5">
            {[
              { label: "Empresas", v: mesActual.empresas },
              { label: "Empleados", v: mesActual.empleados },
              { label: "Consumo total", v: mesActual.totalConsumo },
              { label: "Mi comisión (15%)", v: mesActual.comision },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-slate-400 text-xs mb-1">{s.label}</p>
                <p className="text-white font-bold text-lg">{s.v}</p>
              </div>
            ))}
          </div>
          <div>
            <div className="flex justify-between text-xs text-slate-400 mb-1.5">
              <span>Avance del mes</span>
              <span>{mesActual.porcentajeAvance}%</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div className="bg-emerald-400 h-2 rounded-full transition-all" style={{ width: `${mesActual.porcentajeAvance}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Historial */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="font-semibold text-slate-900">Historial de reportes</h3>
        </div>
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr>
              {["Período", "Empresas", "Empleados", "Consumo total", "Mi comisión (15%)", "Estado", ""].map((h) => (
                <th key={h} className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3.5">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {reportes.map((r) => (
              <tr key={r.mes} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 text-sm font-semibold text-slate-900">{r.mes}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{r.empresas}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{r.empleados}</td>
                <td className="px-6 py-4 text-sm font-medium text-slate-900">{r.totalConsumo}</td>
                <td className="px-6 py-4 text-sm font-bold text-emerald-600">{r.comision}</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600">
                    ✓ Cerrado
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-red-600 transition-colors px-3 py-1.5 bg-slate-100 hover:bg-red-50 rounded-lg">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                        <path fillRule="evenodd" d="M5.625 1.5H9a3.75 3.75 0 013.75 3.75v1.875c0 1.036.84 1.875 1.875 1.875H16.5a3.75 3.75 0 013.75 3.75v7.875c0 1.035-.84 1.875-1.875 1.875H5.625a1.875 1.875 0 01-1.875-1.875V3.375c0-1.036.84-1.875 1.875-1.875z" />
                      </svg>
                      PDF
                    </button>
                    <button className="flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-green-600 transition-colors px-3 py-1.5 bg-slate-100 hover:bg-green-50 rounded-lg">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                        <path fillRule="evenodd" d="M5.625 1.5H9a3.75 3.75 0 013.75 3.75v1.875c0 1.036.84 1.875 1.875 1.875H16.5a3.75 3.75 0 013.75 3.75v7.875c0 1.035-.84 1.875-1.875 1.875H5.625a1.875 1.875 0 01-1.875-1.875V3.375c0-1.036.84-1.875 1.875-1.875z" />
                      </svg>
                      Excel
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
