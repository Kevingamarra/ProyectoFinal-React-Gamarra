import { collection, addDoc } from "firebase/firestore";
import { db } from "./config";

import {
  productosPerfumeria,
  productosCuidados,
  productosMaquillaje,
  productosRegalos
} from "../data/catalog";

const allProducts = [
  ...productosPerfumeria,
  ...productosCuidados,
  ...productosMaquillaje,
  ...productosRegalos
];

export async function uploadAllProducts() {
  const ref = collection(db, "products");

  for (const product of allProducts) {
    await addDoc(ref, product);
    console.log("Subido:", product.name);
  }

  console.log("Todos los productos subidos correctamente");
}
