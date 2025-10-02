import React, { useState } from "react";

const JoystickLink = () => {
    // Defina o link fixo aqui
    const link = "https://wokwi.com/projects/443725712847581185";

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>🎮 Controle do Joystick</h1>
            <div>
                <span>Link do Joystick: </span>
                <a href={link} target="_blank" rel="noopener noreferrer">
                    {link}
                </a>
            </div>
            <br />
            <a href={link} target="_blank" rel="noopener noreferrer">
                Abrir Joystick
            </a>
        </div>
    );
};

const styles = {
    container: { padding: 20, textAlign: "center" },
    title: { marginBottom: 20 },
};

export default JoystickLink;
