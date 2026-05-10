'use client';

import { useState } from 'react';
import { SignosVitales } from '@/app/types';

interface AgenteSintomasProps {
  onSignosVitalesChange: (signos: SignosVitales) => void;
  signosVitales: SignosVitales | null;
}

export default function AgenteSintomas({
  onSignosVitalesChange,
  signosVitales,
}: AgenteSintomasProps) {
  const [signos, setSignos] = useState<SignosVitales>(
    signosVitales || {
      frecuenciaCardiaca: 75,
      presionArterial: { sistolica: 120, diastolica: 80 },
      temperatura: 37,
      saturacionOxigeno: 98,
      nivelDolor: 0,
    }
  );

  const handleChange = (field: keyof Omit<SignosVitales, 'presionArterial'>, value: number) => {
    const nuevosSignos = { ...signos, [field]: value };
    setSignos(nuevosSignos);
    onSignosVitalesChange(nuevosSignos);
  };

  const handlePresionChange = (field: 'sistolica' | 'diastolica', value: number) => {
    const nuevosSignos = {
      ...signos,
      presionArterial: { ...signos.presionArterial, [field]: value },
    };
    setSignos(nuevosSignos);
    onSignosVitalesChange(nuevosSignos);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-500">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
          1
        </span>
        Agente de Síntomas
      </h2>

      <div className="space-y-6">
        {/* Frecuencia Cardíaca */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">
            Frecuencia Cardíaca (bpm)
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="40"
              max="150"
              value={signos.frecuenciaCardiaca}
              onChange={(e) => handleChange('frecuenciaCardiaca', Number(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <span className="text-2xl font-bold text-blue-600 w-12 text-right">
              {signos.frecuenciaCardiaca}
            </span>
          </div>
          <div className="text-xs text-gray-500">Normal: 60-100 bpm</div>
        </div>

        {/* Presión Arterial */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">
            Presión Arterial (mmHg)
          </label>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-gray-600 mb-2">Sistólica</div>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min="80"
                  max="200"
                  value={signos.presionArterial.sistolica}
                  onChange={(e) => handlePresionChange('sistolica', Number(e.target.value))}
                  className="flex-1 h-2 bg-gray-200 rounded-lg"
                />
                <span className="font-bold text-lg w-12 text-right">
                  {signos.presionArterial.sistolica}
                </span>
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-2">Diastólica</div>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min="50"
                  max="130"
                  value={signos.presionArterial.diastolica}
                  onChange={(e) => handlePresionChange('diastolica', Number(e.target.value))}
                  className="flex-1 h-2 bg-gray-200 rounded-lg"
                />
                <span className="font-bold text-lg w-12 text-right">
                  {signos.presionArterial.diastolica}
                </span>
              </div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Normal: 120/80 mmHg</div>
        </div>

        {/* Temperatura */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">
            Temperatura (°C)
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="34"
              max="42"
              step="0.1"
              value={signos.temperatura}
              onChange={(e) => handleChange('temperatura', Number(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg"
            />
            <span className="text-2xl font-bold text-red-600 w-12 text-right">
              {signos.temperatura.toFixed(1)}
            </span>
          </div>
          <div className="text-xs text-gray-500">Normal: 36.5-37.5 °C</div>
        </div>

        {/* Saturación de Oxígeno */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">
            Saturación de Oxígeno (%)
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="70"
              max="100"
              value={signos.saturacionOxigeno}
              onChange={(e) => handleChange('saturacionOxigeno', Number(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg"
            />
            <span className="text-2xl font-bold text-green-600 w-12 text-right">
              {signos.saturacionOxigeno}
            </span>
          </div>
          <div className="text-xs text-gray-500">Normal: &gt;95%</div>
        </div>

        {/* Nivel de Dolor */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">
            Nivel de Dolor (1-10)
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="0"
              max="10"
              value={signos.nivelDolor}
              onChange={(e) => handleChange('nivelDolor', Number(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg"
            />
            <div className="flex gap-1">
              {Array.from({ length: 10 }, (_, i) => (
                <div
                  key={i}
                  className={`w-6 h-6 rounded text-xs flex items-center justify-center font-bold ${
                    i < signos.nivelDolor
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {i + 1}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
