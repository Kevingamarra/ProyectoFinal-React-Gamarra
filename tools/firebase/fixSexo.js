import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "./config";

const masculinos = ["Kaiak","Homem","Essencial"];

export async function fixSexo() {
  const snapshot = await getDocs(collection(db,"products"));

  for (const d of snapshot.docs) {
    const data = d.data();

    const sexo = masculinos.includes(data.subcat)
      ? "masculina"
      : "femenina";

    await updateDoc(doc(db,"products",d.id),{ sexo });

    console.log("actualizado:",data.name);
  }

  console.log("sexo corregido");
}
