import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import ItemListContainer from "./pages/ItemListContainer";
import ItemDetailContainer from "./pages/ItemDetailContainer";
import NotFound from "./pages/NotFound";

import { useState } from "react";

import Welcome from "./components/Welcome/Welcome";
import Navbar from "./components/Navbar/Navbar";
import CartOffcanvas from "./components/CartOffcanvas/CartOffcanvas";
import FloatingCartButton from "./components/FloatingCartButton/FloatingCartButton";
import WhatsAppFloat from "./components/WhatsAppFloat/WhatsAppFloat";

import { useCartContext } from "./context/CartContext";

export default function App() {

  const { cart, totalItems, subtotal, addToCart, removeOne, removeItem, clearCart } = useCartContext();

  const [q, setQ] = useState("");



  return (
    <>
      <Welcome />

      <Navbar cartCount={totalItems} query={q} onQueryChange={setQ} />

      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} q={q} />} />
        <Route path="/category/:categoryId" element={<ItemListContainer greeting="🌸 Descubrí tu universo de belleza ✨" />} />
        <Route path="/item/:itemId" element={<ItemDetailContainer />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <CartOffcanvas
        cart={cart}
        subtotal={subtotal}
        onAdd={addToCart}
        onRemoveOne={removeOne}
        onRemoveItem={removeItem}
        onClear={clearCart}
      />

      <FloatingCartButton count={totalItems} />

      <WhatsAppFloat />
    </>
  );
}
