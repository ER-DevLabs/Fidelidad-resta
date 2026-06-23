import EmpresaSidebar from "../components/EmpresaSidebar";

export default function EmpresaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <EmpresaSidebar />
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}
