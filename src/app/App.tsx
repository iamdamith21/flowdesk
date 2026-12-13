import { Layers3, CircleCheck } from 'lucide-react';

export default function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
          <Layers3 size={26} />
        </div>

        <p className="text-sm font-semibold text-brand-600">
          YOUR PRODUCTIVITY WORKSPACE
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          Welcome to FlowDesk
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-500">
          Manage your projects, organize tasks, and stay focused on what matters.
        </p>

        <div className="mt-6 flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
          <CircleCheck size={18} />
          Project foundation is ready.
        </div>

        <p className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-400">
          FlowDesk · Development phase 01
        </p>
      </section>
    </main>
  );
}
