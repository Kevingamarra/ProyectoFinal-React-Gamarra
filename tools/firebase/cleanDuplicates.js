import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "./config";

export async function cleanDuplicates() {
  const snapshot = await getDocs(collection(db, "products"));

  const seen = new Map();
  const duplicates = [];

  snapshot.docs.forEach((d) => {
    const data = d.data();

    if (seen.has(data.id)) {
      duplicates.push(d.id);
    } else {
      seen.set(data.id, d.id);
    }
  });

  console.log("Duplicados encontrados:", duplicates.length);

  for (const dupId of duplicates) {
    await deleteDoc(doc(db, "products", dupId));
    console.log("Eliminado:", dupId);
  }

  console.log("Limpieza terminada");
}
