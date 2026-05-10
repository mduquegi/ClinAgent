# 🏥 ClinAgent - Sistema Multiagente de Triaje Clínico

## Descripción

**ClinAgent** es un sistema inteligente de triaje clínico basado en **4 agentes autónomos** que trabajan en conjunto para clasificar pacientes según el **Manchester Triage System**. El sistema implementa un enfoque multiagente donde cada agente tiene un rol bien delimitado y especializado.

## Arquitectura del Sistema

### Los 4 Agentes

#### 1. **Agente de Síntomas** 🔵
- **Función**: Recibe los signos vitales del paciente
- **Entrada**: 
  - Frecuencia cardíaca (bpm)
  - Presión arterial (sistólica/diastólica en mmHg)
  - Temperatura (°C)
  - Saturación de oxígeno (%)
  - Nivel de dolor (1-10)
- **Salida**: Puntuación de severidad basada en umbrales clínicos reales
- **Lógica**: Utiliza rangos normales y alertas progresivas

#### 2. **Agente de Historial** 🟢
- **Función**: Consulta y analiza antecedentes del paciente
- **Entrada**:
  - Información demográfica
  - Alergias documentadas
  - Medicamentos actuales
  - Condiciones crónicas
  - Historial de visitas
  - Factores de riesgo
- **Salida**: Ajuste de severidad basado en factores de riesgo
- **Lógica**: Identifica interacciones críticas (ej: diabético con taquicardia)

#### 3. **Agente de Recursos** 🟣
- **Función**: Evalúa disponibilidad de recursos hospitalarios
- **Entrada**:
  - Camas disponibles en UCI
  - Médicos en turno
  - Salas de trauma ocupadas
  - Ambulancias disponibles
  - Tiempo estimado de atención
- **Salida**: Validación de disponibilidad y alertas
- **Lógica**: Puede ajustar la clasificación si recursos son limitados

#### 4. **Agente Coordinador** 🟡
- **Función**: Núcleo del sistema, fusiona la información de los 3 agentes
- **Entrada**: Reportes de los agentes 1, 2 y 3
- **Salida**: Clasificación final de 1 a 5 con justificación clínica
- **Lógica**: 
  - Suma ponderada de puntuaciones
  - Aplica lógica de fusión
  - Genera justificación legible para médicos
  - Proporciona acciones recomendadas

## Clasificación de Severidad

### Nivel 1: EMERGENCIA ⚠️🔴
- **Requiere**: Atención inmediata
- **Tiempo máximo de espera**: 0 minutos
- **Ejemplo**: Paro cardiorrespiratorio, shock séptico

### Nivel 2: MUY URGENTE 🔴
- **Requiere**: Riesgo de deterioro grave
- **Tiempo máximo de espera**: 10 minutos
- **Ejemplo**: Infarto agudo, traumatismo grave

### Nivel 3: URGENTE 🟠
- **Requiere**: Atención médica pronta
- **Tiempo máximo de espera**: 30 minutos
- **Ejemplo**: Cefalea intensa, fiebre con confusión

### Nivel 4: ESTÁNDAR 🔵
- **Requiere**: Atención normal
- **Tiempo máximo de espera**: 90 minutos
- **Ejemplo**: Problema moderado, estable

### Nivel 5: NO URGENTE 🟢
- **Requiere**: Puede ser diferido
- **Tiempo máximo de espera**: 240 minutos
- **Ejemplo**: Problema menor, estable

## Tecnología

- **Frontend**: Next.js 16 + React 19 + TypeScript
- **Estilos**: Tailwind CSS
- **Arquitectura**: Componentes React con estado local
- **Algoritmo**: Basado en Manchester Triage System

## Instalación y Uso

### Requisitos
- Node.js 18+
- npm o yarn

### Pasos

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar en desarrollo
npm run dev

# 3. Abrir en navegador
# http://localhost:3000
```

### Uso del Sistema

1. **Ingresa Signos Vitales** en el Agente de Síntomas
2. **Carga Historial del Paciente** en el Agente de Historial
3. **Define Recursos Disponibles** en el Agente de Recursos
4. **Recibe Clasificación** del Agente Coordinador

El sistema procesará automáticamente los datos y mostrará:
- Nivel de severidad (1-5)
- Justificación clínica
- Tiempo máximo de espera
- Acciones recomendadas

## Flujo de Datos

```
Agente de Síntomas ─┐
                    │
Agente de Historial ├─→ Agente Coordinador → Clasificación Final
                    │
Agente de Recursos ─┘
```

## Características Destacadas

✅ **Interfaz intuitiva** con controles deslizantes para signos vitales
✅ **Validación en tiempo real** con rangos normales claros
✅ **Información visualizada** con códigos de color
✅ **Justificación clínica** para cada decisión
✅ **Recomendaciones de acción** basadas en nivel
✅ **Procesamiento rápido** (<50ms típicamente)
✅ **Indicador de confianza** en clasificación
✅ **Manejo de recursos** limitados

## Umbrales Clínicos Utilizados

### Frecuencia Cardíaca
- Normal: 60-100 bpm
- Taquicardia leve: 100-120 bpm (+2 puntos)
- Taquicardia severa: >120 bpm (+3 puntos)
- Bradicardia: <60 bpm (+2 puntos)

### Presión Arterial
- Normal: 120/80 mmHg
- Elevada: 140-180 / 90-110 mmHg (+1 punto)
- Crítica: >180 / >110 mmHg (+3 puntos)
- Hipotensión: <90 sistólica (+3 puntos)

### Temperatura
- Normal: 36.5-37.5 °C
- Fiebre moderada: 38-39 °C (+1 punto)
- Fiebre alta: >39 °C (+2 puntos)
- Hipotermia: <35 °C (+2 puntos)

### Saturación de Oxígeno
- Normal: >95%
- Hipoxemia: 90-95% (+2 puntos)
- Hipoxemia severa: <90% (+3 puntos)

### Dolor
- Leve: 1-4 (0 puntos)
- Moderado: 5-7 (+1 punto)
- Severo: 8-10 (+2 puntos)

## Factores de Riesgo del Historial

- Edad > 75 años: +2 puntos
- Edad > 65 años: +1 punto
- Múltiples condiciones crónicas: +1-2 puntos
- Múltiples alergias: +1 punto
- Interacciones críticas (diabetes + taquicardia): +1 punto

## Notas Importantes

⚠️ **Este es un sistema educativo de demostración.**

Para uso clínico real se requiere:
- Validación clínica rigurosa
- Aprobación normativa (FDA, INVIMA, etc.)
- Integración con sistemas EMR/HIS
- Auditoría y trazabilidad
- Certificación de seguridad

## Estructura del Proyecto

```
app/
├── components/
│   ├── AgenteSintomas.tsx
│   ├── AgenteHistorial.tsx
│   ├── AgenteRecursos.tsx
│   └── AgenteCoordinador.tsx
├── types/
│   └── index.ts (Tipos TypeScript)
├── utils/
│   └── triaje.ts (Lógica de cálculos)
├── layout.tsx
└── page.tsx (Página principal)
```

## Autor

Desarrollado como demostración de sistemas multiagente en salud.

## Licencia

Educativa - Para propósitos de aprendizaje solamente.
