import { SignosVitales, ResultadoTriaje, NivelSeveridad, AntecedentePaciente, RecursosHospital } from '@/app/types';

// Clasificación del Manchester Triage System
const CLASIFICACIONES: Record<NivelSeveridad, { etiqueta: string; color: string; descripcion: string; tiempoMaximoEspera: number }> = {
  1: {
    etiqueta: 'EMERGENCIA',
    color: 'bg-red-700',
    descripcion: 'Requiere atención inmediata',
    tiempoMaximoEspera: 0,
  },
  2: {
    etiqueta: 'MUY URGENTE',
    color: 'bg-red-500',
    descripcion: 'Riesgo de deterioro grave',
    tiempoMaximoEspera: 10,
  },
  3: {
    etiqueta: 'URGENTE',
    color: 'bg-yellow-500',
    descripcion: 'Necesita atención médica pronta',
    tiempoMaximoEspera: 30,
  },
  4: {
    etiqueta: 'ESTÁNDAR',
    color: 'bg-blue-500',
    descripcion: 'Puede esperar dentro de lo normal',
    tiempoMaximoEspera: 90,
  },
  5: {
    etiqueta: 'NO URGENTE',
    color: 'bg-green-500',
    descripcion: 'Problema menor, puede ser diferido',
    tiempoMaximoEspera: 240,
  },
};

/**
 * Calcula la puntuación de severidad basada en signos vitales
 * Utiliza umbrales del Manchester Triage System
 */
export function calcularPuntuacionSintomas(signos: SignosVitales): {
  puntuacion: number;
  factores: string[];
} {
  let puntuacion = 0;
  const factores: string[] = [];

  // Frecuencia cardíaca (60-100 normal)
  if (signos.frecuenciaCardiaca > 120) {
    puntuacion += 3;
    factores.push(`Taquicardia severa: ${signos.frecuenciaCardiaca} bpm`);
  } else if (signos.frecuenciaCardiaca > 100) {
    puntuacion += 2;
    factores.push(`Taquicardia: ${signos.frecuenciaCardiaca} bpm`);
  } else if (signos.frecuenciaCardiaca < 60) {
    puntuacion += 2;
    factores.push(`Frecuencia cardíaca baja: ${signos.frecuenciaCardiaca} bpm`);
  }

  // Presión arterial
  const { sistolica, diastolica } = signos.presionArterial;
  if (sistolica > 180 || diastolica > 110) {
    puntuacion += 3;
    factores.push(`Hipertensión severa: ${sistolica}/${diastolica} mmHg`);
  } else if (sistolica > 140 || diastolica > 90) {
    puntuacion += 1;
    factores.push(`Presión arterial elevada: ${sistolica}/${diastolica} mmHg`);
  } else if (sistolica < 90) {
    puntuacion += 3;
    factores.push(`Hipotensión: ${sistolica}/${diastolica} mmHg`);
  }

  // Temperatura (36.5-37.5 normal)
  if (signos.temperatura > 39) {
    puntuacion += 2;
    factores.push(`Fiebre alta: ${signos.temperatura}°C`);
  } else if (signos.temperatura > 38) {
    puntuacion += 1;
    factores.push(`Fiebre moderada: ${signos.temperatura}°C`);
  } else if (signos.temperatura < 35) {
    puntuacion += 2;
    factores.push(`Hipotermia: ${signos.temperatura}°C`);
  }

  // Saturación de oxígeno (>95% normal)
  if (signos.saturacionOxigeno < 90) {
    puntuacion += 3;
    factores.push(`Hipoxemia severa: ${signos.saturacionOxigeno}%`);
  } else if (signos.saturacionOxigeno < 94) {
    puntuacion += 2;
    factores.push(`Hipoxemia: ${signos.saturacionOxigeno}%`);
  }

  // Nivel de dolor
  if (signos.nivelDolor >= 8) {
    puntuacion += 2;
    factores.push(`Dolor severo: ${signos.nivelDolor}/10`);
  } else if (signos.nivelDolor >= 5) {
    puntuacion += 1;
    factores.push(`Dolor moderado: ${signos.nivelDolor}/10`);
  }

  return { puntuacion, factores };
}

/**
 * Ajusta la severidad basada en factores de riesgo del historial
 */
export function calcularAjusteHistorial(paciente: AntecedentePaciente, signos: SignosVitales): {
  ajuste: number;
  riesgos: string[];
} {
  let ajuste = 0;
  const riesgos: string[] = [];

  // Edad avanzada es factor de riesgo
  if (paciente.edad > 75) {
    ajuste += 2;
    riesgos.push(`Edad avanzada: ${paciente.edad} años`);
  } else if (paciente.edad > 65) {
    ajuste += 1;
    riesgos.push(`Edad elevada: ${paciente.edad} años`);
  }

  // Condiciones crónicas
  if (paciente.condicionesCronicas.length > 0) {
    ajuste += Math.min(paciente.condicionesCronicas.length, 2);
    riesgos.push(`Condiciones crónicas: ${paciente.condicionesCronicas.join(', ')}`);
  }

  // Múltiples alergias
  if (paciente.alergias.length > 2) {
    ajuste += 1;
    riesgos.push(`Múltiples alergias documentadas`);
  }

  // Interacción entre signos vitales y condiciones
  if (
    paciente.condicionesCronicas.includes('Diabetes') &&
    signos.frecuenciaCardiaca > 100
  ) {
    ajuste += 1;
    riesgos.push('Diabético con taquicardia - mayor riesgo');
  }

  if (
    paciente.condicionesCronicas.includes('Hipertensión') &&
    (signos.presionArterial.sistolica > 160 || signos.presionArterial.diastolica > 100)
  ) {
    ajuste += 1;
    riesgos.push('Crisis hipertensiva en paciente con antecedentes');
  }

  return { ajuste, riesgos };
}

/**
 * Evalúa disponibilidad de recursos y ajusta triaje
 */
export function evaluarRecursos(recursos: RecursosHospital, nivelRequerido: number): {
  disponible: boolean;
  ajuste: number;
  alertas: string[];
} {
  let disponible = true;
  let ajuste = 0;
  const alertas: string[] = [];

  if (nivelRequerido === 1 || nivelRequerido === 2) {
    if (recursos.camasUCI.disponibles === 0) {
      disponible = false;
      alertas.push('⚠️ No hay camas de UCI disponibles');
      ajuste += 1;
    }
    if (recursos.medicosDisponibles < 2) {
      alertas.push('⚠️ Personal médico limitado');
    }
  }

  if (nivelRequerido === 1) {
    if (recursos.salasTrauma.disponibles === 0) {
      disponible = false;
      alertas.push('⚠️ Salas de trauma ocupadas');
    }
  }

  if (!disponible) {
    ajuste += 1;
  }

  return { disponible, ajuste, alertas };
}

/**
 * Calcula el nivel final de triaje (1-5)
 */
export function calcularNivelTriaje(
  puntuacionSintomas: number,
  ajusteHistorial: number,
  ajusteRecursos: number
): NivelSeveridad {
  let puntuacionTotal = puntuacionSintomas + ajusteHistorial + ajusteRecursos;

  if (puntuacionTotal >= 8) return 1;
  if (puntuacionTotal >= 6) return 2;
  if (puntuacionTotal >= 4) return 3;
  if (puntuacionTotal >= 2) return 4;
  return 5;
}

/**
 * Genera la clasificación final de triaje
 */
export function generarResultadoTriaje(
  nivel: NivelSeveridad,
  puntuacionSintomas: number,
  ajusteHistorial: number,
  recursosProcesamiento: { disponible: boolean; alertas: string[] }
): ResultadoTriaje {
  const clasificacion = CLASIFICACIONES[nivel];

  return {
    nivel,
    etiqueta: clasificacion.etiqueta,
    color: clasificacion.color,
    descripcion: clasificacion.descripcion,
    tiempoMaximoEspera: clasificacion.tiempoMaximoEspera,
    justificacion: generarJustificacion(nivel, puntuacionSintomas, ajusteHistorial, recursosProcesamiento),
    puntuacionSintomas,
    ajustePorHistorial: ajusteHistorial,
    disponibilidadRecursos: recursosProcesamiento.disponible ? '✓ Disponibles' : '⚠️ Limitados',
  };
}

function generarJustificacion(
  nivel: NivelSeveridad,
  puntuacionSintomas: number,
  ajusteHistorial: number,
  recursos: { disponible: boolean; alertas: string[] }
): string {
  const motivos: string[] = [];

  if (puntuacionSintomas > 0) {
    motivos.push(`Signos vitales comprometidos (puntuación: ${puntuacionSintomas})`);
  }

  if (ajusteHistorial > 0) {
    motivos.push(`Factores de riesgo en historial (ajuste: +${ajusteHistorial})`);
  }

  if (!recursos.disponible) {
    motivos.push('Situación de recursos limitados en hospital');
  }

  if (motivos.length === 0) {
    motivos.push('Evaluación clínica dentro de rangos normales');
  }

  return motivos.join(' | ');
}
