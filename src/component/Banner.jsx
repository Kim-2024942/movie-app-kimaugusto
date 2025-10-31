import React from "react";

export default function Banner() {
  // Example: pick first movie for banner
  const featuredMovie = {
    title: "Avengers",
    description: "Earth's mightiest heroes must come together to save the planet.",
    image: "/Avengers.png",
  };

  return (
    <div
      className="banner"
      style={{
        backgroundImage: `url(${featuredMovie.image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
        padding: "60px 20px",
        borderRadius: "10px",
        marginBottom: "20px",
      }}
    >
      <h1 style={{ fontSize: "2.5rem" }}>{featuredMovie.title}</h1>
      <p style={{ maxWidth: "600px" }}>{featuredMovie.description}</p>
    </div>
  );
}
