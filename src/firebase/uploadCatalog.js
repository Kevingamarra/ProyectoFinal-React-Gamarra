import { collection, addDoc } from "firebase/firestore";
import { db } from "./config";

export async function uploadCatalog() {
  const ref = collection(db, "products");

  for (const p of catalog) {
    await addDoc(ref, p);
    console.log("subido:", p.name);
  }

  console.log("catalogo cargado");
}
