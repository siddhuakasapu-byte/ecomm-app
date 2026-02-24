
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function Products1(){
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then(res => {
        setProducts(res.data.products);
      })
      }, []);


const handleAddToCart = () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn=="true") {
      navigate("/cart");
    } else {
      alert("Please login first!");
      navigate("/login");
    }
  };

  return(
    <>
    <Header />

      <section className="products">
        {products.map((p) => (
          <div className="product" key={p.id}>
            <img src={p.thumbnail} alt={p.title} />
            <h3>{p.title}</h3>
            <p>Category: {p.category}</p>
            <p>Price: ${p.price}</p>
            <button onClick={handleAddToCart}>Add to Cart</button>
          </div>
        ))}
      </section>

      <Footer />

    </>
  )
}

export default Products1;