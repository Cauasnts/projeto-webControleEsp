import React, { useState, useEffect } from "react";
import { enderecoServidor } from "../../utils";
import "../index.css";

export default function TelaLED() {
  const [statusLed, setStatusLed] = useState("Desconhecido");

  const buscarStatus = async () => {
    try {
      const response = await fetch(`${enderecoServidor}`);
      const dados = await response.json();
      setStatusLed(dados.status);
    } catch (error) {
      console.error("Erro ao buscar status do LED:", error);
    }
  };

  const enviarComando = async (comando) => {
    try {
      const response = await fetch(`${enderecoServidor}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ comando }),
      });
      await response.json();
      buscarStatus();
    } catch (error) {
      console.error("Erro ao enviar comando:", error);
    }
  };

  useEffect(() => {
    buscarStatus();
    const intervalo = setInterval(buscarStatus, 5000);
    return () => clearInterval(intervalo);
  }, []);

  const ledOn = statusLed === "ligado";

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>💡 Controle do LED</h1>
      <h3 style={styles.status}>
        STATUS DO LED:{" "}
        <span style={{ color: ledOn ? "#4ade80" : "#f87171", fontWeight: "bold" }}>
          {ledOn ? "Ligado" : "Desligado"}
        </span>
      </h3>

      <div style={styles.buttonGroup}>
        <button
          style={{
            ...styles.button,
            backgroundColor: "#4ade80",
            opacity: ledOn ? 0.6 : 1,
          }}
          onClick={() => enviarComando("ligado")}
          disabled={ledOn}
        >
          Ligar
        </button>
        <button
          style={{
            ...styles.button,
            backgroundColor: "#f87171",
            opacity: !ledOn ? 0.6 : 1,
          }}
          onClick={() => enviarComando("desligado")}
          disabled={!ledOn}
        >
          Desligar
        </button>
        <a
          href="https://wokwi.com/projects/438099691685256193"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            ...styles.button,
            backgroundColor: "#3b82f6",
            textDecoration: "none",
          }}
        >
          🚀 Wokwi
        </a>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 400,
    margin: "20px auto",
    padding: 24,
    background: "linear-gradient(135deg, #1a1a1a, #222)",
    color: "#fff",
    fontFamily: "system-ui, Avenir, Helvetica, Arial, sans-serif",
    borderRadius: 16,
    textAlign: "center",
    boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
  },
  title: {
    fontSize: "1.8rem",
    marginBottom: 12,
  },
  status: {
    fontWeight: 600,
    marginBottom: 24,
    fontSize: "1.2rem",
  },
  buttonGroup: {
    display: "flex",
    justifyContent: "center",
    gap: 12,
    flexWrap: "wrap",
  },
  button: {
    flex: 1,
    minWidth: "100px",
    padding: "12px 18px",
    border: "none",
    borderRadius: 10,
    color: "#fff",
    fontWeight: 600,
    fontSize: "1rem",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
};
