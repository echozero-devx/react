import { Link } from "react-router-dom";
export default function Catalogue() {
  const produits = [
    {id: 1, categorie: "INFORMATIQUE", nom: "Ordinateur portable pro 14", prix: "200 000 FCFA"},
    {id: 2, categorie: "PÉRIPHÉRIQUES", nom: "Ecran 27 pouces", prix: "100 000 FCFA"},
    {id: 3, categorie: "ACCESSOIRES", nom: "clavier mecanique sans fil", prix: "5 000 FCFA"}
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-2xl font-bold text-slate-900">
          Notre Catalogue
        </h1>
        <button className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2 rounded-md">
          + Nouvel article
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {produits.map((produit) => (
          <div
            key={produit.id}
            className="p-12 rounded-lg border border-slate-200"
          >
            <p className="font-semibold text-emerald-300 mb-2">{produit.categorie}</p>
            <h2 className="text-base font-bold text-slate-900 mb-2">{produit.nom}</h2>
            <p className="text-sm text-slate-700 mb-4">{produit.prix}</p>
            <Link
              to="/details"
              className="block text-center w-full bg-slate-900 text-white py-2 rounded-md"
            >
              Voir les détails
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
