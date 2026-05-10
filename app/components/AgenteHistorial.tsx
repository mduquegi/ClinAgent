'use client';

import { useState } from 'react';
import { AntecedentePaciente } from '@/app/types';

interface AgenteHistorialProps {
  onHistorialChange: (historial: AntecedentePaciente) => void;
  historial: AntecedentePaciente | null;
}

export default function AgenteHistorial({
  onHistorialChange,
  historial,
}: AgenteHistorialProps) {
  const [paciente, setPaciente] = useState<AntecedentePaciente>(
    historial || {
      id: '12345',
      nombre: 'Juan',
      apellido: 'Pérez',
      edad: 45,
      sexo: 'M',
      alergias: [],
      medicamentos: [],
      condicionesCronicas: [],
      visitasPrevias: 0,
      ultimaVisita: null,
      factoresRiesgo: [],
    }
  );

  const [alergia, setAlergia] = useState('');
  const [medicamento, setMedicamento] = useState('');
  const [condicion, setCondicion] = useState('');

  const agregarAlergia = () => {
    if (alergia.trim()) {
      const nuevoPaciente = {
        ...paciente,
        alergias: [...paciente.alergias, alergia],
      };
      setPaciente(nuevoPaciente);
      onHistorialChange(nuevoPaciente);
      setAlergia('');
    }
  };

  const agregarMedicamento = () => {
    if (medicamento.trim()) {
      const nuevoPaciente = {
        ...paciente,
        medicamentos: [...paciente.medicamentos, medicamento],
      };
      setPaciente(nuevoPaciente);
      onHistorialChange(nuevoPaciente);
      setMedicamento('');
    }
  };

  const agregarCondicion = () => {
    if (condicion.trim()) {
      const nuevoPaciente = {
        ...paciente,
        condicionesCronicas: [...paciente.condicionesCronicas, condicion],
      };
      setPaciente(nuevoPaciente);
      onHistorialChange(nuevoPaciente);
      setCondicion('');
    }
  };

  const removerItem = (tipo: 'alergias' | 'medicamentos' | 'condicionesCronicas', index: number) => {
    const nuevoPaciente = {
      ...paciente,
      [tipo]: paciente[tipo].filter((_, i) => i !== index),
    };
    setPaciente(nuevoPaciente);
    onHistorialChange(nuevoPaciente);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
          2
        </span>
        Agente de Historial
      </h2>

      <div className="space-y-6">
        {/* Información Personal */}
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h3 className="font-semibold text-gray-700 mb-4">Información del Paciente</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-600">Nombre</label>
              <input
                type="text"
                value={paciente.nombre}
                onChange={(e) => {
                  const nuevoPaciente = { ...paciente, nombre: e.target.value };
                  setPaciente(nuevoPaciente);
                  onHistorialChange(nuevoPaciente);
                }}
                className="w-full px-2 py-1 mt-1 border rounded text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600">Apellido</label>
              <input
                type="text"
                value={paciente.apellido}
                onChange={(e) => {
                  const nuevoPaciente = { ...paciente, apellido: e.target.value };
                  setPaciente(nuevoPaciente);
                  onHistorialChange(nuevoPaciente);
                }}
                className="w-full px-2 py-1 mt-1 border rounded text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600">Edad</label>
              <input
                type="number"
                value={paciente.edad}
                onChange={(e) => {
                  const nuevoPaciente = { ...paciente, edad: Number(e.target.value) };
                  setPaciente(nuevoPaciente);
                  onHistorialChange(nuevoPaciente);
                }}
                className="w-full px-2 py-1 mt-1 border rounded text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600">Sexo</label>
              <select
                value={paciente.sexo}
                onChange={(e) => {
                  const nuevoPaciente = {
                    ...paciente,
                    sexo: e.target.value as 'M' | 'F',
                  };
                  setPaciente(nuevoPaciente);
                  onHistorialChange(nuevoPaciente);
                }}
                className="w-full px-2 py-1 mt-1 border rounded text-sm"
              >
                <option value="M">Masculino</option>
                <option value="F">Femenino</option>
              </select>
            </div>
          </div>
        </div>

        {/* Alergias */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">Alergias</label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={alergia}
              onChange={(e) => setAlergia(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && agregarAlergia()}
              placeholder="Ej: Penicilina, Gluten..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
            <button
              onClick={agregarAlergia}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm font-semibold"
            >
              Agregar
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {paciente.alergias.map((item, i) => (
              <div
                key={i}
                className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
              >
                {item}
                <button
                  onClick={() => removerItem('alergias', i)}
                  className="text-red-600 hover:text-red-800 font-bold"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Medicamentos */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">Medicamentos Actuales</label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={medicamento}
              onChange={(e) => setMedicamento(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && agregarMedicamento()}
              placeholder="Ej: Aspirina 100mg..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
            <button
              onClick={agregarMedicamento}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm font-semibold"
            >
              Agregar
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {paciente.medicamentos.map((item, i) => (
              <div
                key={i}
                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
              >
                {item}
                <button
                  onClick={() => removerItem('medicamentos', i)}
                  className="text-blue-600 hover:text-blue-800 font-bold"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Condiciones Crónicas */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">
            Condiciones Crónicas
          </label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={condicion}
              onChange={(e) => setCondicion(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && agregarCondicion()}
              placeholder="Ej: Diabetes, Hipertensión..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
            <button
              onClick={agregarCondicion}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm font-semibold"
            >
              Agregar
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {paciente.condicionesCronicas.map((item, i) => (
              <div
                key={i}
                className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
              >
                {item}
                <button
                  onClick={() => removerItem('condicionesCronicas', i)}
                  className="text-purple-600 hover:text-purple-800 font-bold"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Visitas Previas */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-semibold text-gray-700">Visitas Previas</label>
            <input
              type="number"
              value={paciente.visitasPrevias}
              onChange={(e) => {
                const nuevoPaciente = { ...paciente, visitasPrevias: Number(e.target.value) };
                setPaciente(nuevoPaciente);
                onHistorialChange(nuevoPaciente);
              }}
              className="w-full px-3 py-2 mt-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700">Última Visita</label>
            <input
              type="date"
              value={paciente.ultimaVisita || ''}
              onChange={(e) => {
                const nuevoPaciente = {
                  ...paciente,
                  ultimaVisita: e.target.value || null,
                };
                setPaciente(nuevoPaciente);
                onHistorialChange(nuevoPaciente);
              }}
              className="w-full px-3 py-2 mt-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
