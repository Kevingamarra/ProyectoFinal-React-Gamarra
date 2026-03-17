import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";
import { SUBCAT_ORDER } from "../constants/subcatOrder";


import Hero from "../components/Hero/Hero";
import HeroTitle from "../components/HeroTitle/HeroTitle";
import FiltersBar from "../components/FiltersBar/FiltersBar";

import SearchResultsRow from "../components/SearchResultsRow/SearchResultsRow";
import PerfumeriaGroups from "../components/PerfumeriaGroups/PerfumeriaGroups";

import CarouselRow from "../components/CarouselRow/CarouselRow";
import FloatingCartButton from "../components/FloatingCartButton/FloatingCartButton";
import InfoSection from "../components/InfoSection/InfoSection";


export default function Home({
  q,

  totalItems,
  addToCart
}) {

  const [subcat, setSubcat] = useState("*");
  const [aroma, setAroma] = useState("*");


  const [products, setProducts] = useState([]);

  useEffect(() => {
    getDocs(collection(db, "products")).then((snapshot) => {
      const data = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
      setProducts(data);
    });
  }, []);







const perfumes = products.filter(p => (p.category || "").toLowerCase().includes("perfumer"));

const perfumesFiltrados = perfumes
  .filter(p => subcat === "*" || p.subcat === subcat)
  .filter(p => aroma === "*" || (p.aromas || []).includes(aroma));

const aromasDisponibles = [...new Set(
  perfumes
    .flatMap(p => p.aromas || [])
    .filter(Boolean)
)];

const cuidados = products.filter(p => p.category === "cuidados");
const maquillaje = products.filter(p => p.category === "maquillaje");
const regalos = products.filter(p => p.category === "regalos");

const searchResults = products.filter(p =>
  (p.name || "").toLowerCase().includes((q || "").toLowerCase())
);

  return (
    <>
      <Hero />

      <HeroTitle />

      <main id="inicio">
        <section id="perfumeria" className="container py-5">
          <h2 className="section-title">Perfumería</h2>

          <FiltersBar
            subcat={subcat}
            aroma={aroma}
            aromas={aromasDisponibles}
            subcatOrder={SUBCAT_ORDER}
            onSubcatChange={setSubcat}
            onAromaChange={setAroma}
          />

          {q && q.length >= 2 && (
            <SearchResultsRow query={q} items={searchResults} onAdd={addToCart} />
          )}

          {!(q && q.length >= 2) && (
            <>
              <PerfumeriaGroups
                order={SUBCAT_ORDER}
                products={perfumesFiltrados.length ? perfumesFiltrados : perfumes}
                onAdd={addToCart}
              />

              <section id="cuidados" className="container py-5">
                <h2 className="section-title">Cuidados</h2>
                <CarouselRow title="Cuidados" items={cuidados} onAdd={addToCart} />
              </section>

              <section id="maquillaje" className="container py-5">
                <h2 className="section-title">Maquillaje</h2>
                <CarouselRow title="Maquillaje" items={maquillaje} onAdd={addToCart} />
              </section>

              <section id="regalos" className="container py-5">
                <h2 className="section-title">Regalos</h2>
                <CarouselRow title="Regalos" items={regalos} onAdd={addToCart} />
              </section>
            </>
          )}

                </section>

        <FloatingCartButton count={totalItems} />

        <InfoSection />
      </main>
    </>
  );
}
