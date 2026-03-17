import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config";
import ItemDetail from "../components/ItemDetail/ItemDetail";

export default function ItemDetailContainer() {
  const { itemId } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    setLoading(true);

    getDoc(doc(db, "products", itemId))
      .then((snapshot) => {
        if (!snapshot.exists()) return null;
        return { id: snapshot.id, ...snapshot.data() };
      })
      .then((data) => {
        if (alive) setItem(data);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [itemId]);

  return (
    <section className="container py-4">
      <Link to="/" className="btn btn-outline-brand mb-3">
        ← Volver
      </Link>

      {loading ? (
        <p>Cargando...</p>
      ) : item ? (
        <ItemDetail item={item} />
      ) : (
        <p>No se encontró el producto.</p>
      )}
    </section>
  );
}
