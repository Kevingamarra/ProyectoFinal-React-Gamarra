import { db } from "../firebase/config";
import { collection, addDoc } from "firebase/firestore";

import {
  productosPerfumeria
} from "../data/catalog";

async function upload() {

  for (const p of productosPerfumeria) {

    const product = {
      name: p.name,
      price: p.price,
      img: p.img,
      category: "perfumeria",
      subcat: p.subcat,
      aromas: p.aromas || [],
      sexo: ["Kaiak","Essencial","Homem"].includes(p.subcat) ? "masculina" : "femenina"
    };

    await addDoc(collection(db, "products"), product);

    console.log("Perfume subido:", product.name);
  }

  console.log("✅ Perfumería cargada en Firestore");
}

upload();
