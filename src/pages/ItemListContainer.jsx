


import { useEffect, useMemo, useState } from "react";
import { SUBCAT_ORDER } from "../data/catalog";
import { useParams } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";
import ItemList from "../components/ItemList/ItemList";

function prettyTitle(slug) {
  if (!slug) return "Todos los productos";
  return slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (m) => m.toUpperCase());
}

export default function ItemListContainer({ greeting = "" }) {
  const { categoryId } = useParams();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const [sexo, setSexo] = useState("femenina");

  useEffect(() => {
    setLoading(true);

    getDocs(collection(db, "products"))
      .then((snapshot) =>
        snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data(), img: doc.data().img }))
      )
      .then((data) => {
console.log("PRODUCTOS FIRESTORE:", data);

        if (categoryId) {
          setItems((console.log("ITEMS:", data), data).filter((p) => (p.category || p.categoria || p.subcat || "").toLowerCase().includes(categoryId?.toLowerCase())));
        } else {
console.log(data);
          setItems(data);
        }
      })
      .finally(() => setLoading(false));
  }, [categoryId]);

const visibleItems = useMemo(() => {
  if (categoryId !== "perfumeria") return items;

  return items.filter((p) => {
    const masculinos = ["Kaiak","Essencial","Homem"];

    if (sexo === "masculina") return masculinos.includes(p.subcat);
    if (sexo === "femenina") return !masculinos.includes(p.subcat);

    return true;
  });
}, [items, categoryId, sexo]);


  const orderedItems = useMemo(() => {
    if (categoryId !== "perfumeria") return visibleItems;
    return [...visibleItems].sort((a,b)=>{
      return SUBCAT_ORDER.indexOf(a.subcat) - SUBCAT_ORDER.indexOf(b.subcat);
    });
  }, [visibleItems, categoryId]);


  return (
    <section className="container py-4">
      {greeting ? <p className="mb-3">{greeting}</p> : null}

      <h2 className="section-title">{prettyTitle(categoryId)}</h2>

      {categoryId === "perfumeria" ? (
        <div className="d-flex gap-2 mb-3">
          <button
            type="button"
            className={`btn ${sexo === "femenina" ? "btn-brand" : "btn-outline-brand"}`}
            onClick={() => setSexo("femenina")}
          >
            Femenina
          </button>
          <button
            type="button"
            className={`btn ${sexo === "masculina" ? "btn-brand" : "btn-outline-brand"}`}
            onClick={() => setSexo("masculina")}
          >
            Masculina
          </button>
        </div>
      ) : null}

      {loading ? <p>Cargando...</p> : <ItemList items={categoryId === "perfumeria" ? orderedItems : visibleItems} />}
    </section>
  );
}
