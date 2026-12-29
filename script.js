// Versión visible en el pie de página. Actualizar en cada cambio publicado.
const APP_VERSION = "3.4";
const APP_AUTHOR = "Claudio Bertolin";
const APP_UPDATED = "29/12/2026";

const defaults = {
  labelMode: "auto",
  labelWidth: "",
  labelHeight: "",
  packShape: "",
  packWidth: "",
  packDiameter: "",
  packPerimeter: "",
  packHeight: "",
  marca: "ALGO DULCE",
  rubro: "REPOSTERÍA",
  producto: "Alfajor relleno de dulce de leche con baño de producto de repostería semiamargo",
  pesoValor: "120",
  pesoUnidad: "g",
  tenorValor: "23",
  industria: "INDUSTRIA ARGENTINA",
  instagram: "@algodulce.2431",
  facebook: "",
  porcion: "50 g (1 unidad)",
  energiaKcal: "233",
  energiaKj: "976",
  energiaVdValor: "12",
  energiaVdDash: false,
  carbohidratosValor: "31",
  carbohidratosVdValor: "10",
  carbohidratosVdDash: false,
  azucaresValor: "15",
  azucaresVdValor: "",
  azucaresVdDash: true,
  azucaresAnadidosValor: "15",
  azucaresAnadidosVdValor: "",
  azucaresAnadidosVdDash: true,
  proteinasValor: "3.7",
  proteinasVdValor: "5",
  proteinasVdDash: false,
  grasasTotalesValor: "10",
  grasasTotalesVdValor: "18",
  grasasTotalesVdDash: false,
  grasasSaturadasValor: "5.4",
  grasasSaturadasVdValor: "25",
  grasasSaturadasVdDash: false,
  grasasTransValor: "0",
  grasasTransVdValor: "",
  grasasTransVdDash: true,
  fibraValor: "0.5",
  fibraVdValor: "2",
  fibraVdDash: false,
  sodioValor: "120",
  sodioVdValor: "5",
  sodioVdDash: false,
  ingredientes: "Harina de trigo 0000 enriquecida según Ley 25630 (hierro: 30 mg/kg, ácido fólico: 2,2 mg/kg, tiamina (B1): 6,3 mg/kg, riboflavina (B2): 1,3 mg/kg, niacina: 13 mg/kg), manteca, azúcar rubio, avena, huevo, azúcar, almidón de maíz, bicarbonato de sodio, sal, canela molida.",
  alergenos: "CONTIENE AVENA, HUEVO, SULFITOS Y DERIVADOS DE TRIGO Y LECHE.",
  elaboradoPor: "Nombre del elaborador",
  domicilio: "Calle 1234 - Rosario - Santa Fe",
  gip: "1267/2025-01",
  conservacion: "Conservar en lugar fresco y seco",
  fechaElaboracion: "",
  fechaVencimiento: "",
  venta: "VENTA EXCLUSIVA EN ROSARIO",
  excesoAzucares: true,
  excesoGrasasTotales: true,
  excesoGrasasSaturadas: true,
  excesoCalorias: true,
  excesoSodio: false,
  leyendaEdulcorantes: false,
  leyendaCafeina: false
};

const nutritionLabels = [
  ["energia", "energiaVd", "Valor energético"],
  ["carbohidratos", "carbohidratosVd", "Carbohidratos"],
  ["azucares", "azucaresVd", "Azúcares totales"],
  ["azucaresAnadidos", "azucaresAnadidosVd", "Azúcares añadidos"],
  ["proteinas", "proteinasVd", "Proteínas"],
  ["grasasTotales", "grasasTotalesVd", "Grasas totales"],
  ["grasasSaturadas", "grasasSaturadasVd", "Grasas saturadas"],
  ["grasasTrans", "grasasTransVd", "Grasas trans"],
  ["fibra", "fibraVd", "Fibra alimentaria"],
  ["sodio", "sodioVd", "Sodio"]
];

const sealLabels = [
  ["excesoAzucares", "Exceso en azúcares", "octogono-excesoenazucares.png"],
  ["excesoGrasasTotales", "Exceso en grasas totales", "octogono-excesoengrasastotales.png"],
  ["excesoGrasasSaturadas", "Exceso en grasas saturadas", "octogono-excesoengrasassaturadas.png"],
  ["excesoSodio", "Exceso en sodio", "octogono-excesoensodio.png"],
  ["excesoCalorias", "Exceso en calorías", "octogono-excesoencalorias.png"]
];

const MEASURE_FIELDS = ["labelMode", "labelWidth", "labelHeight", "packShape", "packWidth", "packDiameter", "packPerimeter", "packHeight"];

// Medida que se muestra en la vista previa hasta que se cargan las de la etiqueta.
const PREVIEW_LABEL_CM = 10;

// Formatos fijos de las versiones anteriores a la 3.0: sirven para abrir los datos guardados con ellas.
const legacyTemplates = {
  frasco: { labelWidth: "6", labelHeight: "7", packShape: "cilindrico" },
  panificacionOtros: { labelWidth: "10", labelHeight: "10", packShape: "plano" },
  panificacionBudines: { labelWidth: "10", labelHeight: "5", packShape: "plano" },
  panificacionCookies: { labelWidth: "7", labelHeight: "7", packShape: "plano" }
};

const legendLabels = [
  ["leyendaEdulcorantes", "Contiene edulcorantes, no recomendable en niños/as", "leyenda-edulcorantes.png"],
  ["leyendaCafeina", "Contiene cafeína. Evitar en niños/as", "leyenda-cafeina.png"]
];

// Tablas I y II del Anexo II: lado del octógono y ancho de la leyenda (el alto es la cuarta parte), en cm.
const sealSizeTable = [
  { min: 10, max: 15, size: 1.1, legend: 2.2, exclusiveMin: true },
  { min: 15, max: 20, size: 1.3, legend: 2.3 },
  { min: 20, max: 25, size: 1.4, legend: 2.3 },
  { min: 25, max: 30, size: 1.5, legend: 2.5 },
  { min: 30, max: 35, size: 1.7, legend: 2.7 },
  { min: 35, max: 40, size: 1.8, legend: 2.9 },
  { min: 40, max: 50, size: 2.0, legend: 3.2 },
  { min: 50, max: 60, size: 2.2, legend: 3.5 },
  { min: 60, max: 80, size: 2.5, legend: 4.0 },
  { min: 80, max: 100, size: 2.8, legend: 4.5 },
  { min: 100, max: 125, size: 3.1, legend: 5.0 },
  { min: 125, max: 150, size: 3.4, legend: 5.5 },
  { min: 150, max: 200, size: 3.9, legend: 6.4 },
  { min: 200, max: 250, size: 4.4, legend: 7.1 },
  { min: 250, max: 300, size: 4.8, legend: 7.8 }
];

const forms = document.querySelectorAll("form");
const fields = document.querySelectorAll("input[name], textarea[name], select[name]");
const measureField = (name) => document.querySelector(`[name='${name}']`);
const packShapeField = measureField("packShape");
const packDiameterField = measureField("packDiameter");
const packPerimeterField = measureField("packPerimeter");
const packHeightField = measureField("packHeight");
const packMeasures = document.querySelector("[data-pack-measures]");
const labelWidthField = measureField("labelWidth");
const labelHeightField = measureField("labelHeight");
const labelResult = document.querySelector("#labelResult");
const packResult = document.querySelector("#packResult");
const allergensField = document.querySelector("textarea[name='alergenos']");
const nutritionRows = document.querySelector("#nutritionRows");
const octagonStrip = document.querySelector("[data-octagons]");
const stage = document.querySelector("#labelsStage");
const labelSizeHint = document.querySelector("#labelSizeHint");
const octagonCaption = document.querySelector("#octagonCaption");
const logo = document.querySelector("#brandLogo");
const logoInput = document.querySelector("input[name='logo']");
const logoFileName = document.querySelector("#logoFileName");
const logoError = document.querySelector("#logoError");
const manufacturerForm = document.querySelector("#dorso");
const dateFields = document.querySelectorAll("[data-date-mask]");
const gipField = document.querySelector("input[name='gip']");
const printMessage = document.querySelector("#printMessage");
const printBtn = document.querySelector("#printBtn");
const calcVdBtn = document.querySelector("#calcVdBtn");
const vdDashFields = document.querySelectorAll(".vd-field input[type='checkbox']");
const cropModal = document.querySelector("#cropModal");
const cropCanvas = document.querySelector("#cropCanvas");
const cropStage = document.querySelector("#cropStage");
const cropZoom = document.querySelector("#cropZoom");
const cropApplyBtn = document.querySelector("#cropApplyBtn");
const cropCancelBtns = document.querySelectorAll("#cropCancelBtn, #cropCancelBtn2");
const exportDataBtn = document.querySelector("#exportDataBtn");
const importDataBtn = document.querySelector("#importDataBtn");
const importDataInput = document.querySelector("#importDataInput");
const cropContext = cropCanvas.getContext("2d");
const cropState = {
  image: null,
  scale: 1,
  minScale: 1,
  x: 0,
  y: 0,
  dragging: false,
  startX: 0,
  startY: 0,
  startImageX: 0,
  startImageY: 0
};

function setMessage(text, tone = "error") {
  printMessage.textContent = text;
  printMessage.dataset.tone = text ? tone : "";
}

function displayNumber(value) {
  return String(value || "").replace(".", ",");
}

function nutrientValue(state, key, unit) {
  return state[`${key}Valor`] ? `${displayNumber(state[`${key}Valor`])} ${unit}` : "";
}

function dailyValue(state, key) {
  return state[`${key}VdDash`] ? "-" : displayNumber(state[`${key}VdValor`]);
}

function readState() {
  const state = [...fields].reduce((currentState, field) => {
    currentState[field.name] = field.type === "checkbox" ? field.checked : field.value;
    return currentState;
  }, {});
  state.peso = state.pesoValor ? `${displayNumber(state.pesoValor)} ${state.pesoUnidad || ""}`.trim() : "";
  state.tenor = state.tenorValor ? `${displayNumber(state.tenorValor)}%` : "";
  state.energia = state.energiaKcal || state.energiaKj ? `${displayNumber(state.energiaKcal)} kcal = ${displayNumber(state.energiaKj)} kJ` : "";
  state.energiaVd = dailyValue(state, "energia");
  state.carbohidratos = nutrientValue(state, "carbohidratos", "g");
  state.carbohidratosVd = dailyValue(state, "carbohidratos");
  state.azucares = nutrientValue(state, "azucares", "g");
  state.azucaresVd = dailyValue(state, "azucares");
  state.azucaresAnadidos = nutrientValue(state, "azucaresAnadidos", "g");
  state.azucaresAnadidosVd = dailyValue(state, "azucaresAnadidos");
  state.proteinas = nutrientValue(state, "proteinas", "g");
  state.proteinasVd = dailyValue(state, "proteinas");
  state.grasasTotales = nutrientValue(state, "grasasTotales", "g");
  state.grasasTotalesVd = dailyValue(state, "grasasTotales");
  state.grasasSaturadas = nutrientValue(state, "grasasSaturadas", "g");
  state.grasasSaturadasVd = dailyValue(state, "grasasSaturadas");
  state.grasasTrans = nutrientValue(state, "grasasTrans", "g");
  state.grasasTransVd = dailyValue(state, "grasasTrans");
  state.fibra = nutrientValue(state, "fibra", "g");
  state.fibraVd = dailyValue(state, "fibra");
  state.sodio = nutrientValue(state, "sodio", "mg");
  state.sodioVd = dailyValue(state, "sodio");
  return state;
}

function writeState(state) {
  fields.forEach((field) => {
    if (!(field.name in state) || field.type === "file") return;
    if (field.type === "checkbox") {
      field.checked = Boolean(state[field.name]);
    } else {
      field.value = state[field.name];
    }
  });
  syncDailyValueControls();
}

function syncDailyValueControls() {
  vdDashFields.forEach((field) => {
    const numberField = field.closest(".vd-field").querySelector("input[type='number']");
    numberField.disabled = field.checked;
    numberField.required = !field.checked;
  });
}

function renderNutrition(state) {
  nutritionRows.innerHTML = nutritionLabels
    .map(([key, vdKey, label]) => `<tr><td>${label}</td><td>${escapeHtml(state[key])}</td><td>${escapeHtml(state[vdKey])}</td></tr>`)
    .join("");
}

// ---------- Adaptar el contenido a la medida de la etiqueta ----------
// Todos los tamaños de texto del CSS se multiplican por --front-scale o --back-scale.
// Se busca la escala más grande que entre, sin bajar del mínimo legible.

const FRONT_SCALE_MIN = 0.78;
// Con 0,78 la letra más chica del dorso queda en 1 mm de alto, el mínimo del Código Alimentario.
const BACK_SCALE_MIN = 0.78;
const LOGO_BASE_CM = 3.55;
const LOGO_MIN_CM = 1.2;

const frontLabel = document.querySelector(".label-front");
const frontBody = document.querySelector(".front-body");
const logoBlock = document.querySelector(".logo-block");
const brandName = document.querySelector(".logo-block strong");
const productCopy = document.querySelector(".product-copy");
const backLabel = document.querySelector(".label-back");
const labelFit = { front: true, back: true };

function largestThatFits(min, max, fits) {
  if (!fits(min)) return 0;
  if (fits(max)) return max;
  let low = min;
  let high = max;
  for (let step = 0; step < 7; step += 1) {
    const middle = (low + high) / 2;
    if (fits(middle)) low = middle;
    else high = middle;
  }
  return low;
}

function setFront(layout, scale, logoCm) {
  stage.dataset.front = layout;
  stage.style.setProperty("--front-scale", scale);
  stage.style.setProperty("--logo-size", `${logoCm}cm`);
  // La marca se achica sola si es larga, sin arrastrar al resto del texto.
  let brandScale = 1;
  brandName.style.setProperty("--brand-scale", brandScale);
  while (brandName.scrollWidth > logoBlock.clientWidth && brandScale > 0.45) {
    brandScale -= 0.05;
    brandName.style.setProperty("--brand-scale", brandScale);
  }
}

const hasWideChild = (block) => [block, ...block.children].some((node) => node.scrollWidth > block.clientWidth + 1);

function frontContentHeight() {
  const gap = parseFloat(getComputedStyle(frontBody).rowGap);
  return stage.dataset.front === "columna"
    ? logoBlock.offsetHeight + productCopy.offsetHeight + gap
    : Math.max(logoBlock.offsetHeight, productCopy.offsetHeight);
}

function frontPadding() {
  const style = getComputedStyle(frontBody);
  return parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
}

const frontFitsWidth = () => !hasWideChild(logoBlock) && !hasWideChild(productCopy);

function frontFits() {
  return frontContentHeight() <= frontBody.clientHeight - frontPadding() + 1 && frontFitsWidth();
}

function fitFront(label) {
  const maxScale = Math.min(1.8, Math.max(1, Math.sqrt(label.widthCm * label.heightCm) / 10));
  const layouts = label.heightCm > label.widthCm ? ["columna", "fila"] : ["fila", "columna"];
  const search = () => {
    let best = null;
    layouts.forEach((layout) => {
      let logoCm = 0;
      let scale = largestThatFits(FRONT_SCALE_MIN, maxScale, (value) => {
        setFront(layout, value, LOGO_BASE_CM * value);
        return frontFits();
      });
      if (scale) {
        logoCm = LOGO_BASE_CM * scale;
      } else {
        // No entra con el logo completo: texto al mínimo y logo más chico.
        scale = FRONT_SCALE_MIN;
        logoCm = largestThatFits(LOGO_MIN_CM, LOGO_BASE_CM * FRONT_SCALE_MIN, (value) => {
          setFront(layout, scale, value);
          return frontFits();
        });
      }
      if (logoCm && (!best || logoCm > best.logoCm * 1.05)) best = { layout, scale, logoCm };
    });
    return best;
  };
  stage.classList.remove("is-breaking-words");
  let best = search();
  if (!best) {
    stage.classList.add("is-breaking-words");
    best = search();
  }
  setFront(best?.layout || layouts[0], best?.scale || FRONT_SCALE_MIN, best?.logoCm || LOGO_MIN_CM);
  return Boolean(best);
}

function setBack(layout, scale) {
  stage.dataset.back = layout;
  stage.style.setProperty("--back-scale", scale);
}

function backFitsWidth() {
  const table = backLabel.querySelector(".nutrition-table");
  const box = backLabel.querySelector(".nutrition-box");
  return backLabel.scrollWidth <= backLabel.clientWidth + 1
    && table.offsetWidth <= box.clientWidth + 1
    && !hasWideChild(backLabel.querySelector(".maker-data"));
}

function backFits() {
  return backLabel.scrollHeight <= backLabel.clientHeight + 1 && backFitsWidth();
}

function fitBack(label) {
  const maxScale = Math.min(1.6, Math.max(1, Math.sqrt(label.widthCm * label.heightCm) / 8.5));
  const layouts = label.widthCm > label.heightCm * 1.3 ? ["fila", "columna"] : ["columna", "fila"];
  let best = null;
  layouts.forEach((layout) => {
    const scale = largestThatFits(BACK_SCALE_MIN, maxScale, (value) => {
      setBack(layout, value);
      return backFits();
    });
    if (scale && (!best || scale > best.scale * 1.05)) best = { layout, scale };
  });
  setBack(best?.layout || layouts[0], best?.scale || BACK_SCALE_MIN);
  return Boolean(best);
}

function fitLabels(label, metrics) {
  labelFit.front = fitFront(label) && sealsFitWidth(metrics, label);
  labelFit.back = fitBack(label);
}

// ---------- Etiqueta más chica posible ----------
// Para cada ancho se mide el alto que necesitan el frente y el dorso con los textos en el
// mínimo legible, y se elige la de menor superficie que entre en el frente del envase.

const LABEL_LIMITS = { minWidth: 4, maxWidth: 18, minHeight: 4, maxHeight: 26 };
const AUTO_STEP_CM = 0.5;
const AUTO_LOGO_CM = 1.8;
const AUTO_MAX_RATIO = 2;
const LABEL_BORDERS_CM = 0.08;
const CM_IN_PX = 96 / 2.54;

function packFace(state) {
  const width = state.packShape === "cilindrico" ? Number(state.packPerimeter) / 2 : Number(state.packWidth);
  return { widthCm: width, heightCm: Number(state.packHeight) };
}

// Medio milímetro de tolerancia: 7 cm de diámetro dan 10,995 cm de frente, que son 11.
const fitsPackFace = (label, face) => label.widthCm <= face.widthCm + 0.05 && label.heightCm <= face.heightCm + 0.05;

function neededHeightCm(state, widthCm) {
  stage.style.setProperty("--label-w", `${widthCm}cm`);
  const metrics = applySealSizing(state, { widthCm });
  if (!sealsFitWidth(metrics, { widthCm })) return Infinity;
  const fronts = ["fila", "columna"].map((layout) => {
    setFront(layout, FRONT_SCALE_MIN, AUTO_LOGO_CM);
    if (!frontFitsWidth()) return Infinity;
    return metrics.sealsHeight + 0.18 + LABEL_BORDERS_CM + (frontContentHeight() + frontPadding()) / CM_IN_PX;
  });
  const backs = ["fila", "columna"].map((layout) => {
    setBack(layout, BACK_SCALE_MIN);
    return backFitsWidth() ? backLabel.scrollHeight / CM_IN_PX + LABEL_BORDERS_CM : Infinity;
  });
  return Math.max(Math.min(...fronts), Math.min(...backs));
}

function smallestLabel(state) {
  if (!packSurface(state)) return null;
  const face = packFace(state);
  let best = null;
  stage.classList.remove("is-breaking-words");
  // Con el alto en el mínimo, scrollHeight da el alto real que ocupa el dorso.
  stage.style.setProperty("--label-h", `${LABEL_LIMITS.minHeight}cm`);
  for (let widthCm = LABEL_LIMITS.minWidth; widthCm <= LABEL_LIMITS.maxWidth; widthCm += AUTO_STEP_CM) {
    const needed = Math.max(LABEL_LIMITS.minHeight, widthCm / AUTO_MAX_RATIO, neededHeightCm(state, widthCm) + 0.02);
    const heightCm = Math.ceil(needed / AUTO_STEP_CM) * AUTO_STEP_CM;
    if (heightCm > LABEL_LIMITS.maxHeight || heightCm > widthCm * AUTO_MAX_RATIO) continue;
    const label = { widthCm, heightCm };
    const candidate = { ...label, inside: fitsPackFace(label, face), area: widthCm * heightCm };
    const better = !best
      || (candidate.inside && !best.inside)
      || (candidate.inside === best.inside && candidate.area < best.area);
    if (better) best = candidate;
  }
  return best;
}

function syncLabelSize(state) {
  const auto = state.labelMode !== "manual";
  labelWidthField.disabled = auto;
  labelHeightField.disabled = auto;
  if (!auto) return;
  const label = smallestLabel(state);
  labelWidthField.value = label ? label.widthCm : "";
  labelHeightField.value = label ? label.heightCm : "";
  state.labelWidth = labelWidthField.value;
  state.labelHeight = labelHeightField.value;
}

function renderLabelResult(state) {
  const surface = packSurface(state);
  const size = { widthCm: Number(state.labelWidth), heightCm: Number(state.labelHeight) };
  const face = packFace(state);
  let text = "";
  if (surface && size.widthCm && size.heightCm && !fitsPackFace(size, face)) {
    text = `La etiqueta no entra en el frente del envase (${displayNumber(roundCm2(face.widthCm))} × ${displayNumber(roundCm2(face.heightCm))} cm).`;
    if (state.labelMode !== "manual") text += " Es la más chica en la que se lee todo: revisar las medidas del envase o acortar los textos.";
  }
  labelResult.textContent = text;
  labelResult.hidden = !text;
  labelResult.dataset.tone = "warn";
}

function checkLabelOverflow() {
  const frontOverflow = !labelFit.front;
  const backOverflow = !labelFit.back;
  frontLabel.classList.toggle("is-overflowing", frontOverflow);
  backLabel.classList.toggle("is-overflowing", backOverflow);
  if (!printMessage.textContent) {
    if (frontOverflow) {
      setMessage("El frente no entra: con esos octógonos falta lugar para el logo y los textos. Usar una etiqueta más grande o acortar los textos.");
    } else if (backOverflow) {
      setMessage("El dorso no entra en esa medida. Usar una etiqueta más grande o acortar los textos.");
    }
  }
  return { front: frontOverflow, back: backOverflow };
}

function renderSeals(state, metrics) {
  const images = (list, className) => list
    .filter(([key]) => state[key])
    .map(([, label, file]) => `<img class="${className}" src="assets/${file}" alt="${label}">`);
  const inRows = (seals, rows, className) => rows
    .map((sealsInRow) => `<div class="${className}">${seals.splice(0, sealsInRow).join("")}</div>`)
    .join("");
  octagonStrip.innerHTML = inRows(images(sealLabels, "octagon-img"), metrics.rows, "octagon-row")
    + inRows(images(legendLabels, "legend-img"), metrics.legendRows, "legend-row");
}

function sealSizesText(metrics) {
  const parts = [];
  if (metrics.count) parts.push(`Octógonos ${displayNumber(metrics.size)} × ${displayNumber(metrics.size)} cm`);
  if (metrics.legends) parts.push(`${metrics.count ? "leyenda" : "Leyenda"} ${displayNumber(metrics.legendWidth)} × ${displayNumber(metrics.legendHeight)} cm`);
  return parts.join(" · ");
}

function renderOctagonCaption(metrics) {
  if (!metrics.selected) {
    octagonCaption.hidden = true;
    octagonCaption.textContent = "";
    return;
  }
  octagonCaption.textContent = metrics.surface
    ? `${sealSizesText(metrics)} · envase ${displayNumber(metrics.surface)} cm²`
    : "Octógonos: falta medir el envase";
  octagonCaption.hidden = false;
}

const countActive = (list, state) => list.filter(([key]) => state[key]).length;

const roundUp = (value, decimals) => Math.ceil(Number((value * 10 ** decimals).toFixed(6))) / 10 ** decimals;

function sealSizes(area) {
  const row = sealSizeTable.find(({ min, max, exclusiveMin }) => {
    const minMatches = exclusiveMin ? area > min : area >= min;
    // La última fila de la tabla incluye los 300 cm² (>= 250 a <= 300).
    return minMatches && (area < max || (max === 300 && area === 300));
  });
  if (row) return { size: row.size, legendWidth: row.legend };
  if (area > 300) {
    const sealArea = area * 0.05;
    return { size: roundUp(Math.sqrt(sealArea * 1.5), 1), legendWidth: roundUp(Math.sqrt(sealArea / 4) * 4, 1) };
  }
  return { size: 1.1, legendWidth: 2.2 };
}

const roundCm2 = (value) => Math.round(value * 100) / 100;

// Superficie de la cara principal según el Anexo II (págs. 15 y 16).
function packSurface(state) {
  const height = Number(state.packHeight);
  const base = state.packShape === "cilindrico" ? Number(state.packPerimeter) / 2 : Number(state.packWidth);
  if (!state.packShape || !(height > 0) || !(base > 0)) return 0;
  return roundCm2(base * height);
}

function labelMeasures(state) {
  const measure = (value) => (Number(value) > 0 ? Number(value) : PREVIEW_LABEL_CM);
  return {
    widthCm: Math.min(18, Math.max(4, measure(state.labelWidth))),
    heightCm: Math.min(26, Math.max(4, measure(state.labelHeight)))
  };
}

// El tamaño sale siempre de la superficie del envase, nunca de la etiqueta. Sin las medidas
// del envase no hay tamaño que mostrar: los octógonos aparecen cuando se cargan.
// Con dos o más sellos (octógonos o leyendas) y desde 20 cm² se entra a la tabla con el ADS
// (65 % de la cara principal), según el manual de ANMAT. Por encima de 300 cm² el manual fija un
// único tamaño (3,9 cm y 6,4 × 1,6 cm), que es el que da el ADS de 300 cm².
function sealMetrics(state) {
  const octagons = countActive(sealLabels, state);
  const legends = countActive(legendLabels, state);
  const selected = octagons + legends;
  const surface = packSurface(state);
  if (!surface) return { selected, surface, count: 0, legends: 0, size: 0, legendWidth: 0, legendHeight: 0 };
  const usesAds = selected >= 2 && surface >= 20;
  const { size, legendWidth } = sealSizes(usesAds ? roundCm2(Math.min(surface, 300) * 0.65) : surface);
  return { selected, surface, count: octagons, legends, size, legendWidth, legendHeight: roundUp(legendWidth / 4, 2) };
}

// Disposiciones permitidas por el Anexo II (IF-2022-24456831-APN-DNAIENT#MS, págs. 19 y 20):
// siempre en una fila; sólo si no entra, las opciones en bloque y, por último, en columna.
const sealBlocks = {
  3: [[2, 1]],
  4: [[2, 2]],
  5: [[3, 2], [2, 2, 1]]
};

function sealLayout(count, size, label) {
  if (!count) return [];
  const labelBorderCm = 0.04;
  const availableWidth = label.widthCm - labelBorderCm * 2;
  const fits = (rows) => Math.max(...rows) * size <= availableWidth;
  const column = Array(count).fill(1);
  return [[count], ...(sealBlocks[count] || [])].find(fits) || column;
}

// Las leyendas van debajo de los octógonos, una sobre otra. Con cuatro o cinco octógonos en fila
// van una al lado de la otra (Anexo II, págs. 21 a 23).
function legendLayout(metrics, label) {
  if (metrics.legends < 2) return metrics.legends ? [1] : [];
  const sideBySide = metrics.rows.length === 1 && metrics.count >= 4
    && metrics.legendWidth * 2 <= label.widthCm - LABEL_BORDERS_CM;
  return sideBySide ? [2] : [1, 1];
}

// Ancho del borde blanco del octógono (a): separación entre octógonos y leyendas.
const WHITE_BORDER_RATIO = 0.041;

function sealsFitWidth(metrics, label) {
  const octagonsWidth = Math.max(0, ...metrics.rows) * metrics.size;
  const legendsWidth = Math.max(0, ...metrics.legendRows) * metrics.legendWidth;
  return Math.max(octagonsWidth, legendsWidth) <= label.widthCm - LABEL_BORDERS_CM;
}

function applySealSizing(state, label) {
  const metrics = sealMetrics(state);
  metrics.rows = sealLayout(metrics.count, metrics.size, label);
  metrics.legendRows = legendLayout(metrics, label);
  const gap = metrics.count && metrics.legends ? metrics.size * WHITE_BORDER_RATIO : 0;
  metrics.sealsHeight = metrics.size * metrics.rows.length + gap + metrics.legendHeight * metrics.legendRows.length;
  // Anexo II, pág. 14: cilíndricos y cónicos arriba al centro; el resto, arriba a la derecha.
  stage.dataset.seals = state.packShape === "cilindrico" ? "centro" : "derecha";
  stage.style.setProperty("--octagon-size", `${metrics.size}cm`);
  stage.style.setProperty("--legend-width", `${metrics.legendWidth}cm`);
  stage.style.setProperty("--legend-height", `${metrics.legendHeight}cm`);
  stage.style.setProperty("--seals-gap", `${gap}cm`);
  stage.style.setProperty("--front-top-space", `${metrics.sealsHeight + 0.18}cm`);
  return metrics;
}

// Diámetro y contorno son la misma medida: al cargar una se completa la otra.
function syncRoundMeasures(source) {
  const target = source === packDiameterField ? packPerimeterField : packDiameterField;
  const value = Number(source.value);
  const converted = source === packDiameterField ? value * Math.PI : value / Math.PI;
  target.value = value > 0 ? roundCm2(converted) : "";
}

function syncPackFields(state) {
  packMeasures.hidden = !state.packShape;
  packMeasures.querySelectorAll("[data-pack]").forEach((label) => {
    const active = label.dataset.pack === state.packShape;
    label.classList.toggle("is-hidden", !active);
    label.querySelector("input").disabled = !active;
  });
  // Datos guardados que sólo traen el contorno.
  if (packPerimeterField.value && !packDiameterField.value) syncRoundMeasures(packPerimeterField);
  packHeightField.disabled = !state.packShape;
}

function renderPackResult(state, metrics) {
  packResult.hidden = !metrics.surface;
  if (!metrics.surface) return;
  const place = state.packShape === "cilindrico" ? "arriba al centro" : "arriba a la derecha";
  packResult.textContent = metrics.selected
    ? `Cara principal: ${displayNumber(metrics.surface)} cm². ${sealSizesText(metrics)}, ${place}.`
    : `Cara principal: ${displayNumber(metrics.surface)} cm².`;
}

// La vista previa se ve al 120 % o, si la etiqueta es grande, al tamaño que entre.
function applyPreviewScale(label) {
  const labelPx = (label.widthCm * 96) / 2.54;
  stage.style.setProperty("--preview-scale", Math.min(1.2, stage.clientWidth / labelPx).toFixed(3));
}

function render() {
  const state = readState();
  document.querySelectorAll("[data-bind]").forEach((node) => {
    node.textContent = state[node.dataset.bind] || "";
  });
  document.querySelectorAll("[data-optional]").forEach((node) => {
    node.classList.toggle("is-empty", !state[node.dataset.optional]);
  });
  renderNutrition(state);
  syncPackFields(state);
  syncLabelSize(state);
  const label = labelMeasures(state);
  stage.style.setProperty("--label-w", `${label.widthCm}cm`);
  stage.style.setProperty("--label-h", `${label.heightCm}cm`);
  applyPreviewScale(label);
  const metrics = applySealSizing(state, label);
  labelSizeHint.textContent = state.labelWidth && state.labelHeight
    ? `Etiqueta de ${displayNumber(state.labelWidth)} × ${displayNumber(state.labelHeight)} cm`
    : "Cargar las medidas del envase para comenzar";
  renderPackResult(state, metrics);
  renderLabelResult(state);
  renderSeals(state, metrics);
  renderOctagonCaption(metrics);
  fitLabels(label, metrics);
  checkLabelOverflow();
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function activatePanel(panelId) {
  const tab = document.querySelector(`.tab[data-panel="${panelId}"]`);
  if (!tab) return;
  document.querySelectorAll(".tab, .panel").forEach((el) => el.classList.remove("is-active"));
  document.querySelectorAll(".tab").forEach((el) => el.setAttribute("aria-selected", "false"));
  tab.classList.add("is-active");
  tab.setAttribute("aria-selected", "true");
  document.querySelector(`#${panelId}`).classList.add("is-active");
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => activatePanel(tab.dataset.panel));
});

// Van antes que los oyentes del formulario, para que calculen con las dos medidas al día.
[packDiameterField, packPerimeterField].forEach((field) => {
  field.addEventListener("input", () => syncRoundMeasures(field));
});

forms.forEach((form) => {
  const handleFormUpdate = () => {
    setMessage("");
    validatePackFields();
    syncAllergensField();
    syncDailyValueControls();
    render();
  };
  form.addEventListener("input", handleFormUpdate);
  form.addEventListener("change", handleFormUpdate);
});

vdDashFields.forEach((field) => {
  field.addEventListener("change", syncDailyValueControls);
});

function formatDateInput(value) {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

function dateYearLimits(field) {
  return {
    min: Number(field?.dataset.minYear || 2020),
    max: Number(field?.dataset.maxYear || 2099)
  };
}

function isValidDate(value, field) {
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(value)) return false;
  const [day, month, year] = value.split("/").map(Number);
  const { min, max } = dateYearLimits(field);
  if (day < 1 || day > 31 || month < 1 || month > 12 || year < min || year > max) return false;
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

function parseDate(value, field) {
  if (!isValidDate(value, field)) return null;
  const [day, month, year] = value.split("/").map(Number);
  return new Date(year, month - 1, day);
}

function validateDateField(field) {
  field.value = formatDateInput(field.value);
  const [day = "", month = "", year = ""] = field.value.split("/");
  const { min, max } = dateYearLimits(field);
  if (!field.value) {
    field.setCustomValidity("");
  } else if (day.length === 2 && (Number(day) < 1 || Number(day) > 31)) {
    field.setCustomValidity("El día debe estar entre 01 y 31.");
  } else if (month.length === 2 && (Number(month) < 1 || Number(month) > 12)) {
    field.setCustomValidity("El mes debe estar entre 01 y 12.");
  } else if (year.length === 4 && (Number(year) < min || Number(year) > max)) {
    field.setCustomValidity(`El año debe estar entre ${min} y ${max}.`);
  } else if (!isValidDate(field.value, field)) {
    field.setCustomValidity("Usar una fecha válida en formato dd/mm/aaaa.");
  } else {
    field.setCustomValidity("");
  }
}

function validateDateRange() {
  const elaboracion = document.querySelector("input[name='fechaElaboracion']");
  const vencimiento = document.querySelector("input[name='fechaVencimiento']");
  const elaboracionDate = parseDate(elaboracion.value, elaboracion);
  const vencimientoDate = parseDate(vencimiento.value, vencimiento);
  if (elaboracionDate && vencimientoDate && vencimientoDate < elaboracionDate) {
    vencimiento.setCustomValidity("La fecha de vencimiento no puede ser anterior a la fecha de elaboración.");
  }
}

function formatGipInput(value) {
  const digits = value.replace(/\D/g, "").slice(0, 10);
  if (digits.length <= 4) return digits;
  if (digits.length <= 8) return `${digits.slice(0, 4)}/${digits.slice(4)}`;
  return `${digits.slice(0, 4)}/${digits.slice(4, 8)}-${digits.slice(8)}`;
}

function validateGipField() {
  gipField.value = formatGipInput(gipField.value);
  if (!gipField.value) {
    gipField.setCustomValidity("Completar el GIP en formato 1267/2025-01.");
  } else if (!/^\d{4}\/\d{4}-(0[1-9]|[1-9][0-9])$/.test(gipField.value)) {
    gipField.setCustomValidity("Usar el formato 1267/2025-01, con registro final de 01 a 99.");
  } else {
    gipField.setCustomValidity("");
  }
}

function validatePackFields() {
  const state = readState();
  syncPackFields(state);
  const surface = packSurface(state);
  packHeightField.setCustomValidity(surface > 0 && surface <= 10
    ? "La cara principal da 10 cm² o menos: esos envases llevan microsello, que este generador no arma."
    : "");
}

function syncAllergensField() {
  allergensField.value = allergensField.value.toUpperCase();
  if (!allergensField.value.trim()) {
    allergensField.setCustomValidity("Completar los alérgenos.");
  } else {
    allergensField.setCustomValidity("");
  }
}

function fieldLabel(field) {
  const label = field.closest("label");
  if (!label) return "un campo obligatorio";
  return [...label.childNodes]
    .filter((node) => node.nodeType === Node.TEXT_NODE)
    .map((node) => node.textContent.trim())
    .join(" ")
    .trim() || "un campo obligatorio";
}

function firstInvalidManufacturerField() {
  dateFields.forEach(validateDateField);
  validateDateRange();
  validatePackFields();
  syncAllergensField();
  validateGipField();
  return document.querySelector(".editor form :is(input, select, textarea):invalid");
}

function showManufacturerValidation() {
  const invalidField = firstInvalidManufacturerField();
  if (invalidField) {
    activatePanel(invalidField.closest("form").id);
    setMessage(`Revisar «${fieldLabel(invalidField)}»: ${invalidField.validationMessage}`);
    invalidField.scrollIntoView({ block: "center", behavior: "smooth" });
    invalidField.focus({ preventScroll: true });
    invalidField.reportValidity();
    return false;
  }
  if (logo.src === LOGO_PLACEHOLDER) {
    activatePanel("frontal");
    setMessage("Falta subir el logo del elaborador (Frente › Logo y redes).");
    logoInput.closest("label").scrollIntoView({ block: "center", behavior: "smooth" });
    return false;
  }
  setMessage("");
  const overflow = checkLabelOverflow();
  if (overflow.front || overflow.back) {
    activatePanel(overflow.front ? "frontal" : "dorso");
    return false;
  }
  setMessage("Datos completos. Listo para imprimir.", "ok");
  return true;
}

const dailyReference = {
  energia: 2000,
  carbohidratos: 300,
  proteinas: 75,
  grasasTotales: 55,
  grasasSaturadas: 22,
  fibra: 25,
  sodio: 2400
};

function setField(name, value) {
  const field = document.querySelector(`[name='${name}']`);
  if (field) field.value = value;
}

function calculateDailyValues() {
  const state = readState();
  const kcal = Number(state.energiaKcal);
  if (state.energiaKcal !== "" && Number.isFinite(kcal)) {
    setField("energiaKj", Math.round(kcal * 4.2));
  }
  Object.entries(dailyReference).forEach(([key, reference]) => {
    if (state[`${key}VdDash`]) return;
    const amount = Number(key === "energia" ? state.energiaKcal : state[`${key}Valor`]);
    if (!Number.isFinite(amount)) return;
    setField(`${key}VdValor`, Math.round((amount / reference) * 100));
  });
  syncDailyValueControls();
  render();
  setMessage("kJ y %VD recalculados. Revisar antes de imprimir.", "ok");
}

// ---------- Importar formulario PDF (uno o varios productos) ----------

const importPdfBtn = document.querySelector("#importPdfBtn");
const importPdfInput = document.querySelector("#importPdfInput");
const importStatus = document.querySelector("#importStatus");
const productList = document.querySelector("#productList");
const productListTitle = document.querySelector("#productListTitle");
const productChips = document.querySelector("#productChips");
const gipStartField = document.querySelector("#gipStart");
const LOGO_PLACEHOLDER = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect x="4" y="4" width="192" height="192" rx="12" fill="#f4f6f8" stroke="#9aa5b1" stroke-width="4" stroke-dasharray="14 10"/><text x="100" y="96" text-anchor="middle" font-family="Arial" font-size="26" font-weight="700" fill="#6b7680">FALTA</text><text x="100" y="128" text-anchor="middle" font-family="Arial" font-size="26" font-weight="700" fill="#6b7680">LOGO</text></svg>'
);
// Datos que se repiten entre los productos importados: redes y medidas.
const SHARED_FIELDS = ["instagram", "facebook", ...MEASURE_FIELDS];
let products = [];
let currentProduct = -1;

function setImportStatus(text, tone = "ok") {
  importStatus.textContent = text;
  importStatus.dataset.tone = tone;
}

function blankFields() {
  const blank = {};
  Object.entries(defaults).forEach(([key, value]) => {
    blank[key] = typeof value === "boolean" ? false : "";
  });
  MEASURE_FIELDS.forEach((key) => {
    blank[key] = measureField(key).value;
  });
  blank.pesoUnidad = "g";
  return blank;
}

function revalidateAll() {
  syncDailyValueControls();
  dateFields.forEach(validateDateField);
  validateDateRange();
  validatePackFields();
  syncAllergensField();
  validateGipField();
}

const pad2 = (number) => String(number).padStart(2, "0");

function gipBaseOf(product) {
  const fromField = String(product.fields.gip || "").split("-")[0];
  return /^\d{4}\/\d{4}$/.test(fromField) ? fromField : product.fields.gipBase || "";
}

function renumberGip() {
  const start = Math.min(99, Math.max(1, Number(gipStartField.value) || 1));
  // Cada elaborador (base del GIP) se numera por separado, en el orden de la lista.
  const counters = {};
  products.forEach((product) => {
    const base = gipBaseOf(product);
    if (!base) return;
    counters[base] = (counters[base] ?? -1) + 1;
    product.fields.gip = `${base}-${pad2(Math.min(99, start + counters[base]))}`;
  });
  if (currentProduct >= 0) {
    gipField.value = products[currentProduct].fields.gip || "";
    validateGipField();
    render();
  }
  renderProductChips();
}

// Actualiza las fichas en el lugar (sin reemplazarlas) para no perder clics en curso.
function renderProductChips() {
  productList.hidden = products.length === 0;
  productListTitle.textContent = products.length === 1 ? "1 producto cargado" : `${products.length} productos cargados`;
  while (productChips.children.length > products.length) productChips.lastElementChild.remove();
  while (productChips.children.length < products.length) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "product-chip";
    chip.setAttribute("role", "tab");
    chip.innerHTML = '<span class="chip-num"></span><span class="chip-name"></span><span class="chip-warn" title="Hay datos para revisar">● revisar</span>';
    productChips.appendChild(chip);
  }
  products.forEach((product, index) => {
    const chip = productChips.children[index];
    const suffix = String(product.fields.gip || "").split("-")[1] || pad2(index + 1);
    const name = product.fields.producto || `Producto ${index + 1}`;
    chip.dataset.index = index;
    chip.classList.toggle("is-active", index === currentProduct);
    chip.setAttribute("aria-selected", String(index === currentProduct));
    chip.title = name;
    chip.querySelector(".chip-num").textContent = suffix;
    chip.querySelector(".chip-name").textContent = name;
    chip.querySelector(".chip-warn").hidden = product.warnings.length === 0;
  });
}

function saveCurrentProduct() {
  if (currentProduct < 0 || !products[currentProduct]) return;
  products[currentProduct].fields = { ...products[currentProduct].fields, ...readState() };
}

const listJoin = (items) => (items.length > 1 ? `${items.slice(0, -1).join(", ")} y ${items[items.length - 1]}` : items[0] || "");

function productStatus(product) {
  const pending = ["subir el logo", "tildar los octógonos"];
  if (MEASURE_FIELDS.some((key) => !measureField(key).disabled && !measureField(key).value)) pending.unshift("cargar las medidas");
  if (product.warnings.length) {
    return { text: `No se encontró en el PDF: ${product.warnings.join(", ")}. Completalo a mano. Además falta ${listJoin(pending)}.`, tone: "warn" };
  }
  return { text: `Datos cargados del PDF. Falta ${listJoin(pending)}.`, tone: "ok" };
}

function loadProduct(index) {
  if (!products[index]) return;
  saveCurrentProduct();
  const brand = currentProduct >= 0 ? Object.fromEntries(SHARED_FIELDS.map((key) => [key, readState()[key]])) : {};
  currentProduct = index;
  const product = products[index];
  SHARED_FIELDS.forEach((key) => {
    if (!product.fields[key] && brand[key]) product.fields[key] = brand[key];
  });
  writeState({ ...blankFields(), ...product.fields });
  revalidateAll();
  setMessage("");
  render();
  renderProductChips();
  const status = productStatus(product);
  setImportStatus(status.text, status.tone);
}

async function importFormPdfs(fileList) {
  // Se ordenan por nombre de archivo: así el orden de los productos (y del GIP) es predecible.
  const files = [...fileList]
    .filter((file) => /\.pdf$/i.test(file.name) || file.type === "application/pdf")
    .sort((a, b) => a.name.localeCompare(b.name, "es", { numeric: true, sensitivity: "base" }));
  if (!files.length) return;
  importPdfBtn.setAttribute("aria-busy", "true");
  importPdfBtn.disabled = true;
  setImportStatus("Leyendo el PDF…", "ok");
  try {
    const parsed = await window.ImportadorPdf.importPdfFiles(files);
    if (!parsed.length) {
      setImportStatus("No se encontró el formulario del rótulo en el PDF. Tiene que ser el formulario del Instituto generado con texto (no escaneado ni foto).", "error");
      return;
    }
    const brand = Object.fromEntries(SHARED_FIELDS.map((key) => [key, readState()[key]]));
    const keepBrand = products.length > 0;
    products = parsed.map((item) => ({
      fields: { ...blankFields(), ...(keepBrand ? brand : {}), ...item.fields },
      warnings: item.warnings
    }));
    const firstSuffix = Number(products[0].fields.gipSufijo);
    gipStartField.value = firstSuffix >= 1 && firstSuffix <= 99 ? firstSuffix : 1;
    currentProduct = -1;
    renumberGip();
    if (logo.src.endsWith("assets/foto-de-producto.webp")) {
      logo.src = LOGO_PLACEHOLDER;
      logoFileName.textContent = "Falta subir el logo";
    }
    activatePanel("frontal");
    loadProduct(0);
    const bases = [...new Set(products.map(gipBaseOf).filter(Boolean))];
    if (bases.length > 1) {
      setImportStatus(`Se cargaron productos de ${bases.length} elaboradores distintos (GIP ${listJoin(bases)}). Cada uno se numera por separado, pero el logo es uno solo para todos: conviene cargar un elaborador por vez.`, "warn");
    }
  } catch (error) {
    console.error(error);
    setImportStatus("No se pudo leer el PDF. Probá de nuevo o cargá los datos a mano.", "error");
  } finally {
    importPdfBtn.removeAttribute("aria-busy");
    importPdfBtn.disabled = false;
    importPdfInput.value = "";
  }
}

function clearProducts() {
  products = [];
  currentProduct = -1;
  renderProductChips();
  setImportStatus("", "ok");
}

function filenamePart(value, fallback, maxLength) {
  const clean = String(value || fallback)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return (clean || fallback).slice(0, maxLength).replace(/-$/g, "");
}

function suggestedPdfTitle() {
  const state = readState();
  const maker = filenamePart(state.elaboradoPor, "elaborador", 28);
  const product = filenamePart(state.producto, "producto", 42);
  return `${maker}-${product}`;
}

function openPrintDialog(message) {
  if (!showManufacturerValidation()) return;
  const originalTitle = document.title;
  document.title = suggestedPdfTitle();
  setMessage(message, "ok");
  window.print();
  document.title = originalTitle;
}

function drawCropCanvas() {
  if (!cropState.image) return;
  const size = cropCanvas.width;
  const drawWidth = cropState.image.naturalWidth * cropState.scale;
  const drawHeight = cropState.image.naturalHeight * cropState.scale;
  if (drawWidth <= size) {
    cropState.x = (size - drawWidth) / 2;
  } else {
    cropState.x = Math.min(0, Math.max(size - drawWidth, cropState.x));
  }
  if (drawHeight <= size) {
    cropState.y = (size - drawHeight) / 2;
  } else {
    cropState.y = Math.min(0, Math.max(size - drawHeight, cropState.y));
  }
  cropContext.clearRect(0, 0, size, size);
  cropContext.drawImage(cropState.image, cropState.x, cropState.y, drawWidth, drawHeight);
}

function openCropper(image) {
  const size = cropCanvas.width;
  const shortestSide = Math.min(image.naturalWidth, image.naturalHeight);
  if (shortestSide < 500) {
    logoError.textContent = "La imagen es menor a 500 px en uno de sus lados. Se puede usar igual, pero podria verse con menos calidad al imprimir.";
  } else {
    logoError.textContent = "";
  }
  cropState.image = image;
  cropState.minScale = Math.min(size / image.naturalWidth, size / image.naturalHeight);
  cropState.scale = cropState.minScale;
  cropState.x = (size - image.naturalWidth * cropState.scale) / 2;
  cropState.y = (size - image.naturalHeight * cropState.scale) / 2;
  cropZoom.min = cropState.minScale.toFixed(3);
  cropZoom.max = (cropState.minScale * 3).toFixed(3);
  cropZoom.value = cropState.scale;
  cropModal.classList.add("is-open");
  cropModal.setAttribute("aria-hidden", "false");
  drawCropCanvas();
}

function closeCropper() {
  cropModal.classList.remove("is-open");
  cropModal.setAttribute("aria-hidden", "true");
  cropState.image = null;
  logoInput.value = "";
}

function applyCrop() {
  logo.src = cropCanvas.toDataURL("image/png");
  logoFileName.textContent = "Logo cargado y ajustado";
  closeCropper();
}

function exportFilename(state) {
  const maker = filenamePart(state.elaboradoPor, "elaborador", 28);
  const product = filenamePart(state.producto, "producto", 42);
  return `${maker}-${product}.json`;
}

function exportLabelData() {
  const state = readState();
  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    fields: state,
    logoSrc: logo.src.startsWith("data:image/") ? logo.src : ""
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = exportFilename(state);
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
  setMessage("Datos guardados en un archivo .json.", "ok");
}

function migrateLegacyFields(fields) {
  // Los datos guardados antes de la 3.2 traen su propia medida de etiqueta: se respeta.
  const legacy = legacyTemplates[fields?.labelTemplate];
  if (legacy && !fields.labelWidth) return { ...fields, ...legacy, labelMode: "manual" };
  return fields?.labelWidth && !fields.labelMode ? { ...fields, labelMode: "manual" } : fields;
}

function applyImportedData(payload) {
  const importedFields = migrateLegacyFields(payload?.fields || payload);
  if (!importedFields || typeof importedFields !== "object") {
    throw new Error("Archivo inválido.");
  }
  clearProducts();
  writeState({ ...defaults, ...importedFields });
  if (payload.logoSrc && typeof payload.logoSrc === "string" && payload.logoSrc.startsWith("data:image/")) {
    logo.src = payload.logoSrc;
    logoFileName.textContent = "Logo importado";
  } else {
    logo.src = "assets/foto-de-producto.webp";
    logoFileName.textContent = "Sin imagen seleccionada";
  }
  logoInput.value = "";
  logoError.textContent = "";
  dateFields.forEach(validateDateField);
  validateDateRange();
  validatePackFields();
  syncAllergensField();
  validateGipField();
  render();
  const needsPack = !packSurface(readState());
  setMessage(needsPack ? "Datos cargados. Falta completar las medidas del envase." : "Datos cargados.", needsPack ? "error" : "ok");
}

function importLabelData(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    try {
      applyImportedData(JSON.parse(reader.result));
    } catch (error) {
      setMessage("No se pudo abrir el archivo. Tiene que ser un .json guardado con este generador.");
    } finally {
      importDataInput.value = "";
    }
  });
  reader.readAsText(file);
}

dateFields.forEach((field) => {
  field.addEventListener("input", () => {
    dateFields.forEach(validateDateField);
    validateDateRange();
    render();
  });
  field.addEventListener("blur", () => {
    dateFields.forEach(validateDateField);
    validateDateRange();
  });
});

gipField.addEventListener("input", () => {
  validateGipField();
  render();
});
gipField.addEventListener("blur", validateGipField);

logoInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    logoError.textContent = "El archivo debe ser una imagen PNG, JPG o JPEG.";
    logoInput.value = "";
    return;
  }
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    const preview = new Image();
    preview.addEventListener("load", () => {
      openCropper(preview);
    });
    preview.src = reader.result;
  });
  reader.readAsDataURL(file);
});

cropZoom.addEventListener("input", () => {
  if (!cropState.image) return;
  const size = cropCanvas.width;
  const oldScale = cropState.scale;
  const newScale = Number(cropZoom.value);
  const centerX = size / 2;
  const centerY = size / 2;
  cropState.x = centerX - ((centerX - cropState.x) / oldScale) * newScale;
  cropState.y = centerY - ((centerY - cropState.y) / oldScale) * newScale;
  cropState.scale = newScale;
  drawCropCanvas();
});

cropStage.addEventListener("pointerdown", (event) => {
  if (!cropState.image) return;
  cropState.dragging = true;
  cropState.startX = event.clientX;
  cropState.startY = event.clientY;
  cropState.startImageX = cropState.x;
  cropState.startImageY = cropState.y;
  cropStage.setPointerCapture(event.pointerId);
});

cropStage.addEventListener("pointermove", (event) => {
  if (!cropState.dragging) return;
  cropState.x = cropState.startImageX + event.clientX - cropState.startX;
  cropState.y = cropState.startImageY + event.clientY - cropState.startY;
  drawCropCanvas();
});

cropStage.addEventListener("pointerup", () => {
  cropState.dragging = false;
});

cropApplyBtn.addEventListener("click", applyCrop);
cropCancelBtns.forEach((button) => button.addEventListener("click", closeCropper));
exportDataBtn.addEventListener("click", exportLabelData);
importDataBtn.addEventListener("click", () => importDataInput.click());
importDataInput.addEventListener("change", (event) => importLabelData(event.target.files[0]));

printBtn.addEventListener("click", () => openPrintDialog("Para PDF, elegir «Guardar como PDF» en el destino de impresión."));
calcVdBtn.addEventListener("click", calculateDailyValues);
importPdfBtn.addEventListener("click", () => importPdfInput.click());
importPdfInput.addEventListener("change", (event) => importFormPdfs(event.target.files));
productChips.addEventListener("click", (event) => {
  const chip = event.target.closest(".product-chip");
  if (chip) loadProduct(Number(chip.dataset.index));
});
forms.forEach((form) => {
  form.addEventListener("input", () => {
    if (currentProduct < 0) return;
    saveCurrentProduct();
    renderProductChips();
  });
});
gipStartField.addEventListener("change", () => {
  saveCurrentProduct();
  renumberGip();
});

document.querySelector("#resetBtn").addEventListener("click", () => {
  if (!window.confirm("¿Restaurar el ejemplo? Se reemplazan todos los datos cargados. Si los necesitás, primero usá «Guardar datos».")) return;
  clearProducts();
  writeState(defaults);
  logo.src = "assets/foto-de-producto.webp";
  logoInput.value = "";
  logoFileName.textContent = "Sin imagen seleccionada";
  logoError.textContent = "";
  dateFields.forEach(validateDateField);
  validateDateRange();
  validatePackFields();
  syncAllergensField();
  validateGipField();
  activatePanel("frontal");
  setMessage("");
  render();
});

document.querySelector("#appVersion").textContent = `Versión ${APP_VERSION} · actualizada el ${APP_UPDATED} · Diseño y desarrollo: ${APP_AUTHOR}`;

writeState(defaults);
syncDailyValueControls();
dateFields.forEach(validateDateField);
validateDateRange();
validatePackFields();
syncAllergensField();
validateGipField();
render();

window.addEventListener("resize", () => applyPreviewScale(labelMeasures(readState())));

// Las medidas de texto dependen de la tipografía: volver a ajustar cuando termina de cargar Helvetica.
if (document.fonts && document.fonts.ready) document.fonts.ready.then(render);
