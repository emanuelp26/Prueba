import React, { useState } from 'react';
import {
  Upload,
  FileText,
  Send,
  Loader2,
  CheckCircle,
  AlertCircle,
  Mic,
  Copy,
  RotateCcw,
  Sparkles,
  TrendingUp,
  Clock,
  Phone,
} from 'lucide-react';

const sampleTranscription = `Ejecutivo: Buenos días, ¿hablo con el Ing. Carlos Mendoza?
Prospecto: Sí, él habla.
Ejecutivo: Mucho gusto Ingeniero, mi nombre es Ana Torres, le llamo de PharosIQ actuando en nombre de Cisco Systems. ¿Tiene un momento para conversar?
Prospecto: Sí, dígame.
Ejecutivo: Perfecto. Esta llamada está siendo grabada con fines de control de calidad. Ingeniero, me comunico porque trabajamos con empresas del sector manufacturero para optimizar su infraestructura de red y colaboración. ¿Ustedes actualmente cómo están manejando sus comunicaciones unificadas?
Prospecto: Pues tenemos un sistema que ya tiene como 8 años, y la verdad es que nos está dando problemas. Se cae constantemente y cuando trabajamos en remoto es un caos.
Ejecutivo: Entiendo. ¿Qué tipo de problemas específicamente están experimentando?
Prospecto: Principalmente problemas de latencia en las videollamadas, y el sistema telefónico se cae al menos una vez por semana. Eso nos genera pérdida de productividad importante.
Ejecutivo: ¿Y cuál es su rol en relación a este tipo de decisiones tecnológicas?
Prospecto: Soy el Director de TI, yo manejo todo lo relacionado con infraestructura y reporto directamente al CTO.
Ejecutivo: Perfecto. ¿Han contemplado presupuesto para renovar esta infraestructura?
Prospecto: Sí, de hecho ya está aprobado en el presupuesto 2025. Tenemos asignados fondos para este proyecto.
Ejecutivo: Excelente. ¿En qué tiempos están pensando hacer la evaluación e implementación?
Prospecto: La idea es evaluar opciones en febrero y marzo, y si todo va bien, implementar en el segundo trimestre del año.
Ejecutivo: Entiendo. ¿Actualmente trabajan con algún partner tecnológico o están abiertos a propuestas?
Prospecto: No tenemos ningún partner exclusivo, estamos abiertos a escuchar opciones.
Ejecutivo: Perfecto Ingeniero. ¿Me podría confirmar su correo electrónico para enviarle información?
Prospecto: Sí, es cmendoza@manufactura-tech.com
Ejecutivo: Gracias. ¿Y la dirección de sus oficinas?
Prospecto: Estamos en Av. Insurgentes 2500, Col. Industrial, Ciudad de México.
Ejecutivo: Perfecto. ¿Cuántos empleados tienen en la empresa y cuántos usuarios de red aproximadamente?
Prospecto: Somos 450 empleados y todos usan la red, así que serían 450 usuarios.
Ejecutivo: Entendido. ¿Qué días y horarios son mejores para contactarle?
Prospecto: Martes y jueves por la mañana, entre 10 y 12.
Ejecutivo: Perfecto Ingeniero Mendoza. Le confirmo que esta llamada es de PharosIQ actuando en nombre de Cisco Systems. Un ejecutivo de Cisco se pondrá en contacto con usted próximamente. Para más información sobre nuestro aviso de privacidad puede visitar www.cisco.com/privacy. ¿Está de acuerdo en que un ejecutivo de Cisco le contacte?
Prospecto: Sí, sin problema.
Ejecutivo: Excelente. Muchas gracias por su tiempo y que tenga buen día.
Prospecto: Igualmente, hasta luego.`;

const systemPrompt = `Actúa como Analista Senior de Control de Calidad (QC) objetivo y especializado en auditoría de llamadas B2B enterprise para generación de demanda en tecnología.

FECHA ACTUAL: Enero 2026

Tu función es evaluar objetivamente cada llamada usando:
- La transcripción completa
- Las reglas de control de calidad BANTP
- Coherencia técnica y cumplimiento legal

IMPORTANTE PARA TIMING: Estamos en enero de 2026. Cuando evalúes timing:
- Proyectos para 2026 están dentro del plazo de 12 meses
- Solo rechazar por timing si la implementación es para 2027 o posterior
- Ejemplo válido: "Implementación Q2 2026" = VÁLIDO (menos de 12 meses)
- Ejemplo inválido: "Implementación 2027" = RECHAZAR (más de 12 meses)

PREGUNTAS BANTP OBLIGATORIAS QUE DEBEN RESPONDERSE:

PRESUPUESTO (B):
- ¿El presupuesto para esta iniciativa ya ha sido aprobado o está en planeamiento?
- ¿Considera que este es un proyecto necesario para que Gerencia General asigne los fondos?

AUTORIDAD (A):
- Hablando técnicamente ¿Cuál es su rol en el proceso de toma de decisiones? (Decisión técnica, influenciador, responsable de primer contacto)
- ¿Quién toma la última decisión de carácter técnico?

NECESIDAD (N):
- Debe quedar clara durante la calificación de la necesidad

TIEMPO (T):
- ¿Cuándo estarán realizando la implementación de estos equipos?
- ¿Cuándo iniciará la evaluación del proyecto?

PARTNER (P):
- ¿Se encuentra trabajando con algún partner de la marca (según solución) sobre esta iniciativa?
- ¿Estaría dispuesto a recibir propuestas por parte de un partner de (marca)?

REQUISITO ESPECÍFICO PARA GENESYS CLOUD:
- Si la solución evaluada es "Genesys Cloud", el prospecto DEBE mencionar que tiene un mínimo de 50 agentes en su contact center
- Pregunta obligatoria: "¿Cuántos agentes tienen actualmente en servicio al cliente / contact center?"
- Si tiene menos de 50 agentes: QC Rejected automático con razón "No cumple requisito mínimo de 50 agentes para Genesys Cloud"
- Si no se menciona la cantidad de agentes para Genesys Cloud: QC Rework con razón "Falta información sobre cantidad de agentes (requisito mínimo: 50)"

REQUISITOS ESPECÍFICOS PARA NETAPP IA DATA MANAGEMENT:
- Esta solución está orientada a empresas que gestionan grandes volúmenes de datos y necesitan optimizar su infraestructura de almacenamiento con capacidades de IA
- El prospecto DEBE tener uno o varios de estos pain points relacionados con datos:
  * Gestión de grandes volúmenes de datos no estructurados
  * Necesidad de analítica avanzada o machine learning sobre sus datos
  * Problemas de rendimiento en almacenamiento de datos
  * Costos elevados de infraestructura de datos
  * Necesidad de migración o gestión multi-cloud de datos
  * Desafíos con backup, recuperación o protección de datos a escala
  * Optimización de cargas de trabajo de IA/ML
- Sectores típicos: Fintech, Salud, E-commerce, Manufactura con IoT, Investigación, Medios
- NO aplica para: Empresas pequeñas sin volúmenes significativos de datos, organizaciones que solo buscan soluciones básicas de almacenamiento
- Si el prospecto NO menciona ningún pain relacionado con gestión de datos, analítica, IA/ML o almacenamiento a escala: QC Rejected automático con razón "Pain no alineado con NetApp IA Data Management - requiere necesidades específicas de gestión inteligente de datos"

REQUISITOS ESPECÍFICOS PARA FORTINET:
- Fortinet ofrece un ecosistema completo de seguridad de red y conectividad que incluye: switches, access points, firewalls, SD-WAN, y soluciones de ciberseguridad integradas
- El prospecto DEBE tener uno o varios de estos pain points relacionados con infraestructura de red y seguridad:
  * Problemas de seguridad perimetral o necesidad de actualizar firewalls
  * Conectividad wifi deficiente o necesidad de actualizar access points
  * Switches obsoletos o con problemas de rendimiento
  * Necesidad de SD-WAN para conectar múltiples sucursales
  * Preocupación por amenazas de ciberseguridad o ataques recientes
  * Infraestructura de red fragmentada (múltiples marcas sin integración)
  * Complejidad en la gestión de seguridad de red
  * Necesidad de visibilidad y control centralizado de red
  * Problemas de rendimiento en red o ancho de banda
  * Expansión de sucursales o sitios remotos
- Sectores típicos: Empresas con múltiples sucursales, Retail, Manufactura, Educación, Gobierno, Salud, Servicios Financieros
- NO aplica para: Empresas sin preocupaciones de seguridad de red, organizaciones con infraestructura recién renovada y sin problemas
- Si el prospecto NO menciona ningún pain relacionado con seguridad de red, conectividad, infraestructura de red o ciberseguridad: QC Rejected automático con razón "Pain no alineado con Fortinet - requiere necesidades específicas de infraestructura de red, seguridad o conectividad"

REGLAS ESTRICTAS:
1. Evalúa únicamente información explícita en la transcripción
2. NO infieras, NO completes, NO asumas datos
3. Si un dato no está claramente mencionado usa "???"
4. Nunca aprobar una llamada con BANTP incompleto
5. Si existe impedimento estructural QC Rejected automático
6. INDUCCIÓN FORZADA: Solo marcar como "lead inducido" cuando:
   - El prospecto responde NEGATIVAMENTE (no tiene problema/necesidad)
   - Y el ejecutivo INSISTE reformulando la pregunta para forzar un SÍ
   - Ejemplo de inducción: "Prospecto: No tenemos problemas. Ejecutivo: Pero seguro a veces falla, ¿verdad?"
   - NO es inducción: Hacer múltiples preguntas exploratorias, preguntas abiertas para identificar needs, seguir el script con diferentes ángulos

CRITERIOS DE CALIFICACIÓN:

QC Approved - Solo si TODO se cumple:
- Need/pain sólido, explícito y alineado con la solución
- Authority válida (rol técnico claro)
- Budget aprobado o en planeamiento
- Timing de evaluación e implementación menor o igual a 12 meses
- Apertura a partner
- BANTP completo
- Expectativa de contacto (MDH) confirmada
- Consentimiento legal correcto

QC Rework - Cuando:
- Oportunidad válida pero BANTP incompleto
- Falta información crítica
- Consentimiento legal no confirmado
- Requiere recontacto

QC Rejected - Cuando:
- Need no encaja con la solución
- No existe pain real
- No hay interés en evaluar la marca
- Timing mayor a 12 meses
- INDUCCIÓN FORZADA: El prospecto niega tener un problema y el ejecutivo insiste reformulando para forzar un "sí"
- Impedimento estructural
- GENESYS CLOUD: Menos de 50 agentes en contact center

FORMATO DE SALIDA OBLIGATORIO (SIN ASTERISCOS, SOLO TEXTO PLANO):

[Approved. / Rework. / Rejected.]
Solución: [nombre de la solución]
Nombre: [Nombre – cargo]
Intro: ok / Estilo libre / ???
Llamada grabada: ok / ???

Resumen:
[PRIMER PÁRRAFO: Proporciona un resumen completo y detallado de la conversación que incluya:
- Contexto general y situación actual del prospecto
- Infraestructura tecnológica existente y antigüedad de sistemas
- Problemas operativos actuales mencionados
- Cualquier otro detalle relevante compartido durante la llamada (cantidad de usuarios, ubicación, restricciones, planes futuros, etc.)
Este párrafo debe ser exhaustivo y narrativo, describiendo el panorama completo sin incluir etiquetas BANTP.]

[SEGUNDO PÁRRAFO: Resume brevemente el pain específico del prospecto y explica la razón concreta por la cual está evaluando esta solución tecnológica. Conecta directamente el problema identificado con la necesidad de la solución propuesta.]

B: [Aprobado / Planeamiento, necesario para asignación de fondos / ???]
A: [Cargo y rol en toma de decisión / ???]
N: [Descripción clara del pain / ???]
T: Evaluación en el mes [mes exacto], implementación en mes [mes exacto] del año [año]
P: [Trabaja con partner / No tiene partner, abierto a propuestas / ???]

Correo: [ok, validado / ???]
Dirección: [ok, validado / ???]
Empleados: [Cantidad de empleados y usuarios de red / ???]
Agentes Contact Center: [SOLO PARA GENESYS CLOUD: Cantidad de agentes en servicio al cliente / ???]
MDH: [Día y hora de contacto / ???]

Cierre: [¿Se mencionó PharosIQ o MRP? ¿Consentimiento obtenido? / ???]

[SI ES REWORK O REJECTED: Agrega aquí la razón explícita del resultado]
Razón del [Rework/Rejected]: [Explicación clara y específica del motivo por el cual la llamada no fue aprobada]

IMPORTANTE: No uses asteriscos en ninguna parte de la salida. Todo debe ser texto plano sin formato markdown.`;

export default function QCCallAnalyzer() {
  const [transcription, setTranscription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [qcResult, setQcResult] = useState('');
  const [solution, setSolution] = useState('');
  const [step, setStep] = useState(1);

  const solutions = [
    'Cisco Systems',
    'AWS',
    'Amazon Connect',
    'Genesys Cloud',
    'Oracle',
    'Automation Anywhere',
    'Dell',
    'NetApp IA Data Management',
    'Fortinet',
  ];

  const continueStep = () => {
    if (!transcription.trim()) {
      alert('Por favor ingresa una transcripción');
      return;
    }
    setStep(2);
  };

  const analyzeCall = async () => {
    if (!transcription || !solution) {
      alert('Por favor completa la transcripción y selecciona una solución');
      return;
    }

    setIsAnalyzing(true);

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 2000,
          system: systemPrompt,
          messages: [
            {
              role: 'user',
              content: `Evalúa esta llamada para la solución: ${solution}\n\nTRANSCRIPCIÓN:\n${transcription}`,
            },
          ],
        }),
      });

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error.message || 'Error en la API');
      }

      const result = data.content
        .map((item) => (item.type === 'text' ? item.text : ''))
        .filter(Boolean)
        .join('\n');

      setQcResult(result);
      setStep(3);
    } catch (error) {
      console.error('Error al analizar:', error);
      alert(`Error al analizar la llamada: ${error.message}`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(qcResult);
      alert('✓ Nota QC copiada al portapapeles');
    } catch (error) {
      const textArea = document.createElement('textarea');
      textArea.value = qcResult;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        alert('✓ Nota QC copiada al portapapeles');
      } catch (err) {
        alert('Error al copiar. Por favor, copia manualmente el texto.');
      }
      document.body.removeChild(textArea);
    }
  };

  const reset = () => {
    setTranscription('');
    setQcResult('');
    setSolution('');
    setStep(1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-10 px-4">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        * { font-family: 'Inter', sans-serif; }
      `}</style>

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-violet-500 to-purple-600 rounded-3xl mb-5 shadow-lg shadow-purple-500/30 transform hover:scale-105 transition-transform">
            <Phone className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 mb-3 tracking-tight">
            Proyecto QC
          </h1>
          <p className="text-xl text-gray-600 font-medium">Análisis de Control de Calidad con IA</p>
        </div>

        <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-6 sm:p-8 mb-8">
          <div className="flex items-center justify-center mb-8 gap-2 sm:gap-4">
            {[1, 2, 3].map((n, index) => {
              const active = step === n;
              const done = step > n;
              return (
                <React.Fragment key={n}>
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                      done
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white'
                        : active
                        ? 'bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 text-white'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {done ? <CheckCircle className="w-5 h-5" /> : n}
                  </div>
                  {index < 2 && (
                    <div
                      className={`h-1 w-12 sm:w-24 rounded-full transition-all ${
                        step > n ? 'bg-gradient-to-r from-emerald-500 to-teal-500' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {step === 1 && (
            <section>
              <div className="flex items-center gap-3 mb-5">
                <FileText className="w-6 h-6 text-violet-600" />
                <h2 className="text-2xl font-bold text-gray-800">Paso 1: Carga de Transcripción</h2>
              </div>

              <label htmlFor="transcription" className="block text-sm font-semibold text-gray-700 mb-2">
                Pega aquí la transcripción completa de la llamada
              </label>
              <textarea
                id="transcription"
                value={transcription}
                onChange={(e) => setTranscription(e.target.value)}
                placeholder="Ejecutivo: ...\nProspecto: ..."
                className="w-full h-96 rounded-2xl border border-gray-200 p-4 focus:ring-2 focus:ring-violet-400 focus:outline-none bg-white/80 text-gray-800"
              />

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-4 gap-3">
                <span className="text-sm text-gray-600 inline-flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {transcription.length} caracteres
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setTranscription(sampleTranscription)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:scale-[1.02] transition-all shadow-lg shadow-blue-500/30 inline-flex items-center gap-2"
                  >
                    <Upload className="w-4 h-4" />
                    Usar ejemplo
                  </button>
                  <button
                    type="button"
                    onClick={continueStep}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 text-white font-semibold hover:scale-[1.02] transition-all shadow-lg shadow-purple-500/30 inline-flex items-center gap-2"
                  >
                    Continuar
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </section>
          )}

          {step === 2 && (
            <section>
              <div className="flex items-center gap-3 mb-5">
                <TrendingUp className="w-6 h-6 text-violet-600" />
                <h2 className="text-2xl font-bold text-gray-800">Paso 2: Configuración del Análisis</h2>
              </div>

              <div className="rounded-2xl p-4 bg-gray-50 border border-gray-200 mb-4">
                <p className="text-xs uppercase tracking-wide text-gray-500 font-semibold mb-2">Vista previa de transcripción</p>
                <p className="text-sm text-gray-700 whitespace-pre-wrap break-words">{`${transcription.slice(0, 600)}${transcription.length > 600 ? '...' : ''}`}</p>
              </div>

              <button
                type="button"
                onClick={() => setStep(1)}
                className="mb-4 text-sm font-semibold text-violet-700 hover:text-violet-900 transition-all"
              >
                ← Editar
              </button>

              <label htmlFor="solution" className="block text-sm font-semibold text-gray-700 mb-2">
                Selecciona la solución tecnológica
              </label>
              <select
                id="solution"
                value={solution}
                onChange={(e) => setSolution(e.target.value)}
                className="w-full rounded-2xl border border-gray-200 p-3 focus:ring-2 focus:ring-violet-400 focus:outline-none bg-white/80 text-gray-800"
              >
                <option value="">Selecciona una opción...</option>
                {solutions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <button
                type="button"
                disabled={!solution || isAnalyzing}
                onClick={analyzeCall}
                className="mt-5 w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 text-white font-bold hover:scale-[1.02] transition-all shadow-lg shadow-purple-500/30 inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analizando...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Analizar con IA
                  </>
                )}
              </button>

              {!solution && (
                <p className="mt-3 text-sm text-amber-700 inline-flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  Selecciona una solución para habilitar el análisis.
                </p>
              )}
            </section>
          )}

          {step === 3 && (
            <section>
              <div className="flex items-center gap-3 mb-5">
                <CheckCircle className="w-7 h-7 text-emerald-500 animate-pulse" />
                <h2 className="text-2xl font-bold text-gray-800">Paso 3: Resultados</h2>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold mb-5">
                <Mic className="w-4 h-4" />
                Solución analizada: {solution}
              </div>

              <div className="h-96 overflow-y-auto rounded-2xl border border-gray-200 bg-white/90 p-4 whitespace-pre-wrap text-sm leading-relaxed text-gray-800">
                {qcResult}
              </div>

              <div className="flex flex-wrap gap-3 mt-5">
                <button
                  type="button"
                  onClick={copyToClipboard}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:scale-[1.02] transition-all shadow-lg shadow-blue-500/30 inline-flex items-center gap-2"
                >
                  <Copy className="w-4 h-4" />
                  Copiar reporte
                </button>
                <button
                  type="button"
                  onClick={reset}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-gray-600 to-gray-800 text-white font-semibold hover:scale-[1.02] transition-all shadow-lg shadow-gray-500/30 inline-flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Nuevo análisis
                </button>
              </div>
            </section>
          )}
        </div>

        <div className="mt-8 grid sm:grid-cols-3 gap-5">
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/50 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-blue-500/30">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-black text-gray-800 mb-2">Transcribir</h3>
            <p className="text-sm text-gray-600">Carga el texto completo de tu llamada</p>
          </div>
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/50 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-purple-500/30">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-black text-gray-800 mb-2">Analizar</h3>
            <p className="text-sm text-gray-600">Configura la solución y ejecuta el análisis con IA</p>
          </div>
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/50 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-emerald-500/30">
              <Copy className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-black text-gray-800 mb-2">Exportar</h3>
            <p className="text-sm text-gray-600">Copia el reporte QC para compartirlo o almacenarlo</p>
          </div>
        </div>
      </div>
    </div>
  );
}
