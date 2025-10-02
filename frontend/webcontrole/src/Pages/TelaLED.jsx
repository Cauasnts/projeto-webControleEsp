import React, { useState, useEffect } from "react";
import { enderecoServidor } from "../../utils";
import "../index.css";

export default function TelaLED() {
  const [statusLed, setStatusLed] = useState("Desconhecido");
  const [enviandoComando, setEnviandoComando] = useState(false); // Controla o estado de envio

  const buscarStatus = async () => {
    try {
      const response = await fetch(`${enderecoServidor}`);
      if (!response.ok) {
        throw new Error(`Erro HTTP: ${response.status}`);
      }
      const dados = await response.json();
      setStatusLed(dados.status);
    } catch (error) {
      console.error("❌ Erro ao buscar status do LED. Verifique a URL e o servidor.", error);
      setStatusLed("Erro de Conexão");
    }
  };

  const enviarComando = async (comando) => {
    setEnviandoComando(true); // Inicia o loading

    try {
      const response = await fetch(`${enderecoServidor}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ comando }),
      });

      if (!response.ok) {
        throw new Error(`Erro HTTP ao enviar comando: ${response.status}`);
      }
      
      console.log(`✅ Comando '${comando}' enviado. Status: ${response.status}`);
      await buscarStatus(); // Atualiza o status após o comando
    } catch (error) {
      console.error(`❌ Erro ao enviar comando '${comando}':`, error);
    } finally {
      setEnviandoComando(false); // Finaliza o loading
    }
  };

  useEffect(() => {
    buscarStatus();
    const intervalo = setInterval(buscarStatus, 5000);
    return () => clearInterval(intervalo);
  }, []);

  const ledOn = statusLed === "ligado";
  // Desabilita os botões se um comando já estiver em progresso
  const desabilitado = enviandoComando; 

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>💡 Controle do LED</h1>
      <h3 style={styles.status}>
        STATUS DO LED:{" "}
        <span style={{ color: ledOn ? "#4ade80" : "#f87171", fontWeight: "bold" }}>
          {statusLed === "Desconhecido" ? "Aguardando..." : (ledOn ? "Ligado" : "Desligado")}
        </span>
      </h3>
      {enviandoComando && <p style={styles.loadingText}>Enviando comando...</p>}

      <div style={styles.buttonGroup}>
        {/* BOTÃO LIGAR */}
        <button
          style={{
            ...styles.button,
            backgroundColor: "#4ade80",
            opacity: ledOn ? 0.7 : 1, 
          }}
          onClick={() => enviarComando("ligado")}
          disabled={desabilitado} 
        >
          Ligar
        </button>
        
        {/* BOTÃO DESLIGAR */}
        <button
          style={{
            ...styles.button,
            backgroundColor: "#f87171",
            opacity: !ledOn ? 0.7 : 1,
          }}
          onClick={() => enviarComando("desligado")}
          disabled={desabilitado} 
        >
          Desligar
        </button>
        
        {/* Botão Wokwi (Link) */}
        <a
          href="https://wokwi.com/projects/438099691685256193"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            ...styles.button,
            backgroundColor: "#3b82f6",
            textDecoration: "none",
            opacity: desabilitado ? 0.7 : 1,
          }}
        >
          🚀 Wokwi - Envia
        </a>
        <a
          href="https://wokwi.com/projects/438623451663340545"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            ...styles.button,
            backgroundColor: "#3b82f6",
            textDecoration: "none",
            opacity: desabilitado ? 0.7 : 1,
          }}
        >
          🚀 Wokwi - Recebe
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
    // Adicionado zIndex para garantir que o container não seja sobreposto
    position: 'relative', 
    zIndex: 1, 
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
  loadingText: {
    color: '#ffc107',
    marginBottom: 10,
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
    // Adicionado zIndex alto para garantir que o botão fique em cima de qualquer sobreposição
    position: 'relative', 
    zIndex: 10, 
  },
};