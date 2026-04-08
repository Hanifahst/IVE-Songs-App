function Song({ title, image, isFavorite, toggleFavorite }) {
  return (
    <div style={{
        width: "180px",
        background: "#ffebfb",
        borderRadius: "15px",
        padding: "15px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        textAlign: "center"
    }}
    
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}

    >
      
        <img
            src={image}
            alt={title}
            style={{
            width: "100%",
            borderRadius: "10px"
            }}
        />

        <h4 style={{ margin: "10px 0" }}>{title}</h4>

        <button
            onClick={toggleFavorite}
            style={{
                fontSize: "22px",
                border: "none",
                background: "none",
                cursor: "pointer",
                color: isFavorite ? "gold" : "gray",
                transition: "0.2s"
            }}
        >
            {isFavorite ? "⭐" : "☆"}
        </button>
    </div>
  );
}

export default Song;