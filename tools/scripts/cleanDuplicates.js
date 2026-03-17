import { db } from "../firebase/config";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";

async function clean() {

  const snapshot = await getDocs(collection(db, "products"));

  const seen = new Map();

  for (const d of snapshot.docs) {

    const data = d.data();
    const key = data.name;

    if (seen.has(key)) {

      await deleteDoc(doc(db, "products", d.id));
      console.log("Eliminado duplicado:", data.name);

    } else {

      seen.set(key, true);

    }

  }

  console.log("✅ Limpieza terminada");
}

clean();
