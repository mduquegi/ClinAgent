'use client';

import { ResultadoTriaje, ReporteAgenteCoordinador } from '@/app/types';

interface AgenteCoordinadorProps {
  reporteCoordinador: ReporteAgenteCoordinador | null;
}

export default function AgenteCoordinador({ reporteCoordinador }: AgenteCoordinadorProps) {
  if (!reporteCoordinador) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-yellow-500">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span className="bg-yellow-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
            4
          </span>
          Agente Coordinador
        </h2>
        <div className="bg-gray-100 p-8 rounded-lg text-center">
          <p className="text-gray-500 text-lg">
            Ingresa datos de los agentes anteriores para generar la clasificación de triaje
          </p>
        </div>
      </div>
    );
  }

  const result = reporteCoordinador.clasificacionFinal;
  const confianza = Math.round(reporteCoordinador.confianza * 100);

  const getNivelDescripcion = (nivel: number) => {
    const descripciones: Record<number, string> = {
      1: 'Condición potencialmente mortal que requiere intervención inmediata',
      2: 'Situación de alto riesgo con potencial de deterioro grave',
      3: 'Condición que requiere atención especializada en plazo corto',
      4: 'Problema médico que puede ser atendido dentro del flujo normal',
      5: 'Condición menor que no requiere hospitalización inmediata',
    };
    return descripciones[nivel] || '';
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-yellow-500">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span className="bg-yellow-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
          4
        </span>
        Agente Coordinador
      </h2>

      {/* Clasificación Principal */}
      <div
        className={`${result.color} text-white p-8 rounded-lg mb-6 shadow-lg transform transition-transform hover:scale-105`}
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="text-6xl font-bold mb-2">{result.nivel}</div>
            <h3 className="text-2xl font-bold mb-2">{result.etiqueta}</h3>
            <p className="text-lg opacity-90">{getNivelDescripcion(result.nivel)}</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold mb-2">{confianza}%</div>
            <div className="text-sm opacity-90">Confianza</div>
          </div>
        </div>
      </div>

      {/* Información Detallada */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Tiempo de Espera */}
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">⏱️</span>
            <h4 className="font-semibold text-gray-800">Tiempo Máximo de Espera</h4>
          </div>
          <div className="text-3xl font-bold text-blue-600">
            {result.tiempoMaximoEspera === 0 ? 'Inmediato' : `${result.tiempoMaximoEspera} min`}
          </div>
        </div>

        {/* Disponibilidad de Recursos */}
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">🏥</span>
            <h4 className="font-semibold text-gray-800">Disponibilidad de Recursos</h4>
          </div>
          <div className={`text-xl font-bold ${result.disponibilidadRecursos.includes('✓') ? 'text-green-600' : 'text-orange-600'}`}>
            {result.disponibilidadRecursos}
          </div>
        </div>
      </div>

      {/* Puntuaciones */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
          <div className="text-sm font-semibold text-gray-600 mb-2">Puntuación de Síntomas</div>
          <div className="text-3xl font-bold text-purple-600">{result.puntuacionSintomas}</div>
        </div>
        <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
          <div className="text-sm font-semibold text-gray-600 mb-2">Ajuste por Historial</div>
          <div className="text-3xl font-bold text-indigo-600">
            {result.ajustePorHistorial > 0 ? '+' : ''}{result.ajustePorHistorial}
          </div>
        </div>
        <div className="bg-cyan-50 p-4 rounded-lg border border-cyan-200">
          <div className="text-sm font-semibold text-gray-600 mb-2">Procesamiento</div>
          <div className="text-2xl font-bold text-cyan-600">{reporteCoordinador.procesamiento.tiempoMs}ms</div>
        </div>
      </div>

      {/* Justificación */}
      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 mb-6">
        <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
          <span className="text-lg">📋</span>
          Justificación Clínica
        </h4>
        <p className="text-gray-700 leading-relaxed">{result.justificacion}</p>
      </div>

      {/* Agentes Consultados */}
      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
        <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
          <span className="text-lg">🤖</span>
          Agentes Consultados
        </h4>
        <div className="flex flex-wrap gap-2">
          {reporteCoordinador.procesamiento.agentesConsultados.map((agente) => (
            <div
              key={agente}
              className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-2"
            >
              <span>✓</span> {agente}
            </div>
          ))}
        </div>
      </div>

      {/* Recomendaciones de Acción */}
      <div className="mt-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-orange-300">
        <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
          <span className="text-xl">⚡</span>
          Acciones Recomendadas
        </h4>
        <ul className="space-y-2 text-sm text-gray-700">
          {result.nivel === 1 && (
            <>
              <li>✓ Notificar inmediatamente a médico de guardia</li>
              <li>✓ Preparar área de resucitación</li>
              <li>✓ Activar protocolo de emergencia</li>
            </>
          )}
          {result.nivel === 2 && (
            <>
              <li>✓ Llevar a sala de observación de alto riesgo</li>
              <li>✓ Realizar estudios diagnósticos urgentes</li>
              <li>✓ Avisar a especialistas relevantes</li>
            </>
          )}
          {result.nivel === 3 && (
            <>
              <li>✓ Atender en sala de urgencias</li>
              <li>✓ Realizar examen físico completo</li>
              <li>✓ Ordenar pruebas diagnósticas según sea necesario</li>
            </>
          )}
          {result.nivel === 4 && (
            <>
              <li>✓ Atender en flujo de urgencias normales</li>
              <li>✓ Seguimiento por médico de guardia</li>
              <li>✓ Educar sobre autocuidado</li>
            </>
          )}
          {result.nivel === 5 && (
            <>
              <li>✓ Puede ser atendido en consultorio de atención primaria</li>
              <li>✓ Proporcionar referencias de autocuidado</li>
              <li>✓ Agendar seguimiento si es necesario</li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
}
