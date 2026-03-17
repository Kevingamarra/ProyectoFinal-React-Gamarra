import { db } from "../firebase/config";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";

async function clear() {
  const snapshot = await getDocs(collection(db, "products"));

  for (const d of snapshot.docs) {
    await deleteDoc(doc(db, "products", d.id));
    console.log("Eliminado:", d.id);
  }

  console.log("🔥 Firestore limpio");
}

clear();
