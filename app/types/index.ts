// Tipos para los signos vitales del paciente
export interface SignosVitales {
  frecuenciaCardiaca: number; // bpm
  presionArterial: {
    sistolica: number; // mmHg
    diastolica: number; // mmHg
  };
  temperatura: number; // °C
  saturacionOxigeno: number; // %
  nivelDolor: number; // 1-10
}

// Tipos para antecedentes del paciente
export interface AntecedentePaciente {
  id: string;
  nombre: string;
  apellido: string;
  edad: number;
  sexo: 'M' | 'F';
  alergias: string[];
  medicamentos: string[];
  condicionesCronicas: string[];
  visitasPrevias: number;
  ultimaVisita: string | null;
  factoresRiesgo: string[];
}

// Tipos para recursos del hospital
export interface RecursosHospital {
  camasUCI: {
    disponibles: number;
    total: number;
  };
  medicosDisponibles: number;
  salasTrauma: {
    disponibles: number;
    total: number;
  };
  ambulancias: {
    disponibles: number;
    total: number;
  };
  tiempoEstimadoAtencion: number; // minutos
}

// Clasificación de severidad (Manchester Triage System)
export type NivelSeveridad = 1 | 2 | 3 | 4 | 5;

export interface ResultadoTriaje {
  nivel: NivelSeveridad;
  etiqueta: string;
  color: string;
  descripcion: string;
  tiempoMaximoEspera: number; // minutos
  justificacion: string;
  puntuacionSintomas: number;
  ajustePorHistorial: number;
  disponibilidadRecursos: string;
}

// Reportes de agentes
export interface ReporteAgenteSintomas {
  puntuacionBase: number;
  factoresPreocupantes: string[];
  recomendaciones: string[];
}

export interface ReporteAgenteHistorial {
  ajusteSeveridad: number;
  riesgosIdentificados: string[];
  consideracionesEspeciales: string[];
}

export interface ReporteAgenteRecursos {
  recursosDisponibles: boolean;
  tiempoEstimado: number;
  alertas: string[];
}

export interface ReporteAgenteCoordinador {
  clasificacionFinal: ResultadoTriaje;
  confianza: number; // 0-1
  procesamiento: {
    tiempoMs: number;
    agentesConsultados: string[];
  };
}
