
export default function Details() {
  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">

      <p className="text-sm font-semibold text-emerald-600 mb-3">
        INFORMATIQUE
      </p>

      <h1 className="text-3xl font-bold text-slate-900 mb-4">
        Ordinateur portable pro 14
      </h1>

      <p className="text-2xl font-bold text-emerald-600 mb-5">
        200 000 FCFA
      </p>

      <p className="text-slate-600 mb-8">
        Un ordinateur portable performant pour le travail et les études.
      </p>
    <button
        className="text-slate-600 hover:text-emerald-600"
        onClick={() => window.history.back()}
    >
        ← Retour au catalogue
    </button>

    </div>
  );
}
