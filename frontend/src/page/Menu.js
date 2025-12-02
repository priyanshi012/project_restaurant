import React, { useEffect, useState } from "react";
import axios from "axios";

const Menu = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:5500/product");
        setProducts(response.data || []);
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (products.length === 0) {
    return <p>No products available.</p>;
  }

  return (
    <div className="menu">
      {products.map((item) => {
        if (!item) return null;

        return (
          <div key={item._id || Math.random()} className="product-card">
            <img
              src={item.image || "/placeholder.png"}
              alt={item.name || "Product"}
            />
            <h3>{item.name || "Unnamed Product"}</h3>
            <p>Price: ₹{item.price || "N/A"}</p>
            <p>{item.description || "No description available."}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Menu;
