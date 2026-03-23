// Ecommerce.js
import { useEffect, useState } from "react";

export default function Ecommerce() {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products/1")
      .then(res => res.json())
      .then(data => setProduct(data));
  }, []);

  if (!product) return <p>Cargando...</p>;

  return (
    <div>
      <h3>{product.title}</h3>
      <img src={product.image} width="100" />
      <p>${product.price}</p>
    </div>
  );
}