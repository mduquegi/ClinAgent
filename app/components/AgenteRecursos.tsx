'use client';

import { useState } from 'react';
import { RecursosHospital } from '@/app/types';

interface AgenteRecursosProps {
  onRecursosChange: (recursos: RecursosHospital) => void;
  recursos: RecursosHospital | null;
}

export default function AgenteRecursos({
  onRecursosChange,
  recursos,
}: AgenteRecursosProps) {
  const [hospitales, setHospitales] = useState<RecursosHospital>(
    recursos || {
      camasUCI: { disponibles: 5, total: 10 },
      medicosDisponibles: 8,
      salasTrauma: { disponibles: 2, total: 3 },
      ambulancias: { disponibles: 4, total: 6 },
      tiempoEstimadoAtencion: 25,
    }
  );

  const handleCamaChange = (disponibles: number) => {
    const nuevosRecursos = {
      ...hospitales,
      camasUCI: { ...hospitales.camasUCI, disponibles },
    };
    setHospitales(nuevosRecursos);
    onRecursosChange(nuevosRecursos);
  };

  const handleMedicosChange = (medicosDisponibles: number) => {
    const nuevosRecursos = { ...hospitales, medicosDisponibles };
    setHospitales(nuevosRecursos);
    onRecursosChange(nuevosRecursos);
  };

  const handleSalaTraumaChange = (disponibles: number) => {
    const nuevosRecursos = {
      ...hospitales,
      salasTrauma: { ...hospitales.salasTrauma, disponibles },
    };
    setHospitales(nuevosRecursos);
    onRecursosChange(nuevosRecursos);
  };

  const handleAmbulanciaChange = (disponibles: number) => {
    const nuevosRecursos = {
      ...hospitales,
      ambulancias: { ...hospitales.ambulancias, disponibles },
    };
    setHospitales(nuevosRecursos);
    onRecursosChange(nuevosRecursos);
  };

  const handleTiempoChange = (tiempoEstimadoAtencion: number) => {
    const nuevosRecursos = { ...hospitales, tiempoEstimadoAtencion };
    setHospitales(nuevosRecursos);
    onRecursosChange(nuevosRecursos);
  };

  const calcularPorcentajeDisponibilidad = (disponibles: number, total: number) => {
    return Math.round((disponibles / total) * 100);
  };

  const getColorPorcentaje = (porcentaje: number) => {
    if (porcentaje === 0) return 'bg-red-500';
    if (porcentaje < 25) return 'bg-red-400';
    if (porcentaje < 50) return 'bg-yellow-500';
    if (porcentaje < 75) return 'bg-blue-500';
    return 'bg-green-500';
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-purple-500">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span className="bg-purple-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
          3
        </span>
        Agente de Recursos
      </h2>

      <div className="space-y-6">
        {/* Camas de UCI */}
        <div className="bg-gradient-to-r from-red-50 to-red-100 p-4 rounded-lg border border-red-200">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-gray-800">Camas de UCI</h3>
            <span className="text-lg font-bold text-red-600">
              {hospitales.camasUCI.disponibles}/{hospitales.camasUCI.total}
            </span>
          </div>
          <div className="mb-3">
            <div className="w-full bg-gray-300 rounded-full h-4 overflow-hidden">
              <div
                className={`h-full ${getColorPorcentaje(
                  calcularPorcentajeDisponibilidad(hospitales.camasUCI.disponibles, hospitales.camasUCI.total)
                )}`}
                style={{
                  width: `${calcularPorcentajeDisponibilidad(
                    hospitales.camasUCI.disponibles,
                    hospitales.camasUCI.total
                  )}%`,
                }}
              />
            </div>
          </div>
          <input
            type="range"
            min="0"
            max={hospitales.camasUCI.total}
            value={hospitales.camasUCI.disponibles}
            onChange={(e) => handleCamaChange(Number(e.target.value))}
            className="w-full h-2 bg-gray-300 rounded-lg cursor-pointer"
          />
          <div className="text-xs text-gray-600 mt-2">
            Disponibilidad:{' '}
            {calcularPorcentajeDisponibilidad(
              hospitales.camasUCI.disponibles,
              hospitales.camasUCI.total
            )}
            %
          </div>
        </div>

        {/* Médicos Disponibles */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-gray-800">Médicos Disponibles</h3>
            <span className="text-lg font-bold text-blue-600">{hospitales.medicosDisponibles}</span>
          </div>
          <input
            type="range"
            min="0"
            max="20"
            value={hospitales.medicosDisponibles}
            onChange={(e) => handleMedicosChange(Number(e.target.value))}
            className="w-full h-2 bg-gray-300 rounded-lg cursor-pointer"
          />
          <div className="grid grid-cols-5 gap-2 mt-3">
            {Array.from({ length: 20 }, (_, i) => (
              <div
                key={i}
                className={`h-6 rounded text-xs flex items-center justify-center font-bold text-white ${
                  i < hospitales.medicosDisponibles ? 'bg-blue-500' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Salas de Trauma */}
        <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-4 rounded-lg border border-orange-200">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-gray-800">Salas de Trauma</h3>
            <span className="text-lg font-bold text-orange-600">
              {hospitales.salasTrauma.disponibles}/{hospitales.salasTrauma.total}
            </span>
          </div>
          <div className="mb-3">
            <div className="w-full bg-gray-300 rounded-full h-4 overflow-hidden">
              <div
                className={`h-full ${getColorPorcentaje(
                  calcularPorcentajeDisponibilidad(hospitales.salasTrauma.disponibles, hospitales.salasTrauma.total)
                )}`}
                style={{
                  width: `${calcularPorcentajeDisponibilidad(
                    hospitales.salasTrauma.disponibles,
                    hospitales.salasTrauma.total
                  )}%`,
                }}
              />
            </div>
          </div>
          <input
            type="range"
            min="0"
            max={hospitales.salasTrauma.total}
            value={hospitales.salasTrauma.disponibles}
            onChange={(e) => handleSalaTraumaChange(Number(e.target.value))}
            className="w-full h-2 bg-gray-300 rounded-lg cursor-pointer"
          />
          <div className="text-xs text-gray-600 mt-2">
            Disponibilidad:{' '}
            {calcularPorcentajeDisponibilidad(
              hospitales.salasTrauma.disponibles,
              hospitales.salasTrauma.total
            )}
            %
          </div>
        </div>

        {/* Ambulancias */}
        <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-gray-800">Ambulancias</h3>
            <span className="text-lg font-bold text-green-600">
              {hospitales.ambulancias.disponibles}/{hospitales.ambulancias.total}
            </span>
          </div>
          <input
            type="range"
            min="0"
            max={hospitales.ambulancias.total}
            value={hospitales.ambulancias.disponibles}
            onChange={(e) => handleAmbulanciaChange(Number(e.target.value))}
            className="w-full h-2 bg-gray-300 rounded-lg cursor-pointer"
          />
          <div className="flex gap-2 mt-3">
            {Array.from({ length: hospitales.ambulancias.total }, (_, i) => (
              <div
                key={i}
                className={`h-8 w-8 rounded text-xs flex items-center justify-center font-bold text-white ${
                  i < hospitales.ambulancias.disponibles ? 'bg-green-500' : 'bg-gray-400'
                }`}
              >
                🚑
              </div>
            ))}
          </div>
        </div>

        {/* Tiempo Estimado de Atención */}
        <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 p-4 rounded-lg border border-indigo-200">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-gray-800">Tiempo Estimado de Atención</h3>
            <span className="text-lg font-bold text-indigo-600">{hospitales.tiempoEstimadoAtencion} min</span>
          </div>
          <input
            type="range"
            min="5"
            max="180"
            value={hospitales.tiempoEstimadoAtencion}
            onChange={(e) => handleTiempoChange(Number(e.target.value))}
            className="w-full h-2 bg-gray-300 rounded-lg cursor-pointer"
          />
          <div className="text-xs text-gray-600 mt-2">
            {hospitales.tiempoEstimadoAtencion <= 30
              ? '✓ Atención rápida'
              : hospitales.tiempoEstimadoAtencion <= 60
              ? '⚠️ Atención moderada'
              : '❌ Alto tiempo de espera'}
          </div>
        </div>
      </div>
    </div>
  );
}
