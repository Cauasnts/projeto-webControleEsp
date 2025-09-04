import React, { useState, useEffect } from "react";

export default function Temp_Umid() {
  const [dados, setDados] = useState({ temperatura: null, umidade: null });

  useEffect(() => {
    const fetchDados = async () => {
      try {
        const res = await fetch("http://localhost:3000");
        const data = await res.json();
        setDados({ temperatura: data.temperatura, umidade: data.umidade });
      } catch (err) {
        console.error("Erro ao buscar dados:", err);
        setDados({ temperatura: "Erro", umidade: "Erro" });
      }
    };

    fetchDados();
    const intervalo = setInterval(fetchDados, 5000);
    return () => clearInterval(intervalo);
  }, []);

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #1a1a1a, #222)",
        padding: "24px",
        borderRadius: "16px",
        color: "#fff",
        boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
        maxWidth: "400px",
        margin: "0 auto",
        textAlign: "center",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h2 style={{ marginBottom: "20px", fontSize: "1.6rem" }}>
        🌡️ Temperatura & 💧 Umidade
      </h2>

      {/* Temperatura */}
      <div
        style={{
          marginBottom: "16px",
          display: "flex",
          justifyContent: "space-between",
          padding: "12px",
          background: "rgba(255,255,255,0.05)",
          borderRadius: "10px",
        }}
      >
        <span style={{ fontWeight: 600 }}>Temperatura:</span>
        <span
          style={{
            fontWeight: 700,
            color:
              dados.temperatura === "Erro"
                ? "#ff4d4d"
                : dados.temperatura !== null
                ? "#ffb347"
                : "#aaa",
          }}
        >
          {dados.temperatura !== null && dados.temperatura !== "Erro"
            ? `${dados.temperatura} °C`
            : dados.temperatura === "Erro"
            ? "Erro ao carregar"
            : "Carregando..."}
        </span>
      </div>

      {/* Umidade */}
      <div
        style={{
          marginBottom: "20px",
          display: "flex",
          justifyContent: "space-between",
          padding: "12px",
          background: "rgba(255,255,255,0.05)",
          borderRadius: "10px",
        }}
      >
        <span style={{ fontWeight: 600 }}>Umidade:</span>
        <span
          style={{
            fontWeight: 700,
            color:
              dados.umidade === "Erro"
                ? "#ff4d4d"
                : dados.umidade !== null
                ? "#4fc3f7"
                : "#aaa",
          }}
        >
          {dados.umidade !== null && dados.umidade !== "Erro"
            ? `${dados.umidade} %`
            : dados.umidade === "Erro"
            ? "Erro ao carregar"
            : "Carregando..."}
        </span>
      </div>

      {/* Botão Wokwi */}
      <a
        href="https://wokwi.com/projects/366828634799930370"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-block",
          padding: "12px 20px",
          background: "#3b82f6",
          color: "#fff",
          borderRadius: "12px",
          textDecoration: "none",
          fontWeight: 600,
          transition: "background 0.3s ease",
        }}
        onMouseOver={(e) => (e.target.style.background = "#2563eb")}
        onMouseOut={(e) => (e.target.style.background = "#3b82f6")}
      >
        🚀 Acessar Projeto Wokwi
      </a>
    </div>
  );
}
