"use client";

const reportes = [
  { mes: "Mayo 2026", empleados: 122, totalConsumo: "$18.300.000", porNomina: "$18.300.000", estado: "pagado" },
  { mes: "Abril 2026", empleados: 119, totalConsumo: "$17.100.000", porNomina: "$17.100.000", estado: "pagado" },
  { mes: "Marzo 2026", empleados: 115, totalConsumo: "$15.800.000", porNomina: "$15.800.000", estado: "pagado" },
  { mes: "Febrero 2026", empleados: 110, totalConsumo: "$12.600.000", porNomina: "$12.600.000", estado: "pagado" },
];

const detalleMayo = [
  { nombre: "Carlos Muñoz", cargo: "Ing. Software", consumido: "$145.000", descNomina: "$145.000" },
  { nombre: "Ana Vargas", cargo: "Diseñadora UX", consumido: "$98.000", descNomina: "$98.000" },
  { nombre: "Pedro Soto", cargo: "DevOps", consumido: "$132.000", descNomina: "$132.000" },
  { nombre: "Lucía Castro", cargo: "Product Manager", consumido: "$75.000", descNomina: "$75.000" },
  { nombre: "Roberto Fuentes", cargo: "QA Engineer", consumido: "$62.000", descNomina: "$62.000" },
];

export default function EmpresaReportesPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Reportes mensuales</h1>
        <p className="text-slate-500 text-sm mt-1">Historial de consumo para descuento en nómina</p>
      </div>

      {/* Banner mes actual */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 mb-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-blue-200 text-sm mb-1">Reporte en curso</p>
            <h2 className="text-xl font-bold mb-4">Junio 2026</h2>
            <div className="grid grid-cols-3 gap-8">
              {[
                { label: "Empleados", v: "124" },
                { label: "Consumido a la fecha", v: "$12.400.000" },
                { label: "Pendiente de consumir", v: "$6.200.000" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-blue-200 text-xs mb-0.5">{s.label}</p>
                  <p className="font-bold text-lg">{s.v}</p>
                </div>
              ))}
            </div>
          </div>
          <span className="bg-blue-500/40 text-blue-100 text-xs font-semibold px-3 py-1.5 rounded-full border border-blue-400/30">
            Se cierra el 30/06
          </span>
        </div>
      </div>

      {/* Detalle último mes */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-6">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-semibold text-slate-900">Detalle Mayo 2026</h3>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 text-xs font-medium text-slate-600 px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 rounded-lg transition-colors">
              📄 Descargar PDF
            </button>
            <button className="flex items-center gap-1.5 text-xs font-medium text-slate-600 px-3 py-1.5 bg-green-50 hover:bg-green-100 text-green-700 rounded-lg transition-colors">
              📊 Descargar Excel
            </button>
          </div>
        </div>
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr>
              {["Empleado", "Cargo", "Consumo del mes", "Descuento en nómina"].map((h) => (
                <th key={h} className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3.5">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {detalleMayo.map((e) => (
              <tr key={e.nombre} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold text-xs">{e.nombre[0]}</div>
                    <span className="text-sm font-medium text-slate-900">{e.nombre}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">{e.cargo}</td>
                <td className="px-6 py-4 text-sm font-medium text-slate-900">{e.consumido}</td>
                <td className="px-6 py-4">
                  <span className="text-sm font-bold text-blue-600">{e.descNomina}</span>
                </td>
              </tr>
            ))}
            <tr className="bg-blue-50">
              <td colSpan={2} className="px-6 py-3.5 text-sm font-bold text-slate-900">TOTAL</td>
              <td className="px-6 py-3.5 text-sm font-bold text-slate-900">$512.000</td>
              <td className="px-6 py-3.5 text-sm font-bold text-blue-700">$512.000</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Historial */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="font-semibold text-slate-900">Historial de reportes</h3>
        </div>
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr>
              {["Período", "Empleados", "Total consumo", "Descuento nómina", "Estado", ""].map((h) => (
                <th key={h} className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3.5">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {reportes.map((r) => (
              <tr key={r.mes} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 text-sm font-semibold text-slate-900">{r.mes}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{r.empleados}</td>
                <td className="px-6 py-4 text-sm font-medium text-slate-900">{r.totalConsumo}</td>
                <td className="px-6 py-4 text-sm font-bold text-blue-600">{r.porNomina}</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">✓ Pagado</span>
                </td>
                <td className="px-6 py-4">
                  <button className="text-xs font-medium text-slate-500 hover:text-blue-600 transition-colors px-3 py-1.5 rounded-lg hover:bg-blue-50">
                    Ver detalle →
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
