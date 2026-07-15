import React, { useState } from "react";

export default function App() {
  const [mostrarIngredientes, setMostrarIngredientes] = useState(false);

  const nombreProducto = "Producto Ejemplo";
  const precioProducto = 18592.50;
  const ingredientes = ["Ingrediente 1", "Ingrediente 2", "Ingrediente 3"];

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: 20, maxWidth: 300, margin: "auto", textAlign: "center", border: "1px solid #ddd", borderRadius: 8 }}>
      <h2>{nombreProducto}</h2>
      <p style={{ fontSize: 24, fontWeight: "bold" }}>${precioProducto.toFixed(2)}</p>
      <button
        onClick={() => setMostrarIngredientes(!mostrarIngredientes)}
        style={{
          padding: "10px 20px",
          fontSize: 16,
          cursor: "pointer",
          borderRadius: 5,
          border: "none",
          backgroundColor: "#0070f3",
          color: "white",
          marginTop: 10
        }}
      >
        Ingredientes
      </button>
      {mostrarIngredientes && (
        <div
          style={{
            marginTop: 15,
            padding: 15,
            backgroundColor: "#e0f7fa",
            borderRadius: 10,
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            position: "relative",
            display: "inline-block"
          }}
        >
          <div style={{ fontWeight: "bold", marginBottom: 8 }}>Ingredientes:</div>
          <ul style={{ listStyleType: "none", paddingLeft: 0, margin: 0 }}>
            {ingredientes.map((ing, i) => (
              <li key={i}>{ing}</li>
            ))}
          </ul>
          <div
            style={{
              position: "absolute",
              top: "-10px",
              left: "50%",
              transform: "translateX(-50%)",
              width: 0,
              height: 0,
              borderLeft: "10px solid transparent",
              borderRight: "10px solid transparent",
              borderBottom: "10px solid #e0f7fa"
            }}
          />
        </div>
      )}
    </div>
  );
}
