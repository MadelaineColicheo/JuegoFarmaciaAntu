const $ = (id) => document.getElementById(id);
const STORAGE_KEY = "pharmaQuest2D_save_v1";
const RANK_KEY = "pharmaQuest2D_ranking_v1";

const missions = [
  {id:1,title:"Misión 1 · Unidades y conversiones",zone:"Laboratorio de unidades",topic:"Metrología farmacéutica",description:"Distingue masa, volumen y equivalencias del sistema métrico.",questions:[
    {q:"¿A cuántos miligramos equivalen 2,5 gramos?",o:["25 mg","250 mg","2.500 mg","25.000 mg"],a:2,e:"1 g = 1.000 mg. Entonces 2,5 g × 1.000 = 2.500 mg."},
    {q:"¿Qué unidad expresa volumen?",o:["mg","g","mL","µg"],a:2,e:"El mililitro (mL) es una unidad de volumen. mg, g y µg expresan masa."},
    {q:"¿Cuántos microgramos (µg) hay en 1 miligramo (mg)?",o:["10 µg","100 µg","1.000 µg","10.000 µg"],a:2,e:"1 mg = 1.000 µg. Es importante respetar los prefijos y escribir las unidades."},
    {q:"Una etiqueta indica 0,75 g. ¿Cómo se expresa esa masa en mg?",o:["7,5 mg","75 mg","750 mg","7.500 mg"],a:2,e:"0,75 g × 1.000 mg/g = 750 mg."},
    {q:"¿Cuál afirmación es correcta?",o:["1 mL siempre equivale a 1 mg","mg y mL miden lo mismo","mg expresa masa y mL expresa volumen","µg expresa volumen"],a:2,e:"Masa y volumen son magnitudes distintas. Para relacionarlas se necesita conocer concentración o densidad."}
  ]},
  {id:2,title:"Misión 2 · Concentraciones y porcentajes",zone:"Estación de concentraciones",topic:"Concentraciones farmacéuticas",description:"Interpreta concentraciones expresadas en %, mg/mL y proporciones.",questions:[
    {q:"En una preparación expresada como 1% m/V, ¿qué significa habitualmente esa concentración?",o:["1 g de soluto en 100 mL de preparación","1 mg en 1 mL","1 mL en 100 g","1 g en 1 L"],a:0,e:"1% m/V representa 1 g de soluto por cada 100 mL de preparación. Comprueba siempre cómo está expresado el porcentaje."},
    {q:"Una solución contiene 20 mg/mL. ¿Cuántos mg de principio activo hay en 3 mL?",o:["23 mg","60 mg","6,67 mg","600 mg"],a:1,e:"Cantidad = concentración × volumen: 20 mg/mL × 3 mL = 60 mg."},
    {q:"¿Qué información permite interpretar correctamente 5 mg/mL?",o:["Hay 5 mg en cada mL de solución","Hay 5 mL en cada mg","La solución contiene necesariamente 5%","Hay 5 g en cada mL"],a:0,e:"mg/mL expresa masa de soluto por volumen: cada mL contiene 5 mg."},
    {q:"¿Por qué no debe asumirse que 1% siempre equivale a 10 mg/mL sin revisar la etiqueta?",o:["Porque el porcentaje puede expresarse en m/m, m/V o V/V","Porque el porcentaje nunca representa concentración","Porque mg/mL mide temperatura","Porque 1% siempre equivale a 1 mg/mL"],a:0,e:"La equivalencia depende de si es % m/m, m/V o V/V y, en algunos casos, de la densidad."},
    {q:"Una preparación rotulada 2% m/V contiene:",o:["2 mg en 100 mL","2 g en 100 mL","2 g en 1 mL","20 g en 100 mL"],a:1,e:"2% m/V significa 2 g por 100 mL, equivalente a 20 mg/mL."}
  ]},
  {id:3,title:"Misión 3 · Cálculos de dosis",zone:"Mesa de cálculo",topic:"Cálculo farmacéutico",description:"Resuelve ejercicios matemáticos simulados de cantidad, concentración y volumen.",questions:[
    {q:"Ejercicio de simulación: se solicitan 250 mg y el material indica 125 mg por comprimido. ¿Cuántos comprimidos representan matemáticamente esa cantidad?",o:["0,5","1","2","4"],a:2,e:"250 mg ÷ 125 mg/comprimido = 2 comprimidos. En la práctica real, la posibilidad de fraccionar depende de la forma farmacéutica y la indicación."},
    {q:"Ejercicio hipotético: 10 mg/kg para un peso simulado de 20 kg. ¿Qué cantidad total resulta?",o:["2 mg","20 mg","200 mg","2.000 mg"],a:2,e:"10 mg/kg × 20 kg = 200 mg. Es solo un ejercicio matemático, no una recomendación terapéutica."},
    {q:"Una solución de práctica contiene 50 mg en 5 mL. ¿Cuál es su concentración?",o:["5 mg/mL","10 mg/mL","25 mg/mL","250 mg/mL"],a:1,e:"50 mg ÷ 5 mL = 10 mg/mL."},
    {q:"Para calcular un volumen a partir de una cantidad y una concentración, ¿qué operación corresponde?",o:["Volumen = cantidad ÷ concentración","Volumen = cantidad × concentración","Volumen = concentración ÷ cantidad","Sumar ambas cantidades"],a:0,e:"Si la cantidad está en mg y la concentración en mg/mL: mL = mg ÷ (mg/mL)."},
    {q:"En una pauta hipotética de simulación se indican 5 mL por administración, 2 veces al día durante 4 días. ¿Qué volumen total resulta?",o:["10 mL","20 mL","40 mL","80 mL"],a:2,e:"5 mL × 2 administraciones/día × 4 días = 40 mL. En un caso real se debe validar la prescripción y presentación."}
  ]},
  {id:4,title:"Misión 4 · Farmacología dermatológica",zone:"Laboratorio dermatológico",topic:"Dermatología farmacéutica",description:"Reconoce formas tópicas, familias farmacológicas y conceptos de uso seguro.",questions:[
    {q:"¿Cuál es una característica general de un ungüento frente a una crema?",o:["Suele tener una base más grasa y oclusiva","Siempre contiene más principio activo","Es necesariamente una solución acuosa","Se administra por vía oral"],a:0,e:"Los ungüentos suelen ser semisólidos más grasos y oclusivos. La elección del vehículo depende del producto y la condición cutánea."},
    {q:"¿Qué grupo farmacológico se utiliza para reducir inflamación en ciertas dermatosis, bajo indicación apropiada?",o:["Corticoides tópicos","Antihistamínicos orales exclusivamente","Antifúngicos","Emolientes solamente"],a:0,e:"Los corticoides tópicos tienen acción antiinflamatoria. Potencia, zona, duración y riesgos requieren evaluación profesional."},
    {q:"¿Cuál es el objetivo principal de un antimicótico tópico?",o:["Tratar infecciones causadas por hongos susceptibles","Tratar cualquier infección bacteriana","Hidratar la piel sin otro efecto","Eliminar cicatrices"],a:0,e:"Los antimicóticos actúan frente a hongos susceptibles. La selección depende del diagnóstico, principio activo y formulación."},
    {q:"¿Qué significa que un producto dermatológico sea 1% m/m?",o:["1 g de componente por cada 100 g de preparación","1 g por cada 100 mL","1 mL por cada 100 g","1 mg por cada 1 g"],a:0,e:"% m/m significa masa/masa: 1 g de componente por cada 100 g de producto final."},
    {q:"Una persona solicita un corticoide tópico potente para una lesión no evaluada. ¿Qué debe hacer el técnico?",o:["Elegir el más potente disponible","Recomendar duplicar la frecuencia","Derivar la consulta al Químico Farmacéutico o profesional competente según protocolo","Indicarlo en la cara por ser una zona pequeña"],a:2,e:"No corresponde diagnosticar ni seleccionar libremente un corticoide potente. Se debe escalar la consulta dentro de las competencias y protocolos."}
  ]},
  {id:5,title:"Misión 5 · Dispensación y práctica técnica en Chile",zone:"Farmacia comunitaria",topic:"Práctica técnica en Chile",description:"Aplica criterios de dispensación, almacenamiento y derivación.",questions:[
    {q:"Ante una receta ilegible o una discrepancia que impide validar con seguridad la prescripción, ¿qué conducta corresponde al técnico?",o:["Interpretarla por contexto y dispensar","Modificarla para que sea legible","Detener el proceso y solicitar revisión/aclaración del Químico Farmacéutico","Entregar un medicamento parecido"],a:2,e:"La discrepancia debe aclararse antes de continuar. El técnico debe actuar dentro de sus funciones y escalar al Químico Farmacéutico."},
    {q:"¿Qué principio describe FEFO en la gestión de stock?",o:["Primero en entrar, primero en salir","Primero en vencer, primero en salir","Último en entrar, primero en salir","Rotación aleatoria"],a:1,e:"FEFO prioriza el producto con fecha de vencimiento más próxima, junto con controles de lote e integridad."},
    {q:"¿Qué dato es clave para la trazabilidad de un medicamento?",o:["Color del mesón","Número de lote y fecha de vencimiento","Nombre de quien ordenó la estantería","Tamaño de la caja"],a:1,e:"Lote y vencimiento permiten identificar y rastrear productos en procesos de calidad y alertas."},
    {q:"Un medicamento que requiere cadena de frío llega con evidencia de excursión de temperatura. ¿Qué corresponde?",o:["Liberarlo si el envase está intacto","Segregarlo e informar para evaluación documentada","Congelarlo para compensar","Cambiar la etiqueta"],a:1,e:"Se debe mantener bajo condiciones apropiadas, identificar/segregar y escalar para evaluación antes de liberarlo."},
    {q:"¿Qué marco debe consultarse para verificar requisitos vigentes de almacenamiento y dispensación en Chile?",o:["Solo redes sociales","Normativa sanitaria chilena vigente y procedimientos autorizados del establecimiento","Reglas de otro país sin adaptación","La costumbre de cada trabajador"],a:1,e:"La práctica debe ajustarse a normativa sanitaria chilena vigente y procedimientos aprobados. Verifica fuentes oficiales y actualizadas."}
  ]},
  {id:6,title:"Misión 6 · Evaluación integradora",zone:"Evaluación final",topic:"Integración de competencias",description:"Integra unidades, concentraciones, cálculos, dermatología y seguridad.",questions:[
    {q:"Una etiqueta simulada indica 0,2 g de componente en 100 g de producto. ¿Qué porcentaje m/m representa?",o:["0,02%","0,2%","2%","20%"],a:1,e:"0,2 g por 100 g equivale a 0,2% m/m."},
    {q:"Un frasco de práctica indica 100 mg/5 mL. ¿Cuántos mg/mL contiene?",o:["5 mg/mL","10 mg/mL","20 mg/mL","50 mg/mL"],a:2,e:"100 mg ÷ 5 mL = 20 mg/mL."},
    {q:"¿Qué diferencia fundamental existe entre 500 mg y 500 mL?",o:["Ninguna, son equivalentes","mg expresa masa y mL expresa volumen","mg expresa volumen y mL masa","Ambas expresan concentración"],a:1,e:"No se convierten directamente masa y volumen sin información adicional, como concentración o densidad."},
    {q:"¿Por qué una crema y un ungüento con el mismo principio activo no son siempre intercambiables?",o:["El vehículo puede modificar liberación, tolerabilidad y aplicación","La crema siempre es más potente","El ungüento no tiene excipientes","Ambas formas son idénticas"],a:0,e:"El vehículo influye en liberación, oclusividad, hidratación y aceptabilidad. Se debe respetar la formulación indicada."},
    {q:"Una persona presenta una reacción intensa tras usar un producto tópico y dificultad respiratoria. ¿Cuál es la prioridad?",o:["Recomendar otra crema y esperar","Indicar una nueva aplicación en menor cantidad","Activar atención de urgencia inmediata según protocolo local","Esperar a la próxima visita"],a:2,e:"La dificultad respiratoria es una señal de alarma. La atención de urgencia inmediata tiene prioridad."}
  ]}
];

let player = "";
let save = null;
let soundEnabled = true, voiceEnabled = true, musicEnabled = true;
let audioCtx = null, musicTimer = null;
let activeQuestion = null, selectedAnswer = null, answered = false;
let paused = false;
let characterMoving = false;

function defaultSave(name) {
  return { name, score:0, xp:0, completed:[], currentMission:1, bestStreak:0, streak:0, startedAt:new Date().toISOString(), updatedAt:new Date().toISOString() };
}

function loadSave() {
  try { const raw = localStorage.getItem(STORAGE_KEY); return raw ? JSON.parse(raw) : null; } catch { return null; }
}

function persist() {
  if (!save) return;
  save.updatedAt = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
  updateHud();
  updateStations();
}

function updateHud() {
  $("hud-name").textContent = save?.name || player;
  $("hud-score").textContent = save?.score || 0;
  $("hud-missions").textContent = `${save?.completed?.length || 0}/${missions.length}`;
  $("hud-level").textContent = `Nivel ${Math.min(6,1+Math.floor((save?.xp||0)/700))}`;
  const next = missions.find(m => !save?.completed?.includes(m.id));
  $("mission-title").textContent = next ? next.title : "¡Todas las etapas completadas!";
  $("mission-description").textContent = next ? next.description : "Has aprobado Laboratorio Antü: Misión Seguridad del Paciente.";
  $("mission-progress").style.width = `${((save?.completed?.length||0)/missions.length)*100}%`;
}

function updateStations() {
  document.querySelectorAll('.station').forEach(station => {
    const stationId = parseInt(station.dataset.station);
    const mission = missions[stationId - 1];
    if (save?.completed?.includes(mission.id)) {
      station.classList.add('completed');
      const badge = station.querySelector('.station-badge');
      if (badge) badge.style.display = 'none';
    } else {
      station.classList.remove('completed');
    }
  });
}

function moveCharacterTo(stationId) {
  const station = document.querySelector(`.station[data-station="${stationId}"]`);
  if (!station) return;
  const character = $("character");
  const scene = document.querySelector('.map-scene');
  const sceneRect = scene.getBoundingClientRect();
  const stationRect = station.getBoundingClientRect();
  const leftPercent = ((stationRect.left - sceneRect.left + stationRect.width / 2) / sceneRect.width) * 100;
  const topPercent = ((stationRect.top - sceneRect.top + stationRect.height / 2) / sceneRect.height) * 100;
  character.style.left = `${leftPercent}%`;
  character.style.top = `${topPercent}%`;
  character.style.transform = 'translate(-50%, -50%)';
  character.classList.add('moving');
  characterMoving = true;
  setTimeout(() => {
    character.classList.remove('moving');
    characterMoving = false;
  }, 1200);
}

function renderCharacterSVG(target) {
  const svg = `
    <svg viewBox="0 0 100 140" width="100%" height="100%">
      <ellipse cx="50" cy="135" rx="22" ry="4" fill="#00000044"/>
      <rect x="32" y="95" width="12" height="32" rx="4" fill="#1a3a52"/>
      <rect x="56" y="95" width="12" height="32" rx="4" fill="#1a3a52"/>
      <rect x="28" y="122" width="18" height="8" rx="3" fill="#0a1a28"/>
      <rect x="54" y="122" width="18" height="8" rx="3" fill="#0a1a28"/>
      <path d="M 25 55 L 75 55 L 78 100 L 22 100 Z" fill="#ffffff" stroke="#c0c0c0" stroke-width="1"/>
      <path d="M 25 55 L 75 55 L 75 68 L 25 68 Z" fill="#38d6c3"/>
      <rect x="35" y="75" width="30" height="14" rx="2" fill="#f0f0f0" stroke="#d0d0d0" stroke-width="1"/>
      <line x1="42" y1="75" x2="42" y2="68" stroke="#1a1a1a" stroke-width="1.5"/>
      <circle cx="42" cy="66" r="1.5" fill="#1a1a1a"/>
      <rect x="20" y="58" width="10" height="28" rx="5" fill="#ffffff" stroke="#c0c0c0" stroke-width="1"/>
      <rect x="70" y="58" width="10" height="28" rx="5" fill="#ffffff" stroke="#c0c0c0" stroke-width="1"/>
      <circle cx="25" cy="90" r="6" fill="#f4c9a8"/>
      <circle cx="75" cy="90" r="6" fill="#f4c9a8"/>
      <rect x="44" y="48" width="12" height="10" fill="#f4c9a8"/>
      <circle cx="50" cy="35" r="18" fill="#f4c9a8"/>
      <path d="M 32 30 Q 32 15 50 15 Q 68 15 68 30 Q 68 22 50 22 Q 32 22 32 30 Z" fill="#3a2418"/>
      <ellipse cx="43" cy="35" rx="3" ry="4" fill="#ffffff"/>
      <ellipse cx="57" cy="35" rx="3" ry="4" fill="#ffffff"/>
      <circle cx="43" cy="36" r="2" fill="#1a1a1a"/>
      <circle cx="57" cy="36" r="2" fill="#1a1a1a"/>
      <circle cx="44" cy="34" r="0.8" fill="#ffffff"/>
      <circle cx="58" cy="34" r="0.8" fill="#ffffff"/>
      <path d="M 44 44 Q 50 48 56 44" stroke="#1a1a1a" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="38" cy="42" rx="3" ry="2" fill="#ff9999" opacity="0.6"/>
      <ellipse cx="62" cy="42" rx="3" ry="2" fill="#ff9999" opacity="0.6"/>
      <path d="M 40 50 Q 40 60 50 60 Q 60 60 60 50" stroke="#2c3e50" stroke-width="2" fill="none"/>
      <circle cx="50" cy="62" r="3" fill="#2c3e50"/>
      <rect x="46" y="82" width="8" height="14" fill="#38d6c3"/>
      <rect x="42" y="86" width="16" height="6" fill="#38d6c3"/>
      <path d="M 35 18 Q 35 8 50 8 Q 65 8 65 18 L 65 22 L 35 22 Z" fill="#ffffff"/>
      <rect x="46" y="10" width="8" height="6" fill="#38d6c3"/>
    </svg>`;
  target.innerHTML = svg;
}

function showModal(html) {
  $("modal-content").innerHTML = html;
  $("modal-layer").classList.remove("hidden");
  $("modal-close").classList.remove("hidden");
}

function closeModal() { $("modal-layer").classList.add("hidden"); }

function speak(text) {
  if (!voiceEnabled || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "es-CL"; utter.rate = 0.96; utter.pitch = 1;
  window.speechSynthesis.speak(utter);
}

function beep(freq=520,duration=.11,type="sine",volume=.045) {
  if (!soundEnabled) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
    osc.type=type; osc.frequency.value=freq; gain.gain.value=volume;
    gain.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+duration);
    osc.connect(gain);gain.connect(audioCtx.destination);osc.start();osc.stop(audioCtx.currentTime+duration);
  } catch {}
}

function startMusic() {
  stopMusic();
  if (!musicEnabled) return;
  const notes=[261.63,329.63,392,329.63,293.66,349.23,440,349.23]; let i=0;
  musicTimer=setInterval(()=>{ if(!paused && soundEnabled) beep(notes[i++%notes.length],.22,"sine",.012); },620);
}

function stopMusic(){ if(musicTimer) clearInterval(musicTimer); musicTimer=null; }

function startStation(stationId) {
  if (characterMoving) return;
  const mission = missions[stationId - 1];
  moveCharacterTo(stationId);
  setTimeout(() => {
    if (save.completed.includes(mission.id)) {
      showModal(`<p class="eyebrow">MISIÓN COMPLETADA</p><h2>${mission.title}</h2><p>Ya completaste esta misión. Puedes revisar las demás estaciones.</p><div class="feedback">Puntaje acumulado: ${save.score} XP</div>`);
      return;
    }
    openQuestion(mission);
  }, 1300);
}

function openQuestion(mission) {
  activeQuestion = mission;
  activeQuestion.questionIndex = 0;
  activeQuestion.correctCount = 0;
  selectedAnswer = null;
  answered = false;
  renderMissionQuestion();
}

function renderMissionQuestion() {
  const m = activeQuestion, q = m.questions[m.questionIndex];
  selectedAnswer = null;
  answered = false;
  showModal(`<p class="eyebrow">${m.topic.toUpperCase()} · PREGUNTA ${m.questionIndex+1}/${m.questions.length}</p><h2>${m.title}</h2><div class="progress-track"><div style="width:${m.questionIndex/m.questions.length*100}%"></div></div><p>${q.q}</p><div class="question-options">${q.o.map((o,i)=>`<button class="answer-option" data-answer="${i}">${String.fromCharCode(65+i)}. ${o}</button>`).join("")}</div><div id="answer-feedback"></div><button id="submit-answer" class="primary modal-action" disabled>Confirmar respuesta</button>`);
  document.querySelectorAll("[data-answer]").forEach(btn => btn.addEventListener("click", () => {
    if (answered) return;
    selectedAnswer = Number(btn.dataset.answer);
    document.querySelectorAll("[data-answer]").forEach(x => x.classList.toggle("selected", x === btn));
    $("submit-answer").disabled = false;
    beep(440, .07);
  }));
  $("submit-answer").addEventListener("click", submitAnswer);
  speak(q.q + "  " + q.o.map((o,i) => `Opción ${String.fromCharCode(65+i)}: ${o}`).join(".  "));
}

function submitAnswer() {
  if (selectedAnswer === null || answered) return;
  answered = true;
  const q = activeQuestion.questions[activeQuestion.questionIndex], correct = selectedAnswer === q.a;
  document.querySelectorAll("[data-answer]").forEach((b,i) => {
    b.disabled = true;
    if (i === q.a) b.classList.add("correct");
    else if (i === selectedAnswer) b.classList.add("wrong");
  });
  if (correct) {
    activeQuestion.correctCount++;
    save.score += 100;
    save.xp += 100;
    save.streak++;
    save.bestStreak = Math.max(save.bestStreak, save.streak);
    beep(660, .12);
    setTimeout(() => beep(880, .16), 120);
  } else {
    save.streak = 0;
    beep(180, .2, "sawtooth");
  }
  $("answer-feedback").innerHTML = `<div class="feedback"><b>${correct ? "¡Correcto! +100 XP" : "Respuesta incorrecta"}</b><br>${q.e}</div>`;
  const last = activeQuestion.questionIndex === activeQuestion.questions.length - 1;
  $("submit-answer").textContent = last ? "Finalizar evaluación" : "Siguiente pregunta";
  $("submit-answer").disabled = false;
  $("submit-answer").onclick = () => {
    if (!last) { activeQuestion.questionIndex++; persist(); renderMissionQuestion(); return; }
    const total = activeQuestion.questions.length, hits = activeQuestion.correctCount, pct = Math.round(hits/total*100), passed = pct >= 70;
    if (passed) {
      if (!save.completed.includes(activeQuestion.id)) save.completed.push(activeQuestion.id);
      save.score += 300;
      save.xp += 300;
      if (hits === total) { save.score += 100; save.xp += 100; }
      recordRanking();
    }
    persist();
    updateHud();
    showModal(`<p class="eyebrow">RESULTADO DE LA EVALUACIÓN</p><h2>${passed ? "¡Etapa superada!" : "Etapa no superada"}</h2><div class="feedback"><b>${hits} de ${total} respuestas correctas · ${pct}%</b><br>${passed ? "Alcanzaste el mínimo de aprobación del 70%." : "Necesitas al menos 70% para aprobar. Revisa las explicaciones y vuelve a intentarlo."}<br>${passed ? "Bono de etapa: +300 XP" : "No se otorgan puntos de aprobación en esta etapa."}</div><p>${passed ? "La etapa quedó registrada como aprobada." : "Puedes repetir la evaluación para demostrar el aprendizaje."}</p><button id="result-continue" class="primary modal-action">${passed ? "Continuar" : "Reintentar"}</button>`);
    $("result-continue").onclick = () => {
      if (!passed) { openQuestion(activeQuestion); return; }
      if (save.completed.length === missions.length) { save.score += 500; save.xp += 500; persist(); recordRanking(); showCompletion(); }
      else closeModal();
    };
  };
  persist();
}

function recordRanking() {
  let list = [];
  try { list = JSON.parse(localStorage.getItem(RANK_KEY) || "[]"); } catch {}
  const existing = list.find(x => x.name.toLowerCase() === save.name.toLowerCase());
  if (existing) {
    existing.score = Math.max(existing.score, save.score);
    existing.completed = Math.max(existing.completed, save.completed.length);
    existing.date = new Date().toISOString();
  } else {
    list.push({ name: save.name, score: save.score, completed: save.completed.length, date: new Date().toISOString() });
  }
  list.sort((a,b) => b.score - a.score);
  localStorage.setItem(RANK_KEY, JSON.stringify(list.slice(0, 20)));
}

function showCompletion() {
  recordRanking();
  showModal(`<p class="eyebrow">CERTIFICADO DE SIMULACIÓN</p><h2>¡Desafío completado, ${save.name}!</h2><p>Has aprobado las seis etapas de formación técnica farmacéutica.</p><div class="feedback"><b>Puntaje final: ${save.score.toLocaleString("es-CL")} XP</b><br>Etapas: 6/6 · Mejor racha: ${save.bestStreak}</div><p>Recuerda que este juego es un recurso educativo y no sustituye protocolos, normativa vigente ni juicio profesional.</p><button id="export-final" class="primary modal-action">Descargar resultados TXT</button>`);
  $("export-final").addEventListener("click", exportTxt);
}

function exportTxt() {
  const lines = ["LABORATORIO ANTÜ: MISIÓN SEGURIDAD DEL PACIENTE", "==============================", `Jugador: ${save.name}`, `Puntaje: ${save.score} XP`, `Experiencia: ${save.xp} XP`, `Etapas aprobadas: ${save.completed.length}/${missions.length}`, `Mejor racha: ${save.bestStreak}`, "", "ESTADO DE MISIONES", ...missions.map(m => `${m.title}: ${save.completed.includes(m.id) ? "Completada" : "Pendiente"}`), "", "Advertencia: resultado educativo; no constituye consejo ni indicación clínica.", "==============================", `Actualizado: ${save.updatedAt || new Date().toISOString()}`];
  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `laboratorio-antu-${save.name.replace(/[^a-z0-9_-]/gi, "_")}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

function showMissions() {
  showModal(`<p class="eyebrow">TU RECORRIDO</p><h2>Panel de misiones</h2><p>Haz clic en una estación del mapa para mover al técnico farmacéutico e iniciar cada desafío. Puedes completarlos en cualquier orden.</p><div class="mission-list">${missions.map(m => `<div class="mission-row"><div class="number">${m.id}</div><div><b>${m.title}</b><small>${m.topic} · ${m.questions.length} preguntas · aprobación 70%</small></div><span class="status">${save.completed.includes(m.id) ? "✓ APROBADA" : "PENDIENTE"}</span></div>`).join("")}</div>`);
}

function showSettings() {
  showModal(`<p class="eyebrow">PREFERENCIAS</p><h2>Configuración</h2> <div class="setting-row"><span>Leer preguntas en voz alta</span><input id="voice-toggle" type="checkbox" ${voiceEnabled?"checked":""}></div> <div class="setting-row"><span>Música de fondo</span><input id="music-toggle" type="checkbox" ${musicEnabled?"checked":""}></div> <div class="setting-row"><span>Efectos de sonido</span><input id="sound-toggle" type="checkbox" ${soundEnabled?"checked":""}></div> <p>La narración utiliza las voces disponibles en tu navegador. La disponibilidad y pronunciación pueden variar según el dispositivo.</p> <button id="settings-save" class="primary modal-action">Guardar preferencias</button>`);
  $("settings-save").addEventListener("click", () => {
    voiceEnabled = $("voice-toggle").checked;
    musicEnabled = $("music-toggle").checked;
    soundEnabled = $("sound-toggle").checked;
    if (musicEnabled) startMusic(); else stopMusic();
    closeModal();
  });
}

function showRanking() {
  let list = [];
  try { list = JSON.parse(localStorage.getItem(RANK_KEY) || "[]"); } catch {}
  const rows = list.length ? list.map((r,i) => `<div class="ranking-row"><span>${i+1}. ${escapeHtml(r.name)}</span><b>${r.score.toLocaleString("es-CL")} XP</b></div>`).join("") : "<p>Aún no hay puntuaciones guardadas en este navegador.</p>";
  showModal(`<p class="eyebrow">MEJORES RESULTADOS EN ESTE DISPOSITIVO</p><h2>Ranking local</h2>${rows}<p>Este ranking se almacena localmente en el navegador. No es una tabla global compartida entre jugadores.</p>`);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

function pauseGame() {
  paused = !paused;
  if (paused) {
    stopMusic();
    showModal(`<p class="eyebrow">PAUSA</p><h2>Juego pausado</h2><p>Tu progreso se guarda automáticamente en este navegador.</p><button id="resume-game" class="primary modal-action">Continuar jugando</button><button id="pause-missions" class="secondary modal-action">Ver misiones</button>`);
    $("resume-game").onclick = () => { closeModal(); paused = false; startMusic(); };
    $("pause-missions").onclick = () => { showMissions(); };
  } else {
    closeModal();
    startMusic();
  }
}

function startGame(name, continueExisting = false) {
  player = name.trim().slice(0, 24) || "Jugador";
  if (continueExisting) { save = loadSave() || defaultSave(player); save.name = player; }
  else { save = defaultSave(player); }
  persist();
  $("start-screen").classList.add("hidden");
  $("game-screen").classList.remove("hidden");
  paused = false;
  startMusic();
  updateHud();
  updateStations();

  if (!localStorage.getItem("pharmaQuest2D_voice_asked")) {
    localStorage.setItem("pharmaQuest2D_voice_asked", "1");
    voiceEnabled = true;
  }

  setTimeout(() => {
    const bienvenida = `¡Bienvenido al Laboratorio Antü, ${player}! Soy tu técnico farmacéutico guía. Tu primera misión es la estación de Recepción, marcada en color dorado con la etiqueta "Empieza aquí". Haz clic en ella para comenzar la evaluación de unidades y conversiones. ¡Mucho éxito!`;
    speak(bienvenida);
  }, 800);
}

function bindControls() {
  document.querySelectorAll('.station').forEach(station => {
    station.addEventListener('click', () => {
      const stationId = parseInt(station.dataset.station);
      startStation(stationId);
    });
  });

  $("pause-button").addEventListener("click", pauseGame);
  $("missions-button").addEventListener("click", showMissions);
  $("sound-button").addEventListener("click", () => { soundEnabled = !soundEnabled; $("sound-button").textContent = `♫ Sonido: ${soundEnabled ? "Sí" : "No"}`; if (soundEnabled) beep(); });
  $("save-button").addEventListener("click", () => { persist(); exportTxt(); alert("Progreso guardado y TXT descargado"); });
  $("modal-close").addEventListener("click", () => { closeModal(); if (paused) { paused = false; startMusic(); } });
  $("modal-layer").addEventListener("click", e => { if (e.target === $("modal-layer")) closeModal(); });
  $("new-game").addEventListener("click", () => {
    const n = $("player-name").value.trim();
    if (!n) { $("player-name").focus(); $("player-name").placeholder = "Primero escribe tu nombre"; return; }
    startGame(n, false);
  });
  $("continue-game").addEventListener("click", () => {
    const old = loadSave();
    const n = $("player-name").value.trim() || old?.name;
    if (!old) { showModal("<h2>No hay partida guardada</h2><p>Inicia una nueva partida para comenzar.</p>"); return; }
    startGame(n, true);
  });
  $("open-settings").addEventListener("click", showSettings);
  $("open-ranking").addEventListener("click", showRanking);
}

bindControls();

const oldSave = loadSave();
if (oldSave) $("player-name").value = oldSave.name || "";

const hudAvatar = $("hud-avatar");
if (hudAvatar) renderCharacterSVG(hudAvatar);
