# Laboratorio Antü: Misión Seguridad del Paciente

Videojuego educativo para navegador, preparado para GitHub Pages. El modo elegido es **evaluación**: cada etapa presenta cinco preguntas, retroalimentación explicativa y una calificación.

## Seis etapas

1. **Unidades y conversiones:** g, mg, µg y mL; diferencia entre masa y volumen.
2. **Concentraciones y porcentajes:** mg/mL y porcentajes m/m, m/V y V/V.
3. **Cálculos de dosis:** ejercicios hipotéticos de cantidad, concentración, volumen y mg/kg.
4. **Farmacología dermatológica:** cremas, ungüentos, geles, corticoides tópicos, antimicóticos y concentraciones.
5. **Dispensación y práctica técnica en Chile:** escalamiento de discrepancias, FEFO, lote, vencimiento y cadena de frío.
6. **Evaluación integradora:** unidades, concentraciones, cálculos, dermatología y seguridad.

Cada respuesta correcta suma 100 XP. Se requiere **70%** para aprobar una etapa. Cada pregunta entrega una explicación.

## Personaje

Controlas a un **Químico Farmacéutico** con delantal blanco, estetoscopio y cruz médica. El personaje se mueve por el mapa del laboratorio al hacer clic en cada estación, con animación de rebote mientras camina.

## Ejecutar localmente

En la carpeta del proyecto ejecuta `python -m http.server 8000` y abre `http://localhost:8000`. Se requiere servidor local porque el juego utiliza módulos JavaScript.

## Publicar en GitHub Pages

1. Crea un repositorio, por ejemplo `laboratorio-antu`.
2. Sube `index.html`, `styles.css`, `game.js` y `README.md` a la raíz.
3. En **Settings → Pages**, selecciona **Deploy from a branch**, rama `main`, carpeta `/ (root)`.
4. Guarda y espera la URL pública de GitHub Pages.

No requiere compilación ni servidor propio. Las fuentes se cargan desde Google Fonts, por lo que la primera carga requiere Internet.

## Controles

- Haz clic en cualquier estación del mapa para mover al químico farmacéutico.
- El personaje caminará automáticamente hacia la estación seleccionada.
- Al llegar, se abrirá la evaluación correspondiente.
- Selecciona una respuesta y confirma.
- Completa las 6 misiones para obtener el certificado.

## Guardado

El progreso y el ranking se guardan en `localStorage` del navegador. El botón **Guardar** descarga un TXT. GitHub Pages no permite escribir un TXT compartido en el servidor; el ranking de esta versión es local y no sincroniza dispositivos.

## Características

- **Interfaz 2D**: Funciona en cualquier navegador sin necesidad de WebGL.
- **Personaje animado**: Químico farmacéutico con delantal, estetoscopio y animación de movimiento.
- **Mapa interactivo**: 6 estaciones con marcadores luminosos.
- **Guardado automático**: El progreso se guarda automáticamente en cada acción.
- **Exportar resultados**: Descarga un TXT con tus resultados.
- **Accesibilidad**: Narración de preguntas en voz alta (opcional).
- **Responsive**: Funciona en desktop y móvil.

## Alcance y seguridad

Este juego es un recurso de práctica académica, no un sistema de prescripción ni una guía clínica. Los ejercicios de dosis y mg/kg son hipotéticos y no deben trasladarse a pacientes. No se entregan recomendaciones de tratamiento individual.

El contenido toma como contexto la práctica técnica farmacéutica en Chile, pero no sustituye la revisión de normativa sanitaria chilena vigente, fichas técnicas autorizadas, protocolos institucionales ni supervisión del Químico Farmacéutico. Verifica las fuentes oficiales del MINSAL y del ISP antes de usarlo en una evaluación formal. Se recomienda revisión docente y bibliográfica de todas las preguntas.
