/* ==========================================================================
   DATOS INICIALES Y ESTADO DE LA APLICACIÓN
   ========================================================================== */

// Generador de ilustraciones SVG referenciales embebidas (100% compatibles offline / GitHub Pages)
function createSvgIllustration(bgHex, accentHex, label, iconType) {
  const icons = {
    bottle: `<rect x="135" y="45" width="50" height="80" rx="12" fill="${accentHex}"/><rect x="148" y="30" width="24" height="15" rx="4" fill="#0284C7"/>`,
    bike: `<circle cx="120" cy="105" r="22" fill="none" stroke="${accentHex}" stroke-width="6"/><circle cx="200" cy="105" r="22" fill="none" stroke="${accentHex}" stroke-width="6"/><path d="M120 105 L155 75 L185 75 L200 105 M155 75 L145 105" fill="none" stroke="#0284C7" stroke-width="5"/>`,
    energy: `<polygon points="165,30 130,85 160,85 150,130 190,72 160,72" fill="${accentHex}"/>`,
    recycle: `<circle cx="160" cy="80" r="38" fill="none" stroke="${accentHex}" stroke-width="7" stroke-dasharray="18 8"/><polygon points="160,34 172,48 148,48" fill="#0284C7"/>`
  };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="160" viewBox="0 0 320 160">
    <rect width="320" height="160" fill="${bgHex}"/>
    ${icons[iconType] || icons.recycle}
    <text x="160" y="148" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#0F172A">${label}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const ROUTES_DATA = [
  {
    id: "r1",
    name: "Ruta Ciclovía Universitaria Norte",
    transport: "Bicicleta",
    timeMin: 18,
    safetyScore: 95,
    impactLevel: "Nulo",
    co2PerKm: 0,
    damageDetail: "0 g CO₂/km · Sin contaminación atmosférica ni sonora.",
    facilityType: "Parqueo",
    safeSpots: [
      "Ciclovía Norte - Parqueo Vigilado (Pabellón A)",
      "Módulo de Auxilio Ciclista y Descanso - Puerta 2"
    ]
  },
  {
    id: "r2",
    name: "Sendero Peatonal Alameda Central",
    transport: "A pie",
    timeMin: 25,
    safetyScore: 98,
    impactLevel: "Nulo",
    co2PerKm: 0,
    damageDetail: "0 g CO₂/km · Beneficio directo a la salud y cero emisiones.",
    facilityType: "Descanso",
    safeSpots: [
      "Boulevard Iluminado con Cámaras - Zona Segura",
      "Bancas Solares y Bebedero - Punto de Descanso"
    ]
  },
  {
    id: "r3",
    name: "Corredor Bus Universitario Expreso",
    transport: "Bus",
    timeMin: 22,
    safetyScore: 90,
    impactLevel: "Bajo",
    co2PerKm: 35,
    damageDetail: "35 g CO₂/km por pasajero · Reduce congestión vehicular en 70%.",
    facilityType: "Descanso",
    safeSpots: [
      "Estación Central - Bahía Segura y Descanso",
      "Paradero Facultad de Ciencias - Caseta de Seguridad"
    ]
  },
  {
    id: "r4",
    name: "Av. Principal - Carril Compartido Moto",
    transport: "Moto",
    timeMin: 14,
    safetyScore: 76,
    impactLevel: "Moderado",
    co2PerKm: 95,
    damageDetail: "95 g CO₂/km · Emisión moderada de gases y ruido urbano.",
    facilityType: "Parqueo",
    safeSpots: [
      "Puerta 3 Campus - Estacionamiento Eco Techado",
      "Módulo Médico Sur - Punto de Emergencia"
    ]
  },
  {
    id: "r5",
    name: "Vía Periférica - Auto Particular",
    transport: "Auto",
    timeMin: 20,
    safetyScore: 84,
    impactLevel: "Alto",
    co2PerKm: 192,
    damageDetail: "192 g CO₂/km · Alto impacto ambiental si viaja 1 sola persona.",
    facilityType: "Parqueo",
    safeSpots: [
      "Playa Sur - Zona de Auto Compartido (Carpool)",
      "Módulo Médico Sur - Punto de Emergencia"
    ]
  }
];

let HABITS_DATA = [
  {
    id: "h1",
    title: "Cero plásticos descartables con termo propio",
    category: "Residuos",
    frequency: "Diaria",
    schedule: "Toda la jornada · Bebederos del campus",
    benefit: "Evita 18 botellas plásticas al mes",
    adopted: true,
    image: createSvgIllustration("#E0F2FE", "#16A34A", "Termo Reutilizable", "bottle")
  },
  {
    id: "h2",
    title: "Viernes de Bicicleta o Caminata al Campus",
    category: "Movilidad",
    frequency: "Semanal",
    schedule: "Viernes 07:30 - 18:00 · Puerta Norte",
    benefit: "Ahorra 2.4 kg CO₂e por semana",
    adopted: false,
    image: createSvgIllustration("#F0F9FF", "#16A34A", "Movilidad Limpia", "bike")
  },
  {
    id: "h3",
    title: "Apagado responsable de equipos en aulas y labs",
    category: "Energía",
    frequency: "Diaria",
    schedule: "Al finalizar cada clase · Todos los pabellones",
    benefit: "Reduce 15% el consumo eléctrico diario",
    adopted: false,
    image: createSvgIllustration("#E0F2FE", "#16A34A", "Ahorro Energético", "energy")
  },
  {
    id: "h4",
    title: "Segregación en estaciones de reciclaje",
    category: "Residuos",
    frequency: "Diaria",
    schedule: "Comedor y bibliotecas · Puntos limpios",
    benefit: "Recupera 4 kg de papel/cartón al mes",
    adopted: true,
    image: createSvgIllustration("#F0F9FF", "#16A34A", "Segregación Activa", "recycle")
  }
];

const KEYWORDS_DICT = {
  huella: {
    title: "Huella de Carbono",
    text: "Total de gases de efecto invernadero emitidos directa o indirectamente por tus traslados o actividades diarias dentro de la universidad."
  },
  co2e: {
    title: "CO₂e (Dióxido de carbono equivalente)",
    text: "Unidad estándar que mide el impacto climático de distintos gases contaminantes expresados como la cantidad equivalente de CO₂."
  },
  dano: {
    title: "Índice de Daño Ambiental",
    text: "Clasificación (Nulo, Bajo, Moderado, Alto) que evalúa emisiones atmosféricas, consumo de recursos y generación de residuos por actividad."
  },
  activa: {
    title: "Movilidad Activa",
    text: "Desplazamientos realizados mediante esfuerzo físico (caminar o usar bicicleta), con cero emisiones contaminantes y beneficio cardiovascular."
  },
  seguro: {
    title: "Punto Seguro en Ruta",
    text: "Espacio iluminado, con vigilancia universitaria, parqueo protegido o asistencia médica rápida ante emergencias o descanso."
  }
};

const ENVIRONMENTAL_DATA = [
  { type: "Ruta", name: "Caminata (A pie)", metricValue: "0 g CO₂e/km", savings: "100% ahorro", damage: "Nulo", percent: 5 },
  { type: "Ruta", name: "Bicicleta", metricValue: "0 g CO₂e/km", savings: "100% ahorro", damage: "Nulo", percent: 5 },
  { type: "Ruta", name: "Bus Universitario", metricValue: "35 g CO₂e/km", savings: "82% ahorro vs auto", damage: "Bajo", percent: 22 },
  { type: "Ruta", name: "Moto Lineal", metricValue: "95 g CO₂e/km", savings: "50% ahorro vs auto", damage: "Moderado", percent: 52 },
  { type: "Ruta", name: "Auto Particular", metricValue: "192 g CO₂e/km", savings: "0% (línea base)", damage: "Alto", percent: 95 },
  { type: "Hábito", name: "Uso de Termo Reutilizable", metricValue: "-1.5 kg CO₂e/mes", savings: "18 botellas menos", damage: "Nulo", percent: 10 },
  { type: "Hábito", name: "Apagado de Equipos en Aula", metricValue: "-4.2 kg CO₂e/mes", savings: "15% energía", damage: "Bajo", percent: 15 }
];

let RESERVATIONS = [
  {
    id: "res-init-1",
    category: "Ruta / Parqueo",
    title: "Ruta Ciclovía Universitaria Norte",
    detail: "Ciclovía Norte - Parqueo Vigilado (Pabellón A)",
    code: "U20261010",
    timeSlot: "07:00 - 09:00"
  }
];

let highlightedRouteId = null;
let currentGuideStep = 1;

/* ==========================================================================
   UTILIDADES DE UI Y VISIBILIDAD DEL ESTADO
   ========================================================================== */
function showToast(message) {
  const toast = document.getElementById("system-toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 4200);
}

function setFieldError(groupId, errorId, message) {
  const group = document.getElementById(groupId);
  const errEl = document.getElementById(errorId);
  if (group) {
    if (message) group.classList.add("has-error");
    else group.classList.remove("has-error");
  }
  if (errEl) errEl.textContent = message || "";
}

/* ==========================================================================
   NAVEGACIÓN ENTRE LAS 4 VENTANAS (MENÚ + 3 SEGMENTOS)
   ========================================================================== */
function navigateTo(viewKey) {
  const map = {
    menu: "view-menu",
    seg1: "view-segment-1",
    seg2: "view-segment-2",
    seg3: "view-segment-3"
  };

  Object.entries(map).forEach(([key, sectionId]) => {
    const section = document.getElementById(sectionId);
    if (section) {
      const isTarget = key === viewKey;
      section.hidden = !isTarget;
      section.classList.toggle("active", isTarget);
    }
  });

  document.querySelectorAll(".nav-btn[data-nav]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-nav") === viewKey);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ==========================================================================
   SEGMENTO 1: RUTAS, FILTROS, RESERVAS Y CHATBOT IA
   ========================================================================== */
function renderRoutes() {
  const transportVal = document.getElementById("filter-transport").value;
  const impactVal = document.getElementById("filter-route-impact").value;
  const facilityVal = document.getElementById("filter-route-facility").value;

  const filtered = ROUTES_DATA.filter((r) => {
    const matchT = transportVal === "todos" || r.transport === transportVal;
    const matchI = impactVal === "todos" || r.impactLevel === impactVal;
    const matchF = facilityVal === "todos" || r.facilityType === facilityVal;
    return matchT && matchI && matchF;
  });

  const container = document.getElementById("routes-list");
  container.innerHTML = "";

  if (filtered.length === 0) {
    container.innerHTML = `<div class="form-card"><p>No hay rutas que coincidan con los filtros seleccionados. Prueba ampliar tu búsqueda.</p></div>`;
    return;
  }

  filtered.forEach((route) => {
    const card = document.createElement("article");
    card.className = `route-card ${highlightedRouteId === route.id ? "highlighted" : ""}`;
    card.innerHTML = `
      <div class="route-top">
        <div>
          <span class="pill-celeste">${route.transport} · ${route.timeMin} min · Seguridad ${route.safetyScore}%</span>
          <h2>${route.name}</h2>
        </div>
        <span class="impact-badge impact-${route.impactLevel}">Daño Ambiental: ${route.impactLevel}</span>
      </div>
      <p><strong>Impacto ecológico:</strong> ${route.damageDetail}</p>
      <div class="safe-stops-box">
        <strong>Puntos seguros, parqueos y descanso en ruta:</strong>
        <ul>
          ${route.safeSpots.map((s) => `<li>${s}</li>`).join("")}
        </ul>
      </div>
      <div>
        <button type="button" class="btn-green" data-prefill-route="${route.id}">
          Reservar punto en esta ruta
        </button>
      </div>
    `;
    container.appendChild(card);
  });

  // Llenar selector del formulario de reserva
  const routeSelect = document.getElementById("res-route-select");
  const currentSelected = routeSelect.value;
  routeSelect.innerHTML = `<option value="">-- Selecciona una ruta --</option>` +
    ROUTES_DATA.map((r) => `<option value="${r.name}">${r.name} (${r.transport})</option>`).join("");
  if (currentSelected) routeSelect.value = currentSelected;
}

function setupSegment1() {
  ["filter-transport", "filter-route-impact", "filter-route-facility"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderRoutes);
  });

  // Botón en cada tarjeta para prellenar formulario de reserva
  document.getElementById("routes-list").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-prefill-route]");
    if (!btn) return;
    const routeObj = ROUTES_DATA.find((r) => r.id === btn.getAttribute("data-prefill-route"));
    if (!routeObj) return;

    const selectRoute = document.getElementById("res-route-select");
    const selectStop = document.getElementById("res-stop-select");
    selectRoute.value = routeObj.name;
    if (routeObj.safeSpots[0]) {
      // Asegurar que la opción exista en el select
      const exists = Array.from(selectStop.options).some((o) => o.value === routeObj.safeSpots[0]);
      if (!exists) {
        const opt = document.createElement("option");
        opt.value = routeObj.safeSpots[0];
        opt.textContent = routeObj.safeSpots[0];
        selectStop.appendChild(opt);
      }
      selectStop.value = routeObj.safeSpots[0];
    }

    document.getElementById("route-reservation-box").scrollIntoView({ behavior: "smooth" });
    showToast(`Ruta "${routeObj.name}" cargada. Completa tu código universitario y horario para reservar.`);
  });

  // Validación con Prevención de Errores (Rojo) al reservar ruta
  document.getElementById("form-route-reserve").addEventListener("submit", (e) => {
    e.preventDefault();
    const routeVal = document.getElementById("res-route-select").value.trim();
    const stopVal = document.getElementById("res-stop-select").value.trim();
    const codeVal = document.getElementById("res-user-code").value.trim();
    const timeVal = document.getElementById("res-time-slot").value.trim();

    let valid = true;

    if (!routeVal) {
      setFieldError("fg-res-route", "err-res-route", "Selecciona una ruta obligatoria.");
      valid = false;
    } else {
      setFieldError("fg-res-route", "err-res-route", "");
    }

    if (!stopVal) {
      setFieldError("fg-res-stop", "err-res-stop", "Selecciona un punto seguro o parqueo.");
      valid = false;
    } else {
      setFieldError("fg-res-stop", "err-res-stop", "");
    }

    if (!codeVal || codeVal.length < 5) {
      setFieldError("fg-res-code", "err-res-code", "Ingresa un código universitario válido (mín. 5 caracteres).");
      valid = false;
    } else {
      setFieldError("fg-res-code", "err-res-code", "");
    }

    if (!timeVal) {
      setFieldError("fg-res-time", "err-res-time", "Elige una franja horaria.");
      valid = false;
    } else {
      setFieldError("fg-res-time", "err-res-time", "");
    }

    const banner = document.getElementById("route-form-alert");
    if (!valid) {
      banner.hidden = false;
      return;
    }
    banner.hidden = true;

    RESERVATIONS.push({
      id: `res-${Date.now()}`,
      category: "Ruta / Punto Seguro",
      title: routeVal,
      detail: stopVal,
      code: codeVal,
      timeSlot: timeVal
    });

    updateReservationsUI();
    e.target.reset();
    showToast("Reserva de punto seguro confirmada exitosamente.");
  });

  document.getElementById("btn-clear-route-form").addEventListener("click", () => {
    document.getElementById("form-route-reserve").reset();
    ["fg-res-route", "fg-res-stop", "fg-res-code", "fg-res-time"].forEach((fg, idx) => {
      const errIds = ["err-res-route", "err-res-stop", "err-res-code", "err-res-time"];
      setFieldError(fg, errIds[idx], "");
    });
    document.getElementById("route-form-alert").hidden = true;
  });

  // Chatbot IA Segmento 1 (Seguridad vs Tiempo)
  const aiOutput = document.getElementById("ai-route-output");

  function recommendRoute(criterion) {
    const sorted = [...ROUTES_DATA].sort((a, b) =>
      criterion === "safety" ? b.safetyScore - a.safetyScore : a.timeMin - b.timeMin
    );
    const best = sorted[0];
    const reason =
      criterion === "safety"
        ? `mayor índice de seguridad (${best.safetyScore}%), iluminación continua y puntos de auxilio.`
        : `menor tiempo estimado de llegada (${best.timeMin} min) con bahía de acceso rápida.`;

    aiOutput.hidden = false;
    aiOutput.innerHTML = `
      <p><strong>Sugerencia IA (${criterion === "safety" ? "Máxima Seguridad" : "Menor Tiempo"}):</strong></p>
      <p>Te recomendamos <strong>${best.name}</strong> (${best.transport}) porque ofrece ${reason}</p>
      <div class="ai-controls-row">
        <button type="button" class="btn-green" id="btn-accept-ai-route">Aceptar y destacar ruta</button>
        <button type="button" class="btn-outline" id="btn-reject-ai-route">Rechazar sugerencia</button>
      </div>
    `;

    document.getElementById("btn-accept-ai-route").onclick = () => {
      highlightedRouteId = best.id;
      document.getElementById("filter-transport").value = "todos";
      document.getElementById("filter-route-impact").value = "todos";
      document.getElementById("filter-route-facility").value = "todos";
      renderRoutes();
      showToast(`Ruta "${best.name}" destacada según recomendación.`);
    };

    document.getElementById("btn-reject-ai-route").onclick = () => {
      highlightedRouteId = null;
      aiOutput.hidden = true;
      renderRoutes();
    };
  }

  document.getElementById("ai-route-safety").addEventListener("click", () => recommendRoute("safety"));
  document.getElementById("ai-route-time").addEventListener("click", () => recommendRoute("time"));
  document.getElementById("ai-route-reset").addEventListener("click", () => {
    highlightedRouteId = null;
    aiOutput.hidden = true;
    renderRoutes();
  });
}

/* ==========================================================================
   SEGMENTO 2: HÁBITOS CON IMÁGENES, RESERVAS Y CHATBOT IA
   ========================================================================== */
function renderHabits() {
  const catVal = document.getElementById("filter-habit-cat").value;
  const freqVal = document.getElementById("filter-habit-freq").value;
  const statusVal = document.getElementById("filter-habit-status").value;

  const filtered = HABITS_DATA.filter((h) => {
    const matchC = catVal === "todas" || h.category === catVal;
    const matchF = freqVal === "todas" || h.frequency === freqVal;
    const matchS =
      statusVal === "todos" ||
      (statusVal === "adoptado" && h.adopted) ||
      (statusVal === "disponible" && !h.adopted);
    return matchC && matchF && matchS;
  });

  const grid = document.getElementById("habits-grid");
  grid.innerHTML = "";

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="form-card"><p>No se encontraron hábitos con esos filtros.</p></div>`;
    return;
  }

  filtered.forEach((habit) => {
    const card = document.createElement("article");
    card.className = "habit-card";
    card.innerHTML = `
      <img class="habit-img" src="${habit.image}" alt="Imagen referencial de ${habit.title}" />
      <div class="habit-body">
        <div class="habit-meta">
          <span>${habit.category} · ${habit.frequency}</span>
          <span>${habit.adopted ? "✓ En tu rutina" : "Disponible"}</span>
        </div>
        <h3>${habit.title}</h3>
        <p>${habit.benefit}</p>
        <p><small><strong>Horario/Lugar:</strong> ${habit.schedule}</small></p>
        <div class="habit-actions">
          <button type="button" class="${habit.adopted ? "btn-outline" : "btn-green"}" data-toggle-habit="${habit.id}">
            ${habit.adopted ? "Quitar de mi rutina" : "Adoptar hábito"}
          </button>
          <button type="button" class="btn-celeste" data-reserve-habit="${habit.id}">
            Reservar cupo
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function setupSegment2() {
  ["filter-habit-cat", "filter-habit-freq", "filter-habit-status"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderHabits);
  });

  document.getElementById("habits-grid").addEventListener("click", (e) => {
    const toggleBtn = e.target.closest("[data-toggle-habit]");
    if (toggleBtn) {
      const h = HABITS_DATA.find((item) => item.id === toggleBtn.getAttribute("data-toggle-habit"));
      if (h) {
        h.adopted = !h.adopted;
        renderHabits();
        showToast(h.adopted ? `Hábito "${h.title}" añadido a tu rutina.` : `Hábito "${h.title}" pausado.`);
      }
      return;
    }

    const reserveBtn = e.target.closest("[data-reserve-habit]");
    if (reserveBtn) {
      const h = HABITS_DATA.find((item) => item.id === reserveBtn.getAttribute("data-reserve-habit"));
      if (h) {
        RESERVATIONS.push({
          id: `res-${Date.now()}`,
          category: "Actividad / Hábito",
          title: h.title,
          detail: h.schedule,
          code: "Miembro Comunidad",
          timeSlot: h.frequency
        });
        updateReservationsUI();
        showToast(`Cupo reservado para "${h.title}".`);
      }
    }
  });

  // Formulario de creación de rutina con Prevención de Errores
  document.getElementById("form-new-habit").addEventListener("submit", (e) => {
    e.preventDefault();
    const nameVal = document.getElementById("new-habit-name").value.trim();
    const catVal = document.getElementById("new-habit-cat").value.trim();
    const freqVal = document.getElementById("new-habit-freq").value.trim();
    const schedVal = document.getElementById("new-habit-schedule").value.trim();
    const reserveSlot = document.getElementById("new-habit-reserve-slot").checked;

    let valid = true;

    if (!nameVal) {
      setFieldError("fg-habit-name", "err-habit-name", "Ingresa el nombre de la rutina o hábito.");
      valid = false;
    } else {
      setFieldError("fg-habit-name", "err-habit-name", "");
    }

    if (!catVal) {
      setFieldError("fg-habit-cat", "err-habit-cat", "Selecciona una categoría ambiental.");
      valid = false;
    } else {
      setFieldError("fg-habit-cat", "err-habit-cat", "");
    }

    if (!freqVal) {
      setFieldError("fg-habit-freq", "err-habit-freq", "Selecciona la frecuencia.");
      valid = false;
    } else {
      setFieldError("fg-habit-freq", "err-habit-freq", "");
    }

    if (!schedVal) {
      setFieldError("fg-habit-schedule", "err-habit-schedule", "Define un horario o lugar de referencia.");
      valid = false;
    } else {
      setFieldError("fg-habit-schedule", "err-habit-schedule", "");
    }

    const banner = document.getElementById("habit-form-alert");
    if (!valid) {
      banner.hidden = false;
      return;
    }
    banner.hidden = true;

    const iconMap = { Residuos: "recycle", Movilidad: "bike", Energía: "energy" };
    const newHabit = {
      id: `h-${Date.now()}`,
      title: nameVal,
      category: catVal,
      frequency: freqVal,
      schedule: schedVal,
      benefit: "Rutina personalizada de impacto positivo",
      adopted: true,
      image: createSvgIllustration("#E0F2FE", "#16A34A", nameVal.slice(0, 22), iconMap[catVal] || "recycle")
    };

    HABITS_DATA.unshift(newHabit);
    renderHabits();

    if (reserveSlot) {
      RESERVATIONS.push({
        id: `res-${Date.now()}`,
        category: "Taller / Seguimiento Hábito",
        title: nameVal,
        detail: schedVal,
        code: "Miembro Comunidad",
        timeSlot: freqVal
      });
      updateReservationsUI();
    }

    e.target.reset();
    showToast("Nueva rutina creada y añadida a tu lista.");
  });

  document.getElementById("btn-clear-habit-form").addEventListener("click", () => {
    document.getElementById("form-new-habit").reset();
    ["fg-habit-name", "fg-habit-cat", "fg-habit-freq", "fg-habit-schedule"].forEach((fg, idx) => {
      const errs = ["err-habit-name", "err-habit-cat", "err-habit-freq", "err-habit-schedule"];
      setFieldError(fg, errs[idx], "");
    });
    document.getElementById("habit-form-alert").hidden = true;
  });

  // Chatbot IA Segmento 2: Sugerencias según perfil
  const aiHabitOut = document.getElementById("ai-habit-output");
  const suggestionsBank = {
    "Estudiante-Residuos": {
      title: "Kit sin descartables en cafetería",
      cat: "Residuos",
      freq: "Diaria",
      sched: "Almuerzos · Comedor Universitario",
      benefit: "Evita 20 envases plásticos al mes"
    },
    "Estudiante-Movilidad": {
      title: "Caminata grupal desde estación principal",
      cat: "Movilidad",
      freq: "Diaria",
      sched: "07:45 AM · Puerta Principal",
      benefit: "Cero emisiones y mayor seguridad grupal"
    },
    "Estudiante-Energía": {
      title: "Modo ahorro en laptops y desconexión al salir",
      cat: "Energía",
      freq: "Diaria",
      sched: "Biblioteca Central",
      benefit: "Reduce 12% el consumo en salas de estudio"
    },
    "Docente-Residuos": {
      title: "Entregas digitales sin impresión en papel",
      cat: "Residuos",
      freq: "Semanal",
      sched: "Evaluaciones y sílabos · Aula Virtual",
      benefit: "Ahorra 300 hojas de papel por ciclo"
    },
    "Docente-Movilidad": {
      title: "Auto compartido entre colegas de facultad",
      cat: "Movilidad",
      freq: "Semanal",
      sched: "Martes y Jueves · Playa Docente",
      benefit: "Reduce hasta 65% emisiones por trayecto"
    },
    "Docente-Energía": {
      title: "Verificación de luces y proyector al cierre",
      cat: "Energía",
      freq: "Diaria",
      sched: "Aulas de Posgrado",
      benefit: "Ahorro continuo en horas valle"
    },
    "Administrativo-Residuos": {
      title: "Reutilización de papel y tóner ecoeficiente",
      cat: "Residuos",
      freq: "Diaria",
      sched: "Oficinas Administrativas",
      benefit: "Disminuye 40% residuos de oficina"
    },
    "Administrativo-Movilidad": {
      title: "Uso de bus institucional en hora punta",
      cat: "Movilidad",
      freq: "Diaria",
      sched: "08:00 y 17:30 · Paradero Central",
      benefit: "Ahorra 3.1 kg CO₂e semanales"
    },
    "Administrativo-Energía": {
      title: "Apagado total de estaciones al finalizar turno",
      cat: "Energía",
      freq: "Diaria",
      sched: "17:30 · Edificio Administrativo",
      benefit: "Elimina consumo fantasma nocturno"
    }
  };

  document.getElementById("btn-ai-suggest-habit").addEventListener("click", () => {
    const role = document.getElementById("ai-habit-role").value;
    const goal = document.getElementById("ai-habit-goal").value;
    const sug = suggestionsBank[`${role}-${goal}`];

    aiHabitOut.hidden = false;
    aiHabitOut.innerHTML = `
      <p><strong>Hábito sugerido para ${role} (${goal}):</strong></p>
      <p><strong>${sug.title}</strong> — ${sug.benefit} (${sug.freq} · ${sug.sched})</p>
      <div class="ai-controls-row">
        <button type="button" class="btn-green" id="btn-accept-ai-habit">Aceptar y agregar</button>
        <button type="button" class="btn-celeste" id="btn-edit-ai-habit">Editar en formulario</button>
        <button type="button" class="btn-outline" id="btn-reject-ai-habit">Descartar</button>
      </div>
    `;

    document.getElementById("btn-accept-ai-habit").onclick = () => {
      HABITS_DATA.unshift({
        id: `h-ai-${Date.now()}`,
        title: sug.title,
        category: sug.cat,
        frequency: sug.freq,
        schedule: sug.sched,
        benefit: sug.benefit,
        adopted: true,
        image: createSvgIllustration("#E0F2FE", "#16A34A", sug.title.slice(0, 20), "recycle")
      });
      renderHabits();
      aiHabitOut.hidden = true;
      showToast(`Hábito sugerido "${sug.title}" agregado a tu lista.`);
    };

    document.getElementById("btn-edit-ai-habit").onclick = () => {
      document.getElementById("new-habit-name").value = sug.title;
      document.getElementById("new-habit-cat").value = sug.cat;
      document.getElementById("new-habit-freq").value = sug.freq;
      document.getElementById("new-habit-schedule").value = sug.sched;
      document.getElementById("form-new-habit").scrollIntoView({ behavior: "smooth" });
      showToast("Sugerencia cargada en el formulario para que la edites.");
    };

    document.getElementById("btn-reject-ai-habit").onclick = () => {
      aiHabitOut.hidden = true;
    };
  });
}

/* ==========================================================================
   SEGMENTO 3: CONSULTA DE DATOS, PALABRAS CLAVE Y CHATBOT PASO A PASO
   ========================================================================== */
function renderDataResults(items, metricMode = "impacto") {
  const tbody = document.getElementById("data-results-body");
  const counter = document.getElementById("results-counter");
  tbody.innerHTML = "";
  counter.textContent = `${items.length} registros`;

  items.forEach((row) => {
    const indicatorText =
      metricMode === "ahorro"
        ? row.savings
        : metricMode === "riesgo"
        ? `Nivel ${row.damage}`
        : row.metricValue;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${row.type}</strong></td>
      <td>${row.name}</td>
      <td>${indicatorText}</td>
      <td><span class="impact-badge impact-${row.damage}">${row.damage}</span></td>
      <td>
        <div class="bar-track" title="Intensidad de impacto: ${row.percent}%">
          <div class="bar-fill ${row.damage === "Alto" ? "high-damage" : ""}" style="width: ${row.percent}%"></div>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function setupSegment3() {
  // Palabras clave interactivas (Revelación progresiva)
  const defBox = document.getElementById("keyword-definition-box");
  const defTitle = document.getElementById("kw-def-title");
  const defText = document.getElementById("kw-def-text");

  function openKeyword(kwKey) {
    const info = KEYWORDS_DICT[kwKey];
    if (!info) return;
    defTitle.textContent = info.title;
    defText.textContent = info.text;
    defBox.hidden = false;

    document.querySelectorAll(".kw-chip").forEach((chip) => {
      chip.classList.toggle("active", chip.getAttribute("data-kw") === kwKey);
    });
  }

  document.getElementById("view-segment-3").addEventListener("click", (e) => {
    const kwTrigger = e.target.closest("[data-kw]");
    if (kwTrigger) {
      openKeyword(kwTrigger.getAttribute("data-kw"));
    }
  });

  document.getElementById("btn-close-kw").addEventListener("click", () => {
    defBox.hidden = true;
    document.querySelectorAll(".kw-chip").forEach((c) => c.classList.remove("active"));
  });

  // Formulario de Consulta con Prevención de Errores
  document.getElementById("form-data-query").addEventListener("submit", (e) => {
    e.preventDefault();
    const typeVal = document.getElementById("query-type").value;
    const metricVal = document.getElementById("query-metric").value;
    const searchVal = document.getElementById("query-search").value.trim().toLowerCase();

    const alertBanner = document.getElementById("query-form-alert");
    if (!metricVal) {
      setFieldError("fg-query-metric", "err-query-metric", "Selecciona un indicador obligatorio.");
      alertBanner.hidden = false;
      return;
    }

    setFieldError("fg-query-metric", "err-query-metric", "");
    alertBanner.hidden = true;

    const filtered = ENVIRONMENTAL_DATA.filter((item) => {
      const matchType = typeVal === "todos" || item.type === typeVal;
      const matchText =
        !searchVal ||
        item.name.toLowerCase().includes(searchVal) ||
        item.damage.toLowerCase().includes(searchVal);
      return matchType && matchText;
    });

    renderDataResults(filtered, metricVal);
    showToast(`Consulta ejecutada: ${filtered.length} resultados encontrados.`);
  });

  document.getElementById("btn-reset-query").addEventListener("click", () => {
    document.getElementById("form-data-query").reset();
    document.getElementById("query-metric").value = "impacto";
    setFieldError("fg-query-metric", "err-query-metric", "");
    document.getElementById("query-form-alert").hidden = true;
    renderDataResults(ENVIRONMENTAL_DATA, "impacto");
  });

  // Chatbot IA Segmento 3: Guía paso a paso
  const steps = [
    {
      title: "Paso 1 de 3: Elegir el tipo de origen",
      desc: "Selecciona si quieres consultar emisiones de Rutas de transporte o de Hábitos diarios.",
      apply: () => {
        document.getElementById("query-type").value = "Ruta";
        showToast("Paso 1 aplicado: Origen filtrado a 'Solo Rutas de Transporte'.");
      }
    },
    {
      title: "Paso 2 de 3: Seleccionar el indicador ambiental",
      desc: "Elige 'Impacto / Emisión de CO₂e' para comparar cuánto contamina cada opción.",
      apply: () => {
        document.getElementById("query-metric").value = "impacto";
        setFieldError("fg-query-metric", "err-query-metric", "");
        document.getElementById("query-form-alert").hidden = true;
        showToast("Paso 2 aplicado: Indicador 'CO₂e' seleccionado.");
      }
    },
    {
      title: "Paso 3 de 3: Ejecutar consulta y revisar palabras clave",
      desc: "Presiona 'Ejecutar Consulta' y toca cualquier término subrayado (como CO₂e) si deseas ver su definición.",
      apply: () => {
        document.getElementById("query-metric").value = "impacto";
        document.getElementById("form-data-query").dispatchEvent(new Event("submit"));
      }
    }
  ];

  function renderGuideStep() {
    const s = steps[currentGuideStep - 1];
    document.getElementById("ai-step-title").textContent = s.title;
    document.getElementById("ai-step-desc").textContent = s.desc;
  }

  document.getElementById("btn-ai-apply-step").addEventListener("click", () => {
    steps[currentGuideStep - 1].apply();
  });

  document.getElementById("btn-ai-next-step").addEventListener("click", () => {
    currentGuideStep = currentGuideStep < 3 ? currentGuideStep + 1 : 1;
    renderGuideStep();
  });

  document.getElementById("btn-ai-reset-step").addEventListener("click", () => {
    currentGuideStep = 1;
    renderGuideStep();
  });
}

/* ==========================================================================
   GESTIÓN DE RESERVAS Y NOMBRE DE INICIATIVA (CONTROL Y LIBERTAD)
   ========================================================================== */
function updateReservationsUI() {
  document.getElementById("reservations-count").textContent = RESERVATIONS.length;
  const list = document.getElementById("reservations-list");
  list.innerHTML = "";

  if (RESERVATIONS.length === 0) {
    list.innerHTML = `<p>No tienes reservas activas en este momento.</p>`;
    return;
  }

  RESERVATIONS.forEach((res) => {
    const item = document.createElement("div");
    item.className = "reservation-item";
    item.innerHTML = `
      <span class="pill-celeste">${res.category}</span>
      <strong>${res.title}</strong>
      <span>Ubicación / Detalle: ${res.detail}</span>
      <span>Horario / Frecuencia: <strong>${res.timeSlot}</strong> · Usuario: ${res.code}</span>
      <div class="reservation-item-actions">
        <button type="button" class="btn-outline" data-edit-res="${res.id}">Cambiar horario</button>
        <button type="button" class="btn-danger-outline" data-cancel-res="${res.id}">Cancelar reserva</button>
      </div>
    `;
    list.appendChild(item);
  });
}

function setupModals() {
  const resModal = document.getElementById("reservations-modal");
  document.getElementById("btn-open-reservations").addEventListener("click", () => {
    updateReservationsUI();
    resModal.hidden = false;
  });
  document.getElementById("btn-close-reservations").addEventListener("click", () => {
    resModal.hidden = true;
  });

  document.getElementById("reservations-list").addEventListener("click", (e) => {
    const cancelBtn = e.target.closest("[data-cancel-res]");
    if (cancelBtn) {
      const id = cancelBtn.getAttribute("data-cancel-res");
      RESERVATIONS = RESERVATIONS.filter((r) => r.id !== id);
      updateReservationsUI();
      showToast("Reserva cancelada.");
      return;
    }

    const editBtn = e.target.closest("[data-edit-res]");
    if (editBtn) {
      const id = editBtn.getAttribute("data-edit-res");
      const target = RESERVATIONS.find((r) => r.id === id);
      if (target) {
        const slots = ["07:00 - 09:00", "09:00 - 13:00", "13:00 - 17:00", "17:00 - 21:00"];
        const nextIdx = (slots.indexOf(target.timeSlot) + 1) % slots.length;
        target.timeSlot = slots[nextIdx];
        updateReservationsUI();
        showToast(`Horario actualizado a ${target.timeSlot}.`);
      }
    }
  });

  // Modal para editar nombre de la empresa
  const brandModal = document.getElementById("brand-modal");
  document.getElementById("btn-edit-brand").addEventListener("click", () => {
    document.getElementById("input-brand-name").value = document.getElementById("brand-name-display").textContent;
    setFieldError("fg-brand-input", "err-brand-name", "");
    brandModal.hidden = false;
  });

  const closeBrand = () => {
    brandModal.hidden = true;
  };
  document.getElementById("btn-close-brand").addEventListener("click", closeBrand);
  document.getElementById("btn-cancel-brand").addEventListener("click", closeBrand);

  document.getElementById("form-brand-name").addEventListener("submit", (e) => {
    e.preventDefault();
    const val = document.getElementById("input-brand-name").value.trim();
    if (!val) {
      setFieldError("fg-brand-input", "err-brand-name", "El nombre no puede quedar vacío.");
      return;
    }
    setFieldError("fg-brand-input", "err-brand-name", "");
    document.getElementById("brand-name-display").textContent = val;
    document.title = `${val} · Comunidad Universitaria Sostenible`;
    closeBrand();
    showToast(`Nombre actualizado a "${val}".`);
  });
}

/* ==========================================================================
   INICIALIZACIÓN
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  // Navegación global
  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => navigateTo(btn.getAttribute("data-nav")));
  });

  renderRoutes();
  setupSegment1();

  renderHabits();
  setupSegment2();

  document.getElementById("query-metric").value = "impacto";
  renderDataResults(ENVIRONMENTAL_DATA, "impacto");
  setupSegment3();

  updateReservationsUI();
  setupModals();
});