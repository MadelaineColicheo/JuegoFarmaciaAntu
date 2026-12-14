import * as THREE from "three";

const $ = (id) => document.getElementById(id);
const STORAGE_KEY = "pharmaQuest3D_save_v1";
const RANK_KEY = "pharmaQuest3D_ranking_v1";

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
let scene, camera, renderer, clock, character, mixer;
let pharmacyGroup, interactables = [];
let keys = {};
let soundEnabled = true, voiceEnabled = true, musicEnabled = true;
let audioCtx = null, musicTimer = null;
let activeQuestion = null, selectedAnswer = null, answered = false;
let paused = true, sceneReady = false; // ← CAMBIO: paused empieza en true (menú)
let movement = { forward:false, back:false, left:false, right:false };
let lastInteract = 0;
let menuCameraAngle = 0; // ← NUEVO: ángulo para rotación en menú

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

function createTextTexture(text, color="#e8ffff") {
  const canvas=document.createElement("canvas");canvas.width=512;canvas.height=128;
  const c=canvas.getContext("2d");c.fillStyle="#0b3040";c.fillRect(0,0,512,128);
  c.strokeStyle="#55d9cb";c.lineWidth=6;c.strokeRect(4,4,504,120);
  c.fillStyle=color;c.font="bold 32px Arial";c.textAlign="center";c.textBaseline="middle";c.fillText(text,256,64,470);
  const tex=new THREE.CanvasTexture(canvas);return new THREE.MeshBasicMaterial({map:tex});
}
function addBox(parent,w,h,d,x,y,z,mat) {
  const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;
}
function buildPharmacy() {
  const floorMat=new THREE.MeshStandardMaterial({color:0xdce8e7,roughness:.8});
  const wallMat=new THREE.MeshStandardMaterial({color:0xeaf3f3,roughness:.9});
  const darkMat=new THREE.MeshStandardMaterial({color:0x18394b,roughness:.6});
  const tealMat=new THREE.MeshStandardMaterial({color:0x28b9ad,roughness:.5});
  const glassMat=new THREE.MeshStandardMaterial({color:0x8adbd4,transparent:true,opacity:.35,roughness:.15});
  addBox(pharmacyGroup,24,.35,20,0,-.2,0,floorMat);
  addBox(pharmacyGroup,24,7,.35,0,3.3,-10,wallMat);
  addBox(pharmacyGroup,.35,7,20,-12,3.3,0,wallMat);
  addBox(pharmacyGroup,.35,7,20,12,3.3,0,wallMat);
  addBox(pharmacyGroup,24,7,.35,0,3.3,10,wallMat);
  addBox(pharmacyGroup,24,.25,20,0,6.8,0,new THREE.MeshStandardMaterial({color:0x193b4c}));
  for(let x=-10;x<=10;x+=2) for(let z=-8;z<=8;z+=2) {
    const tile=addBox(pharmacyGroup,1.96,.025,1.96,x,-.015,z,new THREE.MeshStandardMaterial({color:(x+z)%4===0?0xe5efed:0xd7e4e2,roughness:1}));
  }
  for(let side of [-1,1]) {
    for(let z=-6;z<=6;z+=4) {
      addBox(pharmacyGroup,.65,3.2,2.8,side*10,1.6,z,darkMat);
      for(let y=.55;y<3;y+=.72) {
        addBox(pharmacyGroup,.82,.09,2.95,side*9.55,y,z,tealMat);
        for(let n=0;n<5;n++) {
          const colors=[0xf4b85c,0x6fb8e7,0x80c99a,0xc49adf,0xf18c91];
          addBox(pharmacyGroup,.27,.45,.34,side*9.55-.25+(n*.13),y+.29,z-1.05+n*.48,new THREE.MeshStandardMaterial({color:colors[(n+Math.floor(z))%5+5*0]||0x7ab9c5}));
        }
      }
    }
  }
  addBox(pharmacyGroup,7,1.1,1.3,0,.55,-7.5,darkMat);
  addBox(pharmacyGroup,7,.12,1.35,0,1.15,-7.5,tealMat);
  addBox(pharmacyGroup,5,1.6,.12,0,2.1,-8.12,glassMat);
  for(let x of [-7,0,7]) addBox(pharmacyGroup,2.8,.12,.45,x,6.2,-1,new THREE.MeshBasicMaterial({color:0xc9fff8}));
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(5,1.1),createTextTexture("LABORATORIO ANTÜ · SEGURIDAD DEL PACIENTE"));
  sign.position.set(0,5.1,-9.78);pharmacyGroup.add(sign);
  const stationDefs=[
    {id:1,pos:[0,0,-5],label:"RECEPCIÓN"},
    {id:2,pos:[-5,0,1],label:"DISPENSACIÓN"},
    {id:3,pos:[5,0,1],label:"LABORATORIO"},
    {id:4,pos:[-5,0,6],label:"BODEGA"},
    {id:5,pos:[5,0,6],label:"FARMACIA CHILE"},
    {id:6,pos:[0,0,7],label:"EVALUACIÓN FINAL"}
  ];
  stationDefs.forEach((s,i)=>{
    const g=new THREE.Group();g.position.set(...s.pos);pharmacyGroup.add(g);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.85,.075,10,48),new THREE.MeshBasicMaterial({color:0x39e2ce}));
    ring.rotation.x=Math.PI/2;ring.position.y=.08;g.add(ring);
    const orb=new THREE.Mesh(new THREE.SphereGeometry(.22,18,18),new THREE.MeshStandardMaterial({color:0x8ffff0,emissive:0x26bcae,emissiveIntensity:1.8}));
    orb.position.y=1.25;g.add(orb);
    const label=new THREE.Mesh(new THREE.PlaneGeometry(2.1,.48),createTextTexture(s.label));
    label.position.y=2.05;label.rotation.x=-.12;g.add(label);
    interactables.push({id:s.id,group:g,baseY:1.25,orb,ring});
  });
}
function buildCharacter() {
  character=new THREE.Group();
  const coat=new THREE.MeshStandardMaterial({color:0xf4fbff,roughness:.85});
  const skin=new THREE.MeshStandardMaterial({color:0xd59b78});
  const hair=new THREE.MeshStandardMaterial({color:0x273442});
  const pants=new THREE.MeshStandardMaterial({color:0x28475d});
  const body= new THREE.Mesh(new THREE.CapsuleGeometry(.42,.75,5,10),coat);body.position.y=1.15;body.castShadow=true;character.add(body);
  const head=new THREE.Mesh(new THREE.SphereGeometry(.34,20,16),skin);head.position.y=1.95;head.castShadow=true;character.add(head);
  const haircap=new THREE.Mesh(new THREE.SphereGeometry(.35,20,12,0,Math.PI*2,0,Math.PI*.55),hair);haircap.position.y=2.08;character.add(haircap);
  const legGeo=new THREE.CapsuleGeometry(.15,.55,4,8);
  for(let x of [-.2,.2]){const leg=new THREE.Mesh(legGeo,pants);leg.position.set(x,.45,0);leg.castShadow=true;character.add(leg);}
  const badge=addBox(character,.24,.3,.04,.28,1.45,-.39,new THREE.MeshStandardMaterial({color:0x35cfc0,emissive:0x0d625d}));
  character.position.set(0,0,4);pharmacyGroup.add(character);
}

// ← CAMBIO CLAVE: init3D ahora acepta un parámetro para modo menú o juego
function init3D(menuMode = false) {
  if(sceneReady) return;
  const container = $("scene-container");
  try {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x9bc8cf);
    scene.fog = new THREE.Fog(0x9bc8cf, 18, 38);
    camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 100);
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xe4ffff, 0x4a6570, 2));
    const sun = new THREE.DirectionalLight(0xffffff, 2.1);
    sun.position.set(-5, 12, 8);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    scene.add(sun);

    pharmacyGroup = new THREE.Group();
    scene.add(pharmacyGroup);
    buildPharmacy();
    buildCharacter();
    clock = new THREE.Clock();
    sceneReady = true;
    resize3D();
    window.addEventListener("resize", resize3D);

    // ← NUEVO: si estamos en modo menú, cámara panorámica
    if (menuMode) {
      camera.position.set(0, 8, 16);
      camera.lookAt(0, 1, 0);
    }

    animate();
  } catch (err) {
    console.error("Error iniciando 3D:", err);
    showModal(`
      <h2>No se pudo iniciar el escenario 3D</h2>
      <p><strong>${err.message}</strong></p>
      <p>Posibles causas:</p>
      <ul>
        <li>WebGL deshabilitado o no soportado en este navegador.</li>
        <li>Aceleración de hardware desactivada.</li>
        <li>El archivo three.module.js no se cargó (revisa la red).</li>
      </ul>
      <p>Prueba en Chrome/Edge actualizado con aceleración de hardware activada.</p>
    `);
  }
}

function resize3D() {
  if(!renderer || !camera) return;
  const c = $("scene-container");
  camera.aspect = c.clientWidth / c.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(c.clientWidth, c.clientHeight);
}

// ← CAMBIO: animate ahora maneja modo menú (cámara rotando) y modo juego
function animate() {
  requestAnimationFrame(animate);
  if(!sceneReady) return;
  const dt = Math.min(clock.getDelta(), 0.04);

  if (paused && !save) {
    // ← MODO MENÚ: cámara rotando lentamente alrededor del laboratorio
    menuCameraAngle += dt * 0.15;
    const radius = 16;
    camera.position.x = Math.sin(menuCameraAngle) * radius;
    camera.position.z = Math.cos(menuCameraAngle) * radius;
    camera.position.y = 8;
    camera.lookAt(0, 1, 0);
  } else if (!paused && character) {
    const dir = new THREE.Vector3(
      (keys.KeyD || movement.right ? 1 : 0) - (keys.KeyA || movement.left ? 1 : 0),
      0,
      (keys.KeyS || movement.back ? 1 : 0) - (keys.KeyW || movement.forward ? 1 : 0)
    );
    if (dir.lengthSq() > 0) {
      dir.normalize();
      character.position.addScaledVector(dir, dt * 4.0);
      character.position.x = THREE.MathUtils.clamp(character.position.x, -8.5, 8.5);
      character.position.z = THREE.MathUtils.clamp(character.position.z, -7.5, 8);
      character.rotation.y = Math.atan2(dir.x, dir.z);
    }
    interactables.forEach((it, i) => {
      it.orb.position.y = it.baseY + Math.sin(performance.now() * 0.002 + i) * 0.13;
      it.ring.material.opacity = 0.7 + Math.sin(performance.now() * 0.003 + i) * 0.2;
    });
    const near = getNearestStation();
    $("interaction-hint").textContent = near
      ? `Presiona E para iniciar: ${missions[near.id-1].zone}`
      : "WASD para moverte · E para iniciar evaluación";

    const target = new THREE.Vector3(character.position.x, 1.5, character.position.z);
    const camOffset = new THREE.Vector3(0, 5.5, 8.5).applyAxisAngle(new THREE.Vector3(0,1,0), character.rotation.y);
    camera.position.lerp(target.clone().add(camOffset), 0.09);
    camera.lookAt(target);
  }

  renderer.render(scene, camera);
}

function getNearestStation() {
  if(!character) return null;
  let best = null, dist = 2.5;
  interactables.forEach(it => {
    const d = character.position.distanceTo(it.group.position);
    if (d < dist) { dist = d; best = it; }
  });
  return best;
}

function interact() {
  if (paused || !save) return;
  const now = performance.now();
  if (now - lastInteract < 400) return;
  lastInteract = now;
  const near = getNearestStation();
  if (!near) return;
  const mission = missions[near.id - 1];
  if (save.completed.includes(mission.id)) {
    showModal(`
      <h2>MISIÓN COMPLETADA</h2>
      <h3>${mission.title}</h3>
      <p>Ya completaste esta misión. Puedes revisar las demás estaciones.</p>
      <p>Puntaje acumulado: ${save.score} XP</p>
    `);
    return;
  }
  openQuestion(mission);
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
  showModal(`
    <h3>${m.topic.toUpperCase()} · PREGUNTA ${m.questionIndex+1}/${m.questions.length}</h3>
    <h2>${m.title}</h2>
    <p>${q.q}</p>
    <div class="answers">
      ${q.o.map((o,i) => `<button data-answer="${i}">${String.fromCharCode(65+i)}. ${o}</button>`).join("")}
    </div>
    <button id="submit-answer" disabled>Confirmar respuesta</button>
    <div id="answer-feedback"></div>
  `);
  document.querySelectorAll("[data-answer]").forEach(btn =>
    btn.addEventListener("click", () => {
      if (answered) return;
      selectedAnswer = Number(btn.dataset.answer);
      document.querySelectorAll("[data-answer]").forEach(x => x.classList.toggle("selected", x === btn));
      $("submit-answer").disabled = false;
      beep(440, 0.07);
    })
  );
  $("submit-answer").addEventListener("click", submitAnswer);
  speak(q.q + " " + q.o.map((o,i) => `Opción ${String.fromCharCode(65+i)}: ${o}`).join(". "));
}

function submitAnswer() {
  if (selectedAnswer === null || answered) return;
  answered = true;
  const q = activeQuestion.questions[activeQuestion.questionIndex];
  const correct = selectedAnswer === q.a;
  document.querySelectorAll("[data-answer]").forEach((b, i) => {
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
    beep(660, 0.12);
    setTimeout(() => beep(880, 0.16), 120);
  } else {
    save.streak = 0;
    beep(180, 0.2, "sawtooth");
  }
  $("answer-feedback").innerHTML = `
    <p><strong>${correct ? "¡Correcto! +100 XP" : "Respuesta incorrecta"}</strong></p>
    <p>${q.e}</p>
  `;
  const last = activeQuestion.questionIndex === activeQuestion.questions.length - 1;
  $("submit-answer").textContent = last ? "Finalizar evaluación" : "Siguiente pregunta";
  $("submit-answer").disabled = false;
  $("submit-answer").onclick = () => {
    if (!last) {
      activeQuestion.questionIndex++;
      persist();
      renderMissionQuestion();
      return;
    }
    const total = activeQuestion.questions.length;
    const hits = activeQuestion.correctCount;
    const pct = Math.round(hits / total * 100);
    const passed = pct >= 70;
    if (passed) {
      if (!save.completed.includes(activeQuestion.id)) save.completed.push(activeQuestion.id);
      save.score += 300;
      save.xp += 300;
      if (hits === total) { save.score += 100; save.xp += 100; }
      recordRanking();
    }
    persist();
    updateHud();
    showModal(`
      <h2>RESULTADO DE LA EVALUACIÓN</h2>
      <h3>${passed ? "¡Etapa superada!" : "Etapa no superada"}</h3>
      <p><strong>${hits} de ${total} respuestas correctas · ${pct}%</strong></p>
      <p>${passed ? "Alcanzaste el mínimo de aprobación del 70%." : "Necesitas al menos 70% para aprobar. Revisa las explicaciones y vuelve a intentarlo."}</p>
      <p>${passed ? "Bono de etapa: +300 XP" : "No se otorgan puntos de aprobación en esta etapa."}</p>
      <p>${passed ? "La etapa quedó registrada como aprobada." : "Puedes repetir la evaluación para demostrar el aprendizaje."}</p>
      <button id="result-continue">${passed ? "Continuar" : "Reintentar"}</button>
    `);
    $("result-continue").onclick = () => {
      if (!passed) { openQuestion(activeQuestion); return; }
      if (save.completed.length === missions.length) {
        save.score += 500;
        save.xp += 500;
        persist();
        recordRanking();
        showCompletion();
      } else {
        closeModal();
      }
    };
  };
  persist();
}

function showToast(message) {
  $("interaction-hint").textContent = message;
  setTimeout(() => {
    $("interaction-hint").textContent = "WASD para moverte · E para iniciar evaluación";
  }, 2400);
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
  list.sort((a, b) => b.score - a.score);
  localStorage.setItem(RANK_KEY, JSON.stringify(list.slice(0, 20)));
}

function showCompletion() {
  recordRanking();
  showModal(`
    <h2>CERTIFICADO DE SIMULACIÓN</h2>
    <h3>¡Desafío completado, ${save.name}!</h3>
    <p>Has aprobado las seis etapas de formación técnica farmacéutica.</p>
    <p><strong>Puntaje final: ${save.score.toLocaleString("es-CL")} XP</strong></p>
    <p>Etapas: 6/6 · Mejor racha: ${save.bestStreak}</p>
    <p>Recuerda que este juego es un recurso educativo y no sustituye protocolos, normativa vigente ni juicio profesional.</p>
    <button id="export-final">Descargar resultados TXT</button>
  `);
  $("export-final").addEventListener("click", exportTxt);
}

function exportTxt() {
  const lines = [
    "LABORATORIO ANTÜ: MISIÓN SEGURIDAD DEL PACIENTE",
    "==============================",
    `Jugador: ${save.name}`,
    `Puntaje: ${save.score} XP`,
    `Experiencia: ${save.xp} XP`,
    `Etapas aprobadas: ${save.completed.length}/${missions.length}`,
    `Mejor racha: ${save.bestStreak}`,
    "",
    "ESTADO DE MISIONES",
    ...missions.map(m => `${m.title}: ${save.completed.includes(m.id) ? "Completada" : "Pendiente"}`),
    "",
    "Advertencia: resultado educativo; no constituye consejo ni indicación clínica.",
    "==============================",
    `Actualizado: ${save.updatedAt || new Date().toISOString()}`
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `laboratorio-antu-${save.name.replace(/[^a-z0-9_-]/gi, "_")}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

function showMissions() {
  showModal(`
    <h2>TU RECORRIDO</h2>
    <h3>Panel de misiones</h3>
    <p>Acércate a los marcadores luminosos del escenario para iniciar cada desafío. Puedes completarlos en cualquier orden.</p>
    ${missions.map(m => `
      <div class="mission-row">
        <strong>${m.id}. ${m.title}</strong>
        <p>${m.topic} · ${m.questions.length} preguntas · aprobación 70%</p>
        <p>${save.completed.includes(m.id) ? "✓ APROBADA" : "PENDIENTE"}</p>
      </div>
    `).join("")}
  `);
}

function showSettings() {
  showModal(`
    <h2>PREFERENCIAS</h2>
    <h3>Configuración</h3>
    <label><input type="checkbox" id="voice-toggle" ${voiceEnabled ? "checked" : ""}> Leer preguntas en voz alta</label>
    <label><input type="checkbox" id="music-toggle" ${musicEnabled ? "checked" : ""}> Música de fondo</label>
    <label><input type="checkbox" id="sound-toggle" ${soundEnabled ? "checked" : ""}> Efectos de sonido</label>
    <p>La narración utiliza las voces disponibles en tu navegador. La disponibilidad y pronunciación pueden variar según el dispositivo.</p>
    <button id="settings-save">Guardar preferencias</button>
  `);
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
  const rows = list.length
    ? list.map((r, i) => `<p>${i+1}. ${escapeHtml(r.name)} <strong>${r.score.toLocaleString("es-CL")} XP</strong></p>`).join("")
    : "<p>Aún no hay puntuaciones guardadas en este navegador.</p>";
  showModal(`
    <h2>MEJORES RESULTADOS EN ESTE DISPOSITIVO</h2>
    <h3>Ranking local</h3>
    ${rows}
    <p>Este ranking se almacena localmente en el navegador. No es una tabla global compartida entre jugadores.</p>
  `);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

function pauseGame() {
  paused = !paused;
  if (paused) {
    stopMusic();
    showModal(`
      <h2>PAUSA</h2>
      <p>Tu progreso se guarda automáticamente en este navegador.</p>
      <button id="resume-game">Continuar jugando</button>
      <button id="pause-missions">Ver misiones</button>
    `);
    $("resume-game").onclick = () => { closeModal(); paused = false; startMusic(); };
    $("pause-missions").onclick = () => { showMissions(); };
  } else {
    closeModal();
    startMusic();
  }
}

// ← CAMBIO: startGame ya no llama a init3D, solo reposiciona cámara y desbloquea controles
function startGame(name, continueExisting = false) {
  player = name.trim().slice(0, 24) || "Jugador";
  if (continueExisting) {
    save = loadSave() || defaultSave(player);
    save.name = player;
  } else {
    save = defaultSave(player);
  }
  persist();
  $("start-screen").classList.add("hidden");
  $("game-screen").classList.remove("hidden");

  // ← NUEVO: reposicionar cámara detrás del personaje al iniciar
  if (sceneReady && character) {
    const target = new THREE.Vector3(character.position.x, 1.5, character.position.z);
    const camOffset = new THREE.Vector3(0, 5.5, 8.5).applyAxisAngle(new THREE.Vector3(0,1,0), character.rotation.y);
    camera.position.copy(target.clone().add(camOffset));
    camera.lookAt(target);
  }

  paused = false;
  startMusic();
  updateHud();

  if (!localStorage.getItem("pharmaQuest3D_voice_asked")) {
    showModal(`
      <h2>BIENVENIDA</h2>
      <h3>¡Bienvenido a Laboratorio Antü, ${escapeHtml(player)}!</h3>
      <p>¿Quieres que te lea las preguntas durante las misiones?</p>
      <button id="voice-yes">Sí, leer preguntas</button>
      <button id="voice-no">No, gracias</button>
    `);
    $("voice-yes").onclick = () => {
      voiceEnabled = true;
      localStorage.setItem("pharmaQuest3D_voice_asked", "1");
      closeModal();
      speak("Bienvenido a Laboratorio Antü. Supera seis evaluaciones de unidades, concentraciones, cálculos de dosis, dermatología y dispensación.");
    };
    $("voice-no").onclick = () => {
      voiceEnabled = false;
      localStorage.setItem("pharmaQuest3D_voice_asked", "1");
      closeModal();
    };
  }
}

function bindControls() {
  window.addEventListener("keydown", e => {
    keys[e.code] = true;
    if (e.code === "KeyE" || e.code === "Enter") interact();
    if (e.code === "Escape" && !$("game-screen").classList.contains("hidden")) pauseGame();
  });
  window.addEventListener("keyup", e => keys[e.code] = false);
  document.querySelectorAll("[data-move]").forEach(btn => {
    const key = btn.dataset.move;
    const set = v => { movement[key] = v; };
    btn.addEventListener("pointerdown", e => { e.preventDefault(); set(true); });
    ["pointerup", "pointercancel", "pointerleave"].forEach(ev => btn.addEventListener(ev, () => set(false)));
  });
  $("mobile-interact").addEventListener("click", interact);
  $("pause-button").addEventListener("click", pauseGame);
  $("missions-button").addEventListener("click", showMissions);
  $("sound-button").addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    $("sound-button").textContent = `♫ Sonido: ${soundEnabled ? "Sí" : "No"}`;
    if (soundEnabled) beep();
  });
  $("save-button").addEventListener("click", () => {
    persist();
    exportTxt();
    showToast("Progreso guardado y TXT descargado");
  });
  $("modal-close").addEventListener("click", () => {
    closeModal();
    if (paused) { paused = false; startMusic(); }
  });
  $("modal-layer").addEventListener("click", e => {
    if (e.target === $("modal-layer")) closeModal();
  });
  $("new-game").addEventListener("click", () => {
    const n = $("player-name").value.trim();
    if (!n) {
      $("player-name").focus();
      $("player-name").placeholder = "Primero escribe tu nombre";
      return;
    }
    startGame(n, false);
  });
  $("continue-game").addEventListener("click", () => {
    const old = loadSave();
    const n = $("player-name").value.trim() || old?.name;
    if (!old) {
      showModal("<h2>No hay partida guardada</h2><p>Inicia una nueva partida para comenzar.</p>");
      return;
    }
    startGame(n, true);
  });
  $("open-settings").addEventListener("click", showSettings);
  $("open-ranking").addEventListener("click", showRanking);
}

bindControls();

// ← CAMBIO CLAVE: inicializar el 3D en modo menú al cargar la página
init3D(true); // true = modo menú (cámara rotando)

const oldSave = loadSave();
if (oldSave) $("player-name").value = oldSave.name || "";
