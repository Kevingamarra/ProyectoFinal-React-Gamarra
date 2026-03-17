import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "./config";

export async function cleanProducts() {
  const snapshot = await getDocs(collection(db, "products"));

  const seen = new Set();

  for (const d of snapshot.docs) {
    const data = d.data();

    const key = data.name + "_" + data.subcat;

    if (seen.has(key)) {
      await deleteDoc(doc(db, "products", d.id));
      console.log("duplicado eliminado:", data.name);
    } else {
      seen.add(key);
    }
  }

  console.log("Firestore limpio");
}
