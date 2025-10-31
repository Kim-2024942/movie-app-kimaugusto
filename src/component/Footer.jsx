import React from "react";

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <p>🎥 MovieApp © {new Date().getFullYear()} | Built with ❤️ by Kim Augusto</p>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#181818",
    color: "#aaa",
    textAlign: "center",
    padding: "15px 0",
    borderTop: "2px solid #333",
    marginTop: "40px",
  },
};
