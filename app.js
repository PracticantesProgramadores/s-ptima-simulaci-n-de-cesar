// ===== CONFIGURACIÓN Y ESTADO DEL JUEGO =====
const GameState = {
  // Configuración del juego
  config: {
    cells: 20,
    step: 2,
    lives: 3,
    seconds: 20,
    mode: 'individual'
  },
  
  // Estado actual
  current: {
    position: 0,
    points: 0,
    lives: 3,
    questionIndex: 0,
    timeLeft: 0,
    timer: null,
    started: false,
    carPixelsPerCell: 0
  },
  
  // Respuestas del jugador
  answers: []
};

// ===== BASE DE PREGUNTAS =====
const questions = [
  {
    text: "¿Qué periodo se conoce como Hegemonía Liberal en Colombia?",
    options: ["1910–1920", "1930–1946", "1948–1960"],
    correctIndex: 1,
    explanation: "Entre 1930 y 1946 gobernaron los liberales tras décadas conservadoras, implementando reformas sociales importantes.",
    category: "Historia"
  },
  {
    text: "¿Cuál fue el objetivo central del liberalismo en ese periodo?",
    options: [
      "Restaurar privilegios coloniales",
      "Modernizar e incluir al pueblo",
      "Eliminar la educación pública"
    ],
    correctIndex: 1,
    explanation: "El liberalismo buscó modernizar el Estado, ampliar la participación ciudadana y mejorar las condiciones laborales.",
    category: "Política"
  },
  {
    text: "¿Qué medida laboral emblemática se implementó en este periodo?",
    options: [
      "Jornada de 6 horas",
      "Jornada de 8 horas",
      "Semana laboral de 7 días"
    ],
    correctIndex: 1,
    explanation: "Se impulsó la jornada laboral de 8 horas como estándar, protegiendo los derechos de los trabajadores.",
    category: "Sociedad"
  },
  {
    text: "¿Qué transformación educativa destacada ocurrió?",
    options: [
      "Prohibición de mujeres en universidades",
      "Escuelas solo masculinas",
      "Ingreso de mujeres a educación superior"
    ],
    correctIndex: 2,
    explanation: "Se permitió la entrada de mujeres a la educación superior y se promovieron escuelas mixtas.",
    category: "Educación"
  },
  {
    text: "¿Qué fortalecimiento institucional ocurrió en educación?",
    options: [
      "Cierre de escuelas normales",
      "Fortalecimiento de escuelas normales",
      "Eliminar formación docente"
    ],
    correctIndex: 1,
    explanation: "Las escuelas normales se fortalecieron para mejorar la formación de docentes en todo el país.",
    category: "Educación"
  },
  {
    text: "¿Cuál fue el aporte de intelectuales extranjeros en este periodo?",
    options: [
      "Censura cultural",
      "Impulso a ciencias humanas y cultura",
      "Suspensión de investigación"
    ],
    correctIndex: 1,
    explanation: "Llegaron intelectuales extranjeros que dinamizaron las ciencias humanas y enriquecieron la cultura nacional.",
    category: "Cultura"
  },
  {
    text: "¿Qué presidente enfrentó la Depresión del 29?",
    options: [
      "Eduardo Santos",
      "Alfonso López Pumarejo",
      "Enrique Olaya Herrera"
    ],
    correctIndex: 2,
    explanation: "Enrique Olaya Herrera gobernó entre 1930-1934 y manejó la crisis económica global de la Gran Depresión.",
    category: "Presidentes"
  },
  {
    text: "¿Cómo se llamó el proyecto de Alfonso López Pumarejo?",
    options: [
      "Revolución en Marcha",
      "Paz y Prosperidad",
      "Nueva Frontera"
    ],
    correctIndex: 0,
    explanation: "Su agenda 'Revolución en Marcha' transformó el Estado y la sociedad con profundas reformas.",
    category: "Presidentes"
  },
  {
    text: "¿Qué estableció la Constitución de 1936?",
    options: [
      "Propiedad sin límites",
      "Función social de la propiedad",
      "Eliminación de derechos laborales"
    ],
    correctIndex: 1,
    explanation: "Reconoció la función social de la propiedad y fortaleció la protección al trabajador.",
    category: "Derecho"
  },
  {
    text: "¿Qué afectó el segundo periodo de López Pumarejo?",
    options: [
      "Sin impacto externo",
      "Segunda Guerra Mundial",
      "Alianza con potencias del Eje"
    ],
    correctIndex: 1,
    explanation: "El contexto de la Segunda Guerra Mundial condicionó su segundo mandato y las políticas nacionales.",
    category: "Contexto"
  },
  {
    text: "¿Cuál fue el énfasis del gobierno de Eduardo Santos?",
    options: [
      "Desindustrialización",
      "Fortalecimiento industrial y relaciones internacionales",
      "Aislamiento diplomático"
    ],
    correctIndex: 1,
    explanation: "Consolidó las reformas anteriores, fortaleció la industria nacional y mejoró los lazos internacionales.",
    category: "Presidentes"
  },
  {
    text: "¿Qué ocurrió tras 1946?",
    options: [
      "Unidad liberal",
      "Regreso conservador por división liberal",
      "Fin de tensiones políticas"
    ],
    correctIndex: 1,
    explanation: "La división dentro del Partido Liberal facilitó el retorno del Partido Conservador al poder.",
    category: "Política"
  },
  {
    text: "¿Qué líder popular dijo 'Yo no soy un hombre, soy un pueblo'?",
    options: [
      "Jorge Eliécer Gaitán",
      "Laureano Gómez",
      "Eduardo Santos"
    ],
    correctIndex: 0,
    explanation: "Jorge Eliécer Gaitán encarnó la voz del pueblo con su liderazgo carismático y popular.",
    category: "Líderes"
  },
  {
    text: "¿Qué consecuencia tuvo el asesinato de Gaitán en 1948?",
    options: [
      "Transición pacífica",
      "El Bogotazo y violencia masiva",
      "Elecciones inmediatas"
    ],
    correctIndex: 1,
    explanation: "El Bogotazo detonó saqueos, incendios y violencia en Bogotá y otras ciudades colombianas.",
    category: "Violencia"
  },
  {
    text: "¿Qué secuelas dejó el periodo posterior a 1948?",
    options: [
      "Desmovilización total",
      "Surgimiento de guerrillas y más de 300.000 muertos",
      "Fin de la polarización"
    ],
    correctIndex: 1,
    explanation: "Escalada de violencia política prolongada que dejó una profunda tragedia humana en Colombia.",
    category: "Historia"
  }
];

// ===== REFERENCIAS AL DOM =====
const DOM = {
  // Pantalla de inicio
  landing: document.getElementById('landing'),
  goPlay: document.getElementById('goPlay'),
  
  // Contenedor principal
  wrap: document.querySelector('.wrap'),
  
  // Controles
  cellsInput: document.getElementById('cells'),
  stepInput: document.getElementById('step'),
  livesInput: document.getElementById('lives'),
  secondsInput: document.getElementById('seconds'),
  modeInput: document.getElementById('mode'),
  startBtn: document.getElementById('start'),
  
  // Pista y carro
  trackWrap: document.getElementById('trackWrap'),
  track: document.getElementById('track'),
  car: document.getElementById('car'),
  
  // Estadísticas
  stats: document.getElementById('stats'),
  posEl: document.getElementById('pos'),
  totalEl: document.getElementById('total'),
  lifEl: document.getElementById('lif'),
  ptsEl: document.getElementById('pts'),
  timEl: document.getElementById('tim'),
  
  // Preguntas
  questionBox: document.getElementById('question'),
  qCat: document.getElementById('qcat'),
  qNum: document.getElementById('qnum'),
  qText: document.getElementById('qtext'),
  opts: document.getElementById('opts'),
  justify: document.getElementById('justify'),
  feedback: document.getElementById('fb'),
  nextBtn: document.getElementById('next'),
  
  // Resultados
  endBox: document.getElementById('end'),
  endMsg: document.getElementById('endmsg'),
  r1: document.getElementById('r1'),
  r2: document.getElementById('r2'),
  r3: document.getElementById('r3'),
  r4: document.getElementById('r4'),
  rTotal: document.getElementById('rTotal'),
  restartBtn: document.getElementById('restart')
};

// ===== FUNCIONES DE UTILIDAD =====

/**
 * Reproduce un tono de audio
 * @param {boolean} isCorrect - true para sonido de acierto, false para error
 */
function playTone(isCorrect) {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.type = 'sine';
    oscillator.frequency.value = isCorrect ? 880 : 220;
    gainNode.gain.value = 0.06;
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.start();
    setTimeout(() => {
      oscillator.stop();
      audioContext.close();
    }, 240);
  } catch (error) {
    console.error('Error al reproducir audio:', error);
  }
}

/**
 * Construye la pista de carreras
 */
function buildTrack() {
  const cells = GameState.config.cells;
  DOM.track.style.setProperty('--cells', cells);
  DOM.track.innerHTML = '';
  
  for (let i = 0; i < cells; i++) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.setAttribute('data-position', i);
    
    if (i === cells - 1) {
      cell.classList.add('finish');
      cell.title = 'Meta';
    }
    
    DOM.track.appendChild(cell);
  }
  
  // Calcular píxeles por casilla
  const trackRect = DOM.track.getBoundingClientRect();
  const innerWidth = trackRect.width - 20; // Padding
  GameState.current.carPixelsPerCell = innerWidth / cells;
}

/**
 * Posiciona el carro en la pista
 */
function positionCar() {
  const position = GameState.current.position;
  
  // Recalcular si es necesario
  if (GameState.current.carPixelsPerCell === 0) {
    const trackRect = DOM.track.getBoundingClientRect();
    const innerWidth = trackRect.width - 20;
    GameState.current.carPixelsPerCell = innerWidth / GameState.config.cells;
  }
  
  const pixelPosition = 10 + (position * GameState.current.carPixelsPerCell);
  
  DOM.car.style.transform = `translateX(${pixelPosition}px)`;
  DOM.posEl.textContent = position;
  
  console.log(`Carro en posición ${position}, píxeles: ${pixelPosition}px`);
}

/**
 * Actualiza la UI de estadísticas
 */
function updateStats() {
  DOM.posEl.textContent = GameState.current.position;
  DOM.totalEl.textContent = GameState.config.cells;
  DOM.lifEl.textContent = GameState.current.lives;
  DOM.ptsEl.textContent = GameState.current.points;
}

/**
 * Inicia el temporizador de la pregunta
 */
function startTimer() {
  clearInterval(GameState.current.timer);
  
  GameState.current.timeLeft = GameState.config.seconds;
  DOM.timEl.textContent = GameState.current.timeLeft;
  DOM.timEl.classList.remove('low');
  
  GameState.current.timer = setInterval(() => {
    GameState.current.timeLeft--;
    DOM.timEl.textContent = GameState.current.timeLeft;
    
    if (GameState.current.timeLeft <= 5) {
      DOM.timEl.classList.add('low');
    }
    
    if (GameState.current.timeLeft <= 0) {
      clearInterval(GameState.current.timer);
      handleAnswer(-1); // Tiempo agotado
    }
  }, 1000);
}

/**
 * Detiene el temporizador
 */
function stopTimer() {
  clearInterval(GameState.current.timer);
  DOM.timEl.classList.remove('low');
}

/**
 * Renderiza la pregunta actual
 */
function renderQuestion() {
  const questionIndex = GameState.current.questionIndex;
  
  if (questionIndex >= questions.length) {
    finishGame();
    return;
  }
  
  const question = questions[questionIndex];
  
  // Actualizar metadata
  DOM.qCat.textContent = question.category;
  DOM.qNum.textContent = `Pregunta ${questionIndex + 1} de ${questions.length}`;
  
  // Actualizar texto
  DOM.qText.textContent = question.text;
  
  // Limpiar opciones anteriores
  DOM.opts.innerHTML = '';
  
  // Crear botones de opciones
  question.options.forEach((optionText, index) => {
    const button = document.createElement('button');
    button.className = 'option';
    button.textContent = optionText;
    button.onclick = () => selectOption(button, index);
    DOM.opts.appendChild(button);
  });
  
  // Resetear UI
  DOM.justify.value = '';
  DOM.feedback.style.display = 'none';
  DOM.nextBtn.style.display = 'none';
  
  // Iniciar temporizador
  startTimer();
}

/**
 * Maneja la selección de una opción
 */
function selectOption(button, optionIndex) {
  // Remover selección previa
  const allOptions = DOM.opts.querySelectorAll('.option');
  allOptions.forEach(opt => opt.classList.remove('selected'));
  
  // Seleccionar nueva opción
  button.classList.add('selected');
  
  // Procesar respuesta
  handleAnswer(optionIndex);
}

/**
 * Procesa la respuesta del jugador
 * @param {number} selectedIndex - Índice de la opción seleccionada (-1 si tiempo agotado)
 */
function handleAnswer(selectedIndex) {
  stopTimer();
  
  const question = questions[GameState.current.questionIndex];
  const isCorrect = selectedIndex === question.correctIndex;
  const justification = DOM.justify.value.trim();
  const timeUsed = GameState.config.seconds - GameState.current.timeLeft;
  
  // Calcular puntos
  let pointsDelta = 0;
  
  if (isCorrect) {
    const speedBonus = Math.max(0, GameState.current.timeLeft);
    pointsDelta = 10 + Math.floor(speedBonus / 3);
    
    // Bonus por justificación
    if (justification.length >= 20) {
      pointsDelta += 5;
    }
    
    // Avanzar en la pista
    const newPosition = Math.min(
      GameState.config.cells - 1,
      GameState.current.position + GameState.config.step
    );
    
    console.log(`Avanzando de ${GameState.current.position} a ${newPosition}`);
    GameState.current.position = newPosition;
    
    playTone(true);
    showFeedback(true, question.explanation);
  } else {
    pointsDelta = -5;
    
    // Retroceder y perder vida
    const newPosition = Math.max(0, GameState.current.position - 1);
    console.log(`Retrocediendo de ${GameState.current.position} a ${newPosition}`);
    GameState.current.position = newPosition;
    GameState.current.lives = Math.max(0, GameState.current.lives - 1);
    
    playTone(false);
    showFeedback(false, question.explanation);
  }
  
  // Actualizar puntos
  GameState.current.points += pointsDelta;
  
  // Guardar respuesta
  GameState.answers.push({
    questionIndex: GameState.current.questionIndex,
    selectedIndex,
    correct: isCorrect,
    justification,
    timeUsed,
    pointsEarned: pointsDelta
  });
  
  // Actualizar UI - IMPORTANTE: primero posicionar, luego stats
  positionCar();
  updateStats();
  
  // Deshabilitar opciones y mostrar correcta/incorrecta
  const allOptions = DOM.opts.querySelectorAll('.option');
  allOptions.forEach((opt, index) => {
    opt.disabled = true;
    opt.classList.add('disabled');
    
    if (index === question.correctIndex) {
      opt.classList.add('correct');
    }
    
    if (selectedIndex !== -1 && index === selectedIndex && index !== question.correctIndex) {
      opt.classList.add('wrong');
    }
  });
  
  // Mostrar botón siguiente
  DOM.nextBtn.style.display = 'block';
  
  // Verificar si el juego terminó
  if (GameState.current.lives <= 0) {
    DOM.nextBtn.textContent = 'Ver resultados';
    DOM.nextBtn.onclick = finishGame;
  } else if (GameState.current.position >= GameState.config.cells - 1) {
    DOM.nextBtn.textContent = '🏆 ¡Meta alcanzada! Ver resultados';
    DOM.nextBtn.onclick = finishGame;
  } else {
    DOM.nextBtn.textContent = 'Siguiente pregunta →';
    DOM.nextBtn.onclick = nextQuestion;
  }
}

/**
 * Muestra feedback de la respuesta
 */
function showFeedback(isCorrect, explanation) {
  DOM.feedback.style.display = 'block';
  
  if (isCorrect) {
    DOM.feedback.className = 'feedback ok';
    DOM.feedback.textContent = `✅ ¡Correcto! ${explanation}`;
  } else {
    DOM.feedback.className = 'feedback bad';
    DOM.feedback.textContent = `❌ Incorrecto. ${explanation}`;
  }
}

/**
 * Avanza a la siguiente pregunta
 */
function nextQuestion() {
  GameState.current.questionIndex++;
  
  if (GameState.current.questionIndex >= questions.length) {
    finishGame();
    return;
  }
  
  renderQuestion();
}

/**
 * Calcula la nota final (simple y directo)
 */
function calculateFinalGrade() {
  const answers = GameState.answers;
  const totalQuestions = answers.length;
  const correctAnswers = answers.filter(a => a.correct).length;
  const wrongAnswers = totalQuestions - correctAnswers;
  
  // Cálculo simple: cada respuesta correcta vale puntos
  const percentage = (correctAnswers / totalQuestions) * 100;
  const grade = Math.round(percentage / 10); // De 0 a 10
  
  // Determinar calificación
  let gradeText = '';
  if (grade >= 9) {
    gradeText = 'Excelente 🏆';
  } else if (grade >= 7) {
    gradeText = 'Bien 👍';
  } else if (grade >= 5) {
    gradeText = 'Regular 😐';
  } else {
    gradeText = 'Necesitas mejorar 📚';
  }
  
  return {
    correct: correctAnswers,
    wrong: wrongAnswers,
    points: GameState.current.points,
    grade: grade.toFixed(1),
    gradeText
  };
}

/**
 * Finaliza el juego y muestra resultados
 */
function finishGame() {
  stopTimer();
  
  // Ocultar pregunta
  DOM.questionBox.style.display = 'none';
  
  // Calcular resultados
  const results = calculateFinalGrade();
  
  // Determinar mensaje final
  let message = '';
  if (GameState.current.position >= GameState.config.cells - 1) {
    message = '🏆 ¡Felicitaciones! Llegaste a la meta';
  } else if (GameState.current.lives <= 0) {
    message = '💔 Se agotaron tus vidas';
  } else {
    message = '🏁 Fin del juego';
  }
  
  // Actualizar UI de resultados
  DOM.endMsg.textContent = message;
  document.getElementById('correctCount').textContent = results.correct;
  document.getElementById('wrongCount').textContent = results.wrong;
  document.getElementById('finalPoints').textContent = results.points;
  document.getElementById('rTotal').textContent = results.grade;
  document.getElementById('grade').textContent = results.gradeText;
  
  // Mostrar pantalla final
  DOM.endBox.style.display = 'block';
}

/**
 * Reinicia el juego
 */
function resetGame() {
  // Leer configuración
  GameState.config.cells = parseInt(DOM.cellsInput.value);
  GameState.config.step = parseInt(DOM.stepInput.value);
  GameState.config.lives = parseInt(DOM.livesInput.value);
  GameState.config.seconds = parseInt(DOM.secondsInput.value);
  GameState.config.mode = DOM.modeInput.value;
  
  // Resetear estado
  GameState.current.position = 0;
  GameState.current.points = 0;
  GameState.current.lives = GameState.config.lives;
  GameState.current.questionIndex = 0;
  GameState.current.timeLeft = 0;
  GameState.current.started = true;
  GameState.answers = [];
  
  // Mostrar elementos del juego primero
  DOM.stats.style.display = 'flex';
  DOM.trackWrap.style.display = 'block';
  DOM.questionBox.style.display = 'block';
  DOM.endBox.style.display = 'none';
  
  // Esperar un frame para que el DOM se actualice
  setTimeout(() => {
    // Construir pista
    buildTrack();
    positionCar();
    updateStats();
    
    // Renderizar primera pregunta
    renderQuestion();
  }, 50);
}

/**
 * Sale de la pantalla de inicio
 */
function exitLanding() {
  DOM.landing.style.display = 'none';
  DOM.wrap.style.display = 'flex';
}

// ===== EVENT LISTENERS =====

DOM.goPlay.addEventListener('click', exitLanding);
DOM.startBtn.addEventListener('click', resetGame);

if (DOM.restartBtn) {
  DOM.restartBtn.addEventListener('click', () => {
    DOM.endBox.style.display = 'none';
    DOM.questionBox.style.display = 'none';
    DOM.stats.style.display = 'none';
    DOM.trackWrap.style.display = 'none';
    resetGame();
  });
}

// Redimensionamiento de ventana
window.addEventListener('resize', () => {
  if (GameState.current.started) {
    buildTrack();
    positionCar();
  }
});

// ===== INICIALIZACIÓN =====
console.log('🏁 Rally del Conocimiento cargado correctamente');
console.log(`📚 ${questions.length} preguntas disponibles`);