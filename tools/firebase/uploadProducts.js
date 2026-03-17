import { collection, addDoc } from "firebase/firestore";
import { db } from "./config";
import { productosPerfumeria } from "../data/catalog";

export async function uploadProducts() {
  const col = collection(db, "products");

  for (const product of productosPerfumeria) {
    await addDoc(col, product);
    console.log("Subido:", product.name);
  }

  console.log("Todos los productos subidos");
}
