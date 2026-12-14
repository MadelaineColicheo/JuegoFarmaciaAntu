# Laboratorio Antü: Misión Seguridad del Paciente

Videojuego educativo 3D para navegador, preparado para GitHub Pages. El modo elegido es **evaluación**: cada etapa presenta cinco preguntas, retroalimentación explicativa y una calificación.

## Seis etapas

1. **Unidades y conversiones:** g, mg, µg y mL; diferencia entre masa y volumen.
2. **Concentraciones y porcentajes:** mg/mL y porcentajes m/m, m/V y V/V.
3. **Cálculos de dosis:** ejercicios hipotéticos de cantidad, concentración, volumen y mg/kg.
4. **Farmacología dermatológica:** cremas, ungüentos, geles, corticoides tópicos, antimicóticos y concentraciones.
5. **Dispensación y práctica técnica en Chile:** escalamiento de discrepancias, FEFO, lote, vencimiento y cadena de frío.
6. **Evaluación integradora:** unidades, concentraciones, cálculos, dermatología y seguridad.

Cada respuesta correcta suma 100 XP. Se requiere **70%** para aprobar una etapa. Cada pregunta entrega una explicación.

## Ejecutar localmente

En la carpeta del proyecto ejecuta `python -m http.server 8000` y abre `http://localhost:8000`. Se requiere servidor local porque el juego utiliza módulos JavaScript.

## Publicar en GitHub Pages

1. Crea un repositorio, por ejemplo `laboratorio-antu`.
2. Sube `index.html`, `styles.css`, `game.js` y `README.md` a la raíz.
3. En **Settings → Pages**, selecciona **Deploy from a branch**, rama `main`, carpeta `/ (root)`.
4. Guarda y espera la URL pública de GitHub Pages.

No requiere compilación ni servidor propio. Three.js se carga desde jsDelivr y las fuentes desde Google Fonts, por lo que la primera carga requiere Internet.

## Controles

- PC: `W`, `A`, `S`, `D` para moverse; `E` para iniciar una evaluación; `Esc` para pausa.
- Móvil: pad táctil y botón **Interactuar**.
- Acércate a los marcadores luminosos para iniciar cada etapa.

## Características

- **Escenario 3D visible desde el menú**: Al abrir el juego, verás el laboratorio rotando suavemente de fondo.
- **Guardado automático**: El progreso y el ranking se guardan en `localStorage` del navegador.
- **Exportar resultados**: El botón **Guardar** descarga un TXT con tus resultados.
- **Accesibilidad**: Narración de preguntas en voz alta (opcional).

## Alcance y seguridad

Este juego es un recurso de práctica académica, no un sistema de prescripción ni una guía clínica. Los ejercicios de dosis y mg/kg son hipotéticos y no deben trasladarse a pacientes. No se entregan recomendaciones de tratamiento individual.

El contenido toma como contexto la práctica técnica farmacéutica en Chile, pero no sustituye la revisión de normativa sanitaria chilena vigente, fichas técnicas autorizadas, protocolos institucionales ni supervisión del Químico Farmacéutico. Verifica las fuentes oficiales del MINSAL y del ISP antes de usarlo en una evaluación formal. Se recomienda revisión docente y bibliográfica de todas las preguntas.
