import React, { useEffect } from "react";

export default function TrailerModal({ trailerUrl, onClose }) {
  // 🧠 Convert any YouTube link into an embeddable autoplay URL
  const getEmbedUrl = (url) => {
    try {
      const videoId = new URL(url).searchParams.get("v");
      return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    } catch {
      // Fallback for raw YouTube links or search results
      if (url.includes("watch?v=")) {
        const videoId = url.split("watch?v=")[1];
        return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
      } else if (url.includes("youtu.be/")) {
        const videoId = url.split("youtu.be/")[1];
        return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
      } else {
        return url; // fallback, not YouTube
      }
    }
  };

  const embedUrl = getEmbedUrl(trailerUrl);

  // ✋ Close modal when pressing ESC
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <iframe
          width="100%"
          height="400"
          src={embedUrl}
          title="Movie Trailer"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
          style={styles.video}
        ></iframe>

        <button onClick={onClose} style={styles.closeBtn}>
          ✖ Close
        </button>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  modal: {
    backgroundColor: "#000",
    padding: "20px",
    borderRadius: "10px",
    position: "relative",
    width: "80%",
    maxWidth: "800px",
  },
  video: {
    borderRadius: "10px",
  },
  closeBtn: {
    position: "absolute",
    top: "10px",
    right: "10px",
    backgroundColor: "red",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    padding: "5px 10px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
