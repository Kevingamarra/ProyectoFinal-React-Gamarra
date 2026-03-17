import { db } from "../firebase/config";
import { collection, addDoc } from "firebase/firestore";

import {
  productosCuidados,
  productosMaquillaje,
  productosRegalos
} from "../data/catalog";

async function upload() {

  const products = [
    ...productosCuidados,
    ...productosMaquillaje,
    ...productosRegalos
  ];

  for (const p of products) {

    const product = {
      name: p.name,
      price: p.price,
      img: p.img,
      category: p.category || "cuidados",
      subcat: p.subcat || ""
    };

    await addDoc(collection(db, "products"), product);

    console.log("Subido:", product.name);
  }

  console.log("✅ Productos cargados a Firestore");
}

upload();
