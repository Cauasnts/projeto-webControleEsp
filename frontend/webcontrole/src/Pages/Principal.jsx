import React, { useState } from 'react';
import { Link, Routes, Route } from 'react-router-dom';
import { PiHouseBold } from "react-icons/pi";
import { MdMenu, MdClose } from "react-icons/md";
import TelaLed from '../Pages/TelaLed';
import BoiaStatus from '../Pages/BoiaStatus';
import Temp_Umid from '../Pages/Temp_Umid';
import SensorSolo from '../Pages/SensorSolo';
import JoystickLinktickLink from '../Pages/Joystick';

const styles = {
  container: {
    maxWidth: 320,
    margin: "auto",
    padding: 20,
    backgroundColor: "#121212",
    color: "rgba(255, 255, 255, 0.87)",
    fontFamily: "system-ui, Avenir, Helvetica, Arial, sans-serif",
    borderRadius: 10,
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
  },
  title: {
    fontSize: "2.5rem",
    marginBottom: 8,
  },
  status: {
    fontWeight: 500,
    marginBottom: 20,
  },
  buttonGroup: {
    display: "flex",
    justifyContent: "center",
    gap: 12,
  },
  button: {
    flex: 1,
    padding: "0.75em 1.2em",
    border: "none",
    borderRadius: 8,
    color: "#fff",
    fontWeight: 600,
    fontSize: "1rem",
    cursor: "pointer",
    transition: "opacity 0.3s ease",
  },
  sidebar: {
    position: "fixed",
    left: 0,
    top: 0,
    width: 240,
    height: "100vh",
    backgroundColor: "#242424",
    padding: 20,
    borderRadius: "0 10px 10px 0",
    boxShadow: "2px 0 12px rgba(0,0,0,0.5)",
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  link: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: 10,
    borderRadius: 8,
    color: "#fff",
    textDecoration: "none",
    transition: "background 0.3s ease",
  },
};

export default function Principal() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar Responsivo */}
      {menuAberto && (
        <section style={styles.sidebar}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontWeight: 700, fontSize: 20 }}>Menu</span>
            <button onClick={() => setMenuAberto(false)}>
              <MdClose className="w-6 h-6" />
            </button>
          </div>
          <nav style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <Link to="/telaLed" style={styles.link} onClick={() => setMenuAberto(false)}>
              <PiHouseBold /> Tela LED
            </Link>
            <Link to="/statusBoia" style={styles.link} onClick={() => setMenuAberto(false)}>
              <PiHouseBold /> Tela Boia
            </Link>
            <Link to="/tempUmid" style={styles.link} onClick={() => setMenuAberto(false)}>
              <PiHouseBold /> Temp & Umid
            </Link>
            <Link to="/SensorSolo" style={styles.link} onClick={() => setMenuAberto(false)}>
              <PiHouseBold /> Sensor Solo
            </Link>
            <Link to="/joystick" style={styles.link} onClick={() => setMenuAberto(false)}>
              <PiHouseBold /> Joystick
            </Link>
          </nav>
        </section>
      )}

      {/* Conteúdo principal */}
      <section style={{ flex: 1, padding: 20, marginLeft: menuAberto ? 260 : 0, transition: "margin-left 0.3s ease" }}>
        <header style={{ marginBottom: 20 }}>
          <button onClick={() => setMenuAberto(!menuAberto)} style={{ marginBottom: 10 }}>
            <MdMenu className="w-7 h-7" />
          </button>
        </header>
        <main style={styles.container}>
          <Routes>
            <Route path="/" element={<TelaLed />} />
            <Route path="/telaLed" element={<TelaLed />} />
            <Route path="/statusBoia" element={<BoiaStatus />} />
            <Route path="/tempUmid" element={<Temp_Umid />} />
            <Route path="/SensorSolo" element={<SensorSolo />} />
          <Route path= "/Joystick" element={<JoystickLinktickLink />} key="Joystick" />
          </Routes>
        </main>
      </section>
    </div>
  );
}
