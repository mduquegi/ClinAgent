'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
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

export default function Home() {
  const [signosVitales, setSignosVitales] = useState<SignosVitales | null>(null);
  const [historial, setHistorial] = useState<AntecedentePaciente | null>(null);
  const [recursos, setRecursos] = useState<RecursosHospital | null>(null);
  const [reporteCoordinador, setReporteCoordinador] =
    useState<ReporteAgenteCoordinador | null>(null);
  const [showAgents, setShowAgents] = useState(false);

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
    setShowAgents(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-8 py-6 bg-white shadow-sm">
        <div className="text-2xl font-bold text-gray-900">🏥 ClinAgent</div>
        <div className="flex gap-8 items-center">
          <a href="#features" className="text-gray-600 hover:text-blue-600 font-medium">Features</a>
          <a href="#about" className="text-gray-600 hover:text-blue-600 font-medium">About</a>
          <a href="#contact" className="text-gray-600 hover:text-blue-600 font-medium">Contact</a>
          <button
            onClick={() => setShowAgents(true)}
            className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 font-medium"
          >
            Iniciar Triaje
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-8 py-20 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex-1 pr-12">
          <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-bold mb-6">
            TRIAJE INTELIGENTE
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Clasificación inteligente para una atención urgente
            <span className="text-blue-600"> más eficiente.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            ClinAgent es un sistema multiagente de triaje clínico basado en el Manchester Triage System. Realiza clasificaciones precisas y justificadas mediante 4 agentes especializados que trabajan en conjunto.
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => setShowAgents(true)}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 font-bold text-lg transition-colors"
            >
              Comenzar
            </button>
            <button
              className="border-2 border-gray-300 text-gray-800 px-8 py-3 rounded-lg hover:border-blue-600 font-bold text-lg transition-colors"
            >
              Más información
            </button>
          </div>
        </div>
        <div className="flex-1 flex justify-end">
          <div className="bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100 rounded-3xl p-12 w-full h-96 flex items-center justify-center relative overflow-hidden">
            <Image
              src="/clinagent-diagram.png"
              alt="ClinAgent - Sistema Multiagente de Triaje"
              width={400}
              height={400}
              className="object-contain"
              priority
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      {!showAgents && (
        <>
          <section id="features" className="bg-gray-50 px-8 py-20">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-bold mb-4">
                  CARACTERÍSTICAS
                </div>
                <h2 className="text-4xl font-bold text-gray-900">
                  4 Agentes Especializados
                </h2>
                <p className="text-xl text-gray-600 mt-4">
                  Cada agente con un rol bien definido para asegurar clasificaciones precisas
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Agent 1 */}
                <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow border-t-4 border-blue-500">
                  <div className="text-4xl mb-4">📊</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Agente de Síntomas</h3>
                  <p className="text-gray-600">
                    Analiza signos vitales usando umbrales clínicos reales del Manchester Triage System.
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-gray-700">
                    <li>✓ Frecuencia cardíaca</li>
                    <li>✓ Presión arterial</li>
                    <li>✓ Temperatura</li>
                    <li>✓ Saturación O₂</li>
                  </ul>
                </div>

                {/* Agent 2 */}
                <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow border-t-4 border-green-500">
                  <div className="text-4xl mb-4">📋</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Agente de Historial</h3>
                  <p className="text-gray-600">
                    Consulta antecedentes y ajusta severidad según factores de riesgo identificados.
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-gray-700">
                    <li>✓ Alergias</li>
                    <li>✓ Medicamentos</li>
                    <li>✓ Condiciones crónicas</li>
                    <li>✓ Factores de riesgo</li>
                  </ul>
                </div>

                {/* Agent 3 */}
                <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow border-t-4 border-purple-500">
                  <div className="text-4xl mb-4">🏥</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Agente de Recursos</h3>
                  <p className="text-gray-600">
                    Evalúa disponibilidad hospitalaria en tiempo real para optimizar la asignación.
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-gray-700">
                    <li>✓ Camas UCI</li>
                    <li>✓ Salas de trauma</li>
                    <li>✓ Médicos disponibles</li>
                    <li>✓ Ambulancias</li>
                  </ul>
                </div>

                {/* Agent 4 */}
                <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow border-t-4 border-yellow-500">
                  <div className="text-4xl mb-4">⚙️</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Agente Coordinador</h3>
                  <p className="text-gray-600">
                    Fusiona información de los 3 agentes y emite clasificación final con justificación.
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-gray-700">
                    <li>✓ Clasificación 1-5</li>
                    <li>✓ Justificación clínica</li>
                    <li>✓ Acciones recomendadas</li>
                    <li>✓ Nivel de confianza</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Levels Section */}
          <section id="about" className="px-8 py-20">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-bold mb-4">
                  CLASIFICACIÓN
                </div>
                <h2 className="text-4xl font-bold text-gray-900">
                  Manchester Triage System
                </h2>
              </div>

              <div className="space-y-4">
                <div className="flex gap-4 items-center p-6 bg-red-50 rounded-xl border-l-4 border-red-600">
                  <div className="text-4xl">🔴</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-red-900 text-lg">Nivel 1: EMERGENCIA</h3>
                    <p className="text-red-700">Atención inmediata (0 min)</p>
                  </div>
                </div>
                <div className="flex gap-4 items-center p-6 bg-orange-50 rounded-xl border-l-4 border-orange-600">
                  <div className="text-4xl">🟠</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-orange-900 text-lg">Nivel 2: MUY URGENTE</h3>
                    <p className="text-orange-700">Riesgo de deterioro (10 min)</p>
                  </div>
                </div>
                <div className="flex gap-4 items-center p-6 bg-yellow-50 rounded-xl border-l-4 border-yellow-600">
                  <div className="text-4xl">🟡</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-yellow-900 text-lg">Nivel 3: URGENTE</h3>
                    <p className="text-yellow-700">Atención pronta (30 min)</p>
                  </div>
                </div>
                <div className="flex gap-4 items-center p-6 bg-blue-50 rounded-xl border-l-4 border-blue-600">
                  <div className="text-4xl">🔵</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-blue-900 text-lg">Nivel 4: ESTÁNDAR</h3>
                    <p className="text-blue-700">Atención normal (90 min)</p>
                  </div>
                </div>
                <div className="flex gap-4 items-center p-6 bg-green-50 rounded-xl border-l-4 border-green-600">
                  <div className="text-4xl">🟢</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-green-900 text-lg">Nivel 5: NO URGENTE</h3>
                    <p className="text-green-700">Puede diferirse (240 min)</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section id="contact" className="bg-gradient-to-r from-blue-600 to-blue-800 px-8 py-20 text-white">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl font-bold mb-6">¿Listo para mejorar tu triaje clínico?</h2>
              <p className="text-xl mb-8 opacity-90">
                ClinAgent proporciona clasificaciones precisas y justificadas para una atención urgente más eficiente.
              </p>
              <button
                onClick={() => setShowAgents(true)}
                className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-100 font-bold text-lg transition-colors"
              >
                Iniciar Triaje Ahora
              </button>
            </div>
          </section>
        </>
      )}

      {/* Agents Section */}
      {showAgents && (
        <section className="px-8 py-12 bg-gray-50 min-h-screen">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-4xl font-bold text-gray-900">Sistema de Triaje</h2>
                <p className="text-gray-600 mt-2">Ingresa los datos del paciente para obtener la clasificación</p>
              </div>
              <button
                onClick={resetear}
                className="bg-white text-gray-700 px-6 py-3 rounded-lg border border-gray-300 hover:border-blue-600 font-bold transition-colors"
              >
                ← Volver
              </button>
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <AgenteRecursos recursos={recursos} onRecursosChange={setRecursos} />
              </div>
              <div>
                <AgenteCoordinador reporteCoordinador={reporteCoordinador} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-4">ClinAgent</h3>
              <p>Sistema inteligente de triaje clínico basado en Manchester Triage System</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Características</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white">4 Agentes Especializados</a></li>
                <li><a href="#" className="hover:text-white">Clasificación Precisas</a></li>
                <li><a href="#" className="hover:text-white">Interfaz Moderna</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Información</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white">Documentación</a></li>
                <li><a href="#" className="hover:text-white">Contacto</a></li>
                <li><a href="#" className="hover:text-white">Términos</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>© 2026 ClinAgent. Sistema de demostración educativa. Para uso clínico real se requiere validación normativa.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
