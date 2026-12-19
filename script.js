// Elementos del DOM
const pesoKgInput = document.getElementById("pesoKg");
const precioLibraInput = document.getElementById("precioLibra");
const pesoLbSpan = document.getElementById("pesoLb");
const valorTotalSpan = document.getElementById("valorTotal");

// Factor de conversión: 1 kg = 2.20462 libras
const KG_A_LB = 2.20462;

// Función para formatear moneda colombiana (COP)
function formatearCOP(valor) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(valor);
}

// Función principal de cálculo
function calcular() {
  // Obtener valores, si están vacíos usar 0
  const pesoKg = parseFloat(pesoKgInput.value) || 0;
  const precioLibra = parseFloat(precioLibraInput.value) || 0;

  // Calcular peso en libras
  const pesoLb = pesoKg * KG_A_LB;

  // Mostrar peso en libras (con 2 decimales)
  pesoLbSpan.textContent = pesoLb.toFixed(2) + " lb";

  // Calcular valor total
  const total = pesoLb * precioLibra;

  // Mostrar total formateado. Si es 0 o menos, mostrar $ 0
  if (total > 0) {
    valorTotalSpan.textContent = formatearCOP(total);
  } else {
    valorTotalSpan.textContent = "$ 0";
  }
}

// Escuchar eventos de entrada en ambos inputs
pesoKgInput.addEventListener("input", calcular);
precioLibraInput.addEventListener("input", calcular);

// Calcular al cargar la página con los valores por defecto
calcular();
