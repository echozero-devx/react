import Accueil from "./page/Accueil";
import Contact from "./page/Contact";
import Catalogue from "./page/Catalogue";
import { BrowserRouter, Link, Routes, Route } from "react-router-dom";
import Details from "./page/Details";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <nav className="bg-slate-900 text-white shadow-md">
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link to="/" className="text-emerald-400 text-lg">MonApp</Link>
            <div className="flex items-center gap-6 text-sm">
              <Link to="/">Accueil</Link>
              <Link to="/catalogue">Catalogue</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>
        </nav>
        <main className="max-w-5xl mx-auto px-5 py-10">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/catalogue" element={<Catalogue />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/details" element={<Details />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}
