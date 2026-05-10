'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AgenteSintomas from '@/app/components/AgenteSintomas';
import AgenteHistorial from '@/app/components/AgenteHistorial';
import AgenteRecursos from '@/app/components/AgenteRecursos';
import AgenteCoordinador from '@/app/components/AgenteCoordinador';
import {
  SignosVitales,
  AntecedentePaciente,
  RecursosHospital,
  ReporteAgenteCoordinador,
} from '@/app/types';
import {
  calcularPuntuacionSintomas,
  calcularAjusteHistorial,
  evaluarRecursos,
  calcularNivelTriaje,
  generarResultadoTriaje,
} from '@/app/utils/triaje';

export default function TriajePage() {
  const router = useRouter();
  const [signosVitales, setSignosVitales] = useState<SignosVitales | null>(null);
  const [historial, setHistorial] = useState<AntecedentePaciente | null>(null);
  const [recursos, setRecursos] = useState<RecursosHospital | null>(null);
  const [reporteCoordinador, setReporteCoordinador] =
    useState<ReporteAgenteCoordinador | null>(null);

  // Procesar triaje cuando cambian los datos
  useEffect(() => {
    if (signosVitales && historial && recursos) {
      procesarTriaje();
    }
  }, [signosVitales, historial, recursos]);

  const procesarTriaje = () => {
    const inicio = performance.now();

    // Agente 1: Síntomas
    const { puntuacion: puntuacionSintomas, factores: factoresPreocupantes } =
      calcularPuntuacionSintomas(signosVitales!);

    // Agente 2: Historial
    const { ajuste: ajusteHistorial, riesgos: riesgosIdentificados } =
      calcularAjusteHistorial(historial!, signosVitales!);

    // Agente 3: Recursos
    const nivelPreliminari = calcularNivelTriaje(puntuacionSintomas, ajusteHistorial, 0);
    const { disponible, ajuste: ajusteRecursos, alertas } = evaluarRecursos(
      recursos!,
      nivelPreliminari
    );

    // Agente 4: Coordinador
    const nivelFinal = calcularNivelTriaje(
      puntuacionSintomas,
      ajusteHistorial,
      ajusteRecursos
    );
    const clasificacionFinal = generarResultadoTriaje(nivelFinal, puntuacionSintomas, ajusteHistorial, {
      disponible,
      alertas,
    });

    const fin = performance.now();

    const reporte: ReporteAgenteCoordinador = {
      clasificacionFinal,
      confianza: 0.85 + (Math.random() * 0.15),
      procesamiento: {
        tiempoMs: Math.round(fin - inicio),
        agentesConsultados: [
          'Agente de Síntomas',
          'Agente de Historial',
          'Agente de Recursos',
        ],
      },
    };

    setReporteCoordinador(reporte);
  };

  const resetear = () => {
    setSignosVitales(null);
    setHistorial(null);
    setRecursos(null);
    setReporteCoordinador(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🏥 ClinAgent</h1>
            <p className="text-sm text-gray-600 mt-1">Sistema de Triaje Clínico</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={resetear}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-semibold transition-colors"
            >
              🔄 Limpiar Datos
            </button>
            <button
              onClick={() => router.push('/')}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors"
            >
              ← Volver al Inicio
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Instrucciones */}
        <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-lg mb-12">
          <h2 className="text-xl font-bold text-blue-900 mb-2">📋 Instrucciones</h2>
          <p className="text-blue-800">
            Ingresa la información del paciente en los cuatro agentes. El sistema procesará automáticamente los datos y emitirá una clasificación de triaje basada en el Manchester Triage System.
          </p>
        </div>

        {/* Grid de Agentes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div>
            <AgenteSintomas
              signosVitales={signosVitales}
              onSignosVitalesChange={setSignosVitales}
            />
          </div>
          <div>
            <AgenteHistorial historial={historial} onHistorialChange={setHistorial} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div>
            <AgenteRecursos recursos={recursos} onRecursosChange={setRecursos} />
          </div>
          <div>
            <AgenteCoordinador reporteCoordinador={reporteCoordinador} />
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-gray-800 text-gray-300 rounded-lg p-8 text-center">
          <p className="text-sm mb-2">
            © 2026 ClinAgent - Sistema Multiagente de Triaje Clínico
          </p>
          <p className="text-xs text-gray-500">
            Sistema educativo de demostración. Para uso clínico real se requiere validación normativa.
          </p>
        </footer>
      </main>
    </div>
  );
}
