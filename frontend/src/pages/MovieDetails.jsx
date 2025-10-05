import { useLocation } from "react-router-dom";
import { useRef, useState } from "react";

function MovieDetails() {
  const { state } = useLocation();
  const movie = state?.movie;

  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  if (!movie) return <h2>No movie data</h2>;

  // Toggle mute/unmute
  const handlePlayWithSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.play();
      setIsMuted(false);
    }
  };

  return (
    <div
      style={{
        position: "relative",
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
        color: "white",
      }}
    >
      {/* Fullscreen Background Trailer */}
      <video
      ref={videoRef}
      src="/trailer/spider.mp4"
      autoPlay
      muted
      loop
      playsInline
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "130%",
        height: "100%",
        objectFit: "cover",
        zIndex: 0,
      }}
    />

{/* Transparent gradient (lighter) */}
<div
  style={{
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background:
      "linear-gradient(to right, rgba(0,0,0,0.6) 25%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0.5) 100%)",
    zIndex: -1,
  }}
/>


      {/* Foreground Content */}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          height: "100%",
          padding: "0 5%",
          
      background: "linear-gradient(to right, rgba(0, 0, 7, 0.92), rgba(192, 210, 247, 0))",
        }}
      >
        {/* Poster */}
        <div style={{ flex: "0 0 300px", marginRight: "40px" }}>
          <img
            src={movie.image}
            alt={movie.name}
            style={{
              width: "100%",
              borderRadius: "12px",
              boxShadow: "0 8px 30px rgba(0,0,0,0.7)",
            }}
          />
        </div>

        {/* Movie Info */}
        <div style={{ flex: 1, maxWidth: "700px" }}>
          <h1
            style={{
              fontSize: "3rem",
              fontWeight: "bold",
              marginBottom: "20px",
            }}
          >
            {movie.name}
          </h1>

          <p style={{ fontSize: "1.1rem", marginBottom: "15px" }}>
            <b>Actors:</b> {movie.actor?.map((a) => a.name).join(", ")}
          </p>

          <p style={{ fontSize: "1rem", opacity: 0.8, marginBottom: "25px" }}>
            Watch the exclusive trailer and explore details about{" "}
            {movie.name}.
          </p>

          {/* Action Buttons */}
          <div style={{ display: "flex", gap: "15px" }}>
            {isMuted && (
              <button
                style={{
                  backgroundColor: "#00a8e1",
                  border: "none",
                  padding: "12px 28px",
                  borderRadius: "8px",
                  color: "white",
                  fontSize: "1rem",
                  cursor: "pointer",
                  fontWeight: "600",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.5)",
                  transition: "all 0.3s ease",
                }}
                onClick={handlePlayWithSound}
              >
                ▶ Play with Sound
              </button>
            )}

            <a
              href={movie.url}
              target="_blank"
              rel="noreferrer"
              style={{
                backgroundColor: "transparent",
                border: "2px solid #fff",
                padding: "12px 28px",
                borderRadius: "8px",
                color: "white",
                fontSize: "1rem",
                fontWeight: "600",
                textDecoration: "none",
                transition: "all 0.3s ease",
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = "#fff";
                e.target.style.color = "#000";
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = "transparent";
                e.target.style.color = "#fff";
              }}
            >
              IMDb Page
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
