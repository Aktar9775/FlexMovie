import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import HomePage from "./HomePage";
function Rout({ movies }) {
  const navigate = useNavigate();
  const [products, setProducts] = useState(null); // Dummy products
  const [items, setItems] = useState([]); // Backend products
  const [visibleCount, setVisibleCount] = useState(6);

  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [editId, setEditId] = useState(null);
  const [Image, setImage] = useState("");

  // Fetch dummy products
  useEffect(() => {
    // Step 1: Fetch JSON with movie IDs
    fetch("https://imdb.iamidiotareyoutoo.com/search?q=Spiderman")
      .then((res) => res.json())
      .then(async (data) => {
        const movies = data.description;

        // Step 2: Fetch each movie dynamically
        const moviePromises = movies.map((m) =>
          fetch(`https://imdb.iamidiotareyoutoo.com/search?tt=${m["#IMDB_ID"]}`)
            .then((res) => res.json())
            .then((movieData) => movieData.short)
        );

        const moviesData = await Promise.all(moviePromises);

        setProducts(moviesData); // set all movies in state
      })
      .catch((err) => console.error(err));
  }, []);
  // Fetch backend products
  const fetchProducts = async () => {
    try {
      const res = await fetch("/products");
      const data = await res.json();
      setItems(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Load more dummy products
  const loadMore = () => setVisibleCount((prev) => prev + 6);

  // Add / Update product
  const handleSubmit = async (e) => {
    e.preventDefault();
    const product = { title, description, category, Image };

    try {
      if (editId) {
        await fetch(`/products/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(product),
        });
        alert("Product Updated Successfully!");
        setEditId(null);
      } else {
        await fetch("/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(product),
        });
        alert("Product Added Successfully!");
      }
      setTitle("");
      setDescription("");
      setCategory("");
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  // Delete product with confirmation
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    try {
      await fetch(`/products/${id}`, { method: "DELETE" });
      alert("Product deleted!");
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  // Edit product
  const handleEdit = (item) => {
    setTitle(item.title);
    setDescription(item.description);
    setCategory(item.category);
    setImage(item.Image);
    setEditId(item.id);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
       <HomePage/>
       <h2>Trending Now</h2>
      <ul
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "20px",
        listStyle: "none",
        padding: "20px",
        margin: 0,
      }}
        >
  {products && products.length > 0 ? (
    products.slice(0, visibleCount).map((p, index) => (
      <li
        key={index}
        style={{
          backgroundColor: "#1c1c1c", // dark card
          borderRadius: "12px",
          overflow: "hidden",
          cursor: "pointer",
          boxShadow: "0 4px 15px rgba(0,0,0,0.5)",
          transition: "transform 0.3s, box-shadow 0.3s",
        }}
        onClick={() => navigate(`/movieDetails/${index}`, { state: { movie: p } })}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.05)";
          e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.7)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.5)";
        }}
      >
        {/* Poster */}
        <img
          src={p.image}
          alt={p.name}
          style={{
            width: "100%",
            height: "300px",
            objectFit: "cover",
          }}
        />

        {/* Movie Info */}
        <div style={{ padding: "10px", color: "#fff" }}>
          <h4 style={{ margin: "5px 0", fontSize: "1.1rem" }}>{p.name}</h4>
          <p style={{ fontSize: "0.85rem", opacity: 0.8, margin: "5px 0" }}>
            <strong>Actors:</strong> {p.actor?.map((a) => a.name).join(", ")}
          </p>
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#e50914", fontWeight: "600", fontSize: "0.85rem" }}
          >
            IMDb Link
          </a>
        </div>
      </li>
    ))
  ) : (
    <p style={{ color: "white" }}>Loading movies...</p>
  )}
</ul>


      {products && visibleCount < products.length && (
        <button onClick={loadMore}>Load More</button>
      )}

      <h1>{editId ? "Update Product" : "Add Product"}</h1>
      <form
        onSubmit={handleSubmit}
        style={{ marginBottom: "20px", display: "flex", gap: "20px" }}
      >
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />
        <input
          type="url"
          placeholder="Image URL"
          value={Image}
          onChange={(e) => setImage(e.target.value)}
          required
        />
        <button type="submit">
          {editId ? "Update Product" : "Add Product"}
        </button>
        {editId && (
          <button
            type="button"
            onClick={() => {
              setTitle("");
              setDescription("");
              setCategory("");
              setImage("");
              setEditId(null);
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <h3>Backend Products:</h3>
      <ul type="none" style={{ display: "flex", gap: "10px" }}>
        {items.map((item) => (
          <li key={item.id} style={{ marginBottom: "10px" }}>
            <img
              src={item.Image}
              alt="Not Found!!"
              height={200}
              width={200}
              style={{ borderRadius: "20px" }}
            />
            <br />
            {item.title}, {item.description}, {item.category} <br />
            <button onClick={() => handleDelete(item.id)}>Delete</button>
            <button
              onClick={() => handleEdit(item)}
              style={{ marginLeft: "20px" }}
            >
              Edit
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Rout;
