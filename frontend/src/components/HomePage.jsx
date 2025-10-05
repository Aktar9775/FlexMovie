import React from "react";



function HomePage({ movies }) {
 

  // You can create categories dynamically if needed
  

  return (
    <div
     
    >
      {/* Header */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 40px",
          position: "sticky",
          top: 0,
          zIndex: 100,
          
        }}
      >
        <h1 style={{ fontSize: "1.8rem", fontWeight: "bold" }}>MyTheator</h1>
        <nav>
          <a href="/" style={{ color: "#fff", marginRight: "20px" }}>
            Home
          </a>
          <a href="/" style={{ color: "#fff", marginRight: "20px" }}>
            Movies
          </a>
          <a href="/" style={{ color: "#fff" }}>
            Series
          </a>
        </nav>
      </header>

      {/* Featured Banner */}
      

      {/* Movie Categories */}
     
      
    </div>
  );
}

export default HomePage;
