import { useState, useEffect } from "react";
import { enderecoServidor } from "../../utils";

export default function BoiaStatus() {
  const [statusBoia, setStatusBoia] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const buscarStatus = async () => {
    try {
      const resposta = await fetch(`${enderecoServidor}/api/statusBoia`);
      if (!resposta.ok) throw new Error("Falha na busca de dados da boia.");
      const dados = await resposta.json();
      setStatusBoia(dados.statusBoia);
      setLoading(false);
      setError(null);
    } catch (err) {
      console.error("Erro ao buscar dados da boia:", err);
      setError("Não foi possível carregar o status da boia. Tente novamente.");
      setLoading(false);
    }
  };

  useEffect(() => {
    buscarStatus();
    const intervalo = setInterval(buscarStatus, 5000);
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
      <h1 style={{ marginBottom: "20px", fontSize: "1.6rem" }}>🌊 Nível de Água</h1>

      {loading && (
        <p style={{ color: "#aaa", fontStyle: "italic" }}>Carregando status...</p>
      )}
      {error && (
        <p style={{ color: "#ff4d4d", fontWeight: 600 }}>{error}</p>
      )}

      {!loading && !error && (
        <>
          <p style={{ fontSize: "1.2rem", fontWeight: 600, marginBottom: "16px" }}>
            Status da Boia:{" "}
            <span
              style={{
                fontWeight: "bold",
                color: statusBoia === "ALTO" ? "#4ade80" : "#f87171",
              }}
            >
              {statusBoia === "ALTO" ? "ALTO" : "BAIXO"}
            </span>
          </p>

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
        </>
      )}
    </div>
  );
}
