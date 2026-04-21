const express = require('express');
const app = express();
const PORT = 3000;

const estudiante = {
    nombre: 'Juan Pérez',
    curso: 'Programación Web',
    estado: 'Activo',
    promedio: '18.5',
    ciclo: '5to Ciclo',
    correo: 'juan.perez@techsolutions.edu'
};

app.get('/', (req, res) => {
    res.send(`<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TechSolutions | Registro de Estudiantes</title>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;500;700&family=Syne:wght@700&display=swap" rel="stylesheet">
    <style>
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

        :root {
            --bg: #0a0e1a;
            --card: #111827;
            --border: #1e293b;
            --accent: #3b82f6;
            --accent2: #06b6d4;
            --green: #10b981;
            --text: #f1f5f9;
            --muted: #94a3b8;
        }

        body {
            font-family: 'Space Grotesk', sans-serif;
            background: var(--bg);
            color: var(--text);
            min-height: 100vh;
            overflow-x: hidden;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        /* Fondo animado */
        body::before {
            content: '';
            position: fixed;
            inset: 0;
            background:
                radial-gradient(ellipse 80% 50% at 20% 20%, rgba(59,130,246,0.12) 0%, transparent 60%),
                radial-gradient(ellipse 60% 60% at 80% 80%, rgba(6,182,212,0.08) 0%, transparent 60%);
            z-index: -1;
        }

        /* Líneas de cuadrícula */
        body::after {
            content: '';
            position: fixed;
            inset: 0;
            background-image:
                linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
            background-size: 60px 60px;
            z-index: -1;
        }

        .card {
            background: var(--card);
            border: 1px solid var(--border);
            border-radius: 24px;
            padding: 40px;
            width: 90%;
            max-width: 450px;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
            position: relative;
            backdrop-filter: blur(10px);
        }

        .card::before {
            content: '';
            position: absolute;
            top: -1px; left: -1px; right: -1px; bottom: -1px;
            background: linear-gradient(45deg, var(--accent), var(--accent2));
            z-index: -1;
            border-radius: 25px;
            opacity: 0.3;
        }

        h1 {
            font-family: 'Syne', sans-serif;
            font-size: 1.5rem;
            margin-bottom: 24px;
            background: linear-gradient(90deg, #fff, var(--muted));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            text-align: center;
        }

        .info-group {
            margin-bottom: 15px;
            border-bottom: 1px solid rgba(255,255,255,0.05);
            padding-bottom: 10px;
        }

        .label {
            color: var(--muted);
            font-size: 0.75rem;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        .value {
            font-size: 1.1rem;
            font-weight: 500;
            margin-top: 4px;
        }

        .badge {
            background: rgba(16, 185, 129, 0.1);
            color: var(--green);
            padding: 4px 12px;
            border-radius: 99px;
            font-size: 0.8rem;
            border: 1px solid rgba(16, 185, 129, 0.2);
        }
    </style>
</head>
<body>
    <div class="card">
        <h1>Perfil del Estudiante</h1>
        
        <div class="info-group">
            <p class="label">Nombre Completo</p>
            <p class="value">${estudiante.nombre}</p>
        </div>

        <div class="info-group">
            <p class="label">Curso Actual</p>
            <p class="value">${estudiante.curso}</p>
        </div>

        <div class="info-group">
            <p class="label">Correo Institucional</p>
            <p class="value" style="color: var(--accent)">${estudiante.correo}</p>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div class="info-group">
                <p class="label">Ciclo</p>
                <p class="value">${estudiante.ciclo}</p>
            </div>
            <div class="info-group">
                <p class="label">Promedio</p>
                <p class="value" style="color: var(--accent2)">${estudiante.promedio}</p>
            </div>
        </div>

        <div style="margin-top: 10px;">
            <span class="badge">● ${estudiante.estado}</span>
        </div>
    </div>
</body>
</html>`);
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});