import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, ArrowRight } from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';

interface BoardMemberDetails {
  id: string;
  role: string;
  name: string;
  functions: string[];
  education?: string[];
}

export const AsociacionView: React.FC = () => {
  const { navigateTo } = useAccessibility();
  const [activeTab, setActiveTab] = useState<'junta' | 'documentos'>('junta');
  const [expandedMemberId, setExpandedMemberId] = useState<string | null>(null);

  const toggleMember = (id: string) => {
    setExpandedMemberId((prev) => (prev === id ? null : id));
  };

  const boardMembers: BoardMemberDetails[] = [
    {
      id: 'presidenta',
      role: 'PRESIDENTA',
      name: 'Inmaculada Checa Lorente',
      functions: ['Representación institucional de NutriDiversa.'],
      education: [
        'Licenciada en Derecho',
        'Graduada en Nutrición Humana y Dietética',
        'Máster Universitario en Condicionantes Genéticos, Nutricionales y Ambientales del Crecimiento y Desarrollo (Nutrenvigen G+D Factors)',
      ],
    },
    {
      id: 'secretaria',
      role: 'SECRETARIA',
      name: 'Silvia Andrea Costa Méndez',
      functions: [
        'Redacta y firma las actas de la Junta Directiva y de la Asamblea General.',
        'Tramita las convocatorias y expide certificaciones.',
        'Custodia la documentación y mantiene al día los registros de la asociación.',
      ],
      education: ['Técnico Superior en Educación Infantil'],
    },
    {
      id: 'tesorero',
      role: 'TESORERO',
      name: 'César Hernández Moreno',
      functions: [
        'Responsable del seguimiento económico de la asociación, incluidos sus ingresos y gastos.',
        'Organiza los justificantes de ingresos y gastos.',
        'Prepara la información económica para la Junta Directiva.',
        'Gestiona la página web de NutriDiversa.',
        'Publica y actualiza los contenidos de la web.',
      ],
    },
    {
      id: 'vocal-podcast',
      role: 'VOCAL',
      name: 'Almudena Gómez de Cadiñanos Sastre',
      functions: [
        'Responsable de los contenidos divulgativos del pódcast de NutriDiversa.',
        'Participa con voz y voto en las decisiones de la Junta y colabora en la puesta en práctica de sus acuerdos.',
      ],
      education: [
        'Graduada en Nutrición Humana y Dietética',
        'Máster en Nutrición, Medicina y Salud Hormonal en la Mujer',
      ],
    },
    {
      id: 'vocal-redes',
      role: 'VOCAL',
      name: 'Victoria Muñoz Bañón',
      functions: [
        'Responsable de los contenidos divulgativos de las redes sociales de NutriDiversa.',
        'Participa con voz y voto en las decisiones de la Junta y colabora en la puesta en práctica de sus acuerdos.',
      ],
      education: [
        'Graduada en Nutrición Humana y Dietética',
        'Máster en Alimentación en la Actividad Física y el Deporte',
      ],
    },
  ];

  return (
    <div className="w-full flex flex-col justify-between py-5 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-4">
      {/* Encabezado y pestañas */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1D3532]/15 pb-4">
        <div className="space-y-1.5 max-w-3xl">
          <p className="uppercase tracking-[0.08em] text-xs font-bold text-[#A94F1D]">
            Conócenos · Gobernanza y transparencia
          </p>
          <h1 className="text-[clamp(1.65rem,4vw,2.5rem)] font-bold text-[#1D3532] leading-tight">
            Asociación NutriDiversa
          </h1>
          <p className="text-base text-[#20282E] leading-relaxed max-w-[65ch]">
            Entidad estatal sin ánimo de lucro inscrita en el Registro Nacional de Asociaciones (RNA nº 632919) con NIF G22670707 y sede en Alicante.
          </p>
        </div>

        {/* Pestañas de alternancia (full width en móvil) */}
        <div
          className="flex items-center gap-2 bg-[#E5EEE4] p-1.5 rounded-xl border border-[#1D3532]/15 w-full sm:w-auto shrink-0"
          role="tablist"
          aria-label="Secciones de Conócenos"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'junta'}
            aria-controls="panel-junta"
            onClick={() => setActiveTab('junta')}
            className={`flex-1 sm:flex-initial min-h-[44px] px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all focus:outline-none focus:ring-2 focus:ring-[#1D3532] text-center ${
              activeTab === 'junta'
                ? 'bg-[#1D3532] text-white shadow-xs'
                : 'text-[#1D3532] hover:bg-white/60'
            }`}
          >
            Junta Directiva
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'documentos'}
            aria-controls="panel-documentos"
            onClick={() => setActiveTab('documentos')}
            className={`flex-1 sm:flex-initial min-h-[44px] px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all focus:outline-none focus:ring-2 focus:ring-[#1D3532] text-center ${
              activeTab === 'documentos'
                ? 'bg-[#1D3532] text-white shadow-xs'
                : 'text-[#1D3532] hover:bg-white/60'
            }`}
          >
            Estatutos y Documentos
          </button>
        </div>
      </div>

      {/* Bloques Misión y Visión (visibles en ambas pestañas) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Misión (Fondo #F6F8F2) */}
        <div className="bg-[#F6F8F2] rounded-2xl border border-[#1D3532]/20 p-4 sm:p-5 space-y-2 shadow-2xs">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#A94F1D]">
            Nuestra misión
          </h2>
          <p className="text-xs sm:text-sm text-[#20282E] leading-relaxed">
            Contribuir a mejorar la alimentación, la nutrición y la salud de las personas con
            discapacidad, las personas autistas, las afectadas por enfermedades raras y las que se
            encuentran en situación de dependencia, mediante iniciativas basadas en la evidencia
            científica y orientadas por un enfoque de nutrición inclusiva, teniendo en cuenta también
            el bienestar de sus familias y personas cuidadoras.
          </p>
        </div>

        {/* Visión (Fondo #E5EEE4) */}
        <div className="bg-[#E5EEE4] rounded-2xl border border-[#1D3532]/20 p-4 sm:p-5 space-y-2 shadow-2xs">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#1D3532]">
            Nuestra visión
          </h2>
          <p className="text-xs sm:text-sm text-[#20282E] leading-relaxed">
            Conseguir que la alimentación y la nutrición inclusivas formen parte habitual de la
            promoción de la salud en el ámbito de la discapacidad, el autismo, las enfermedades
            raras y las situaciones de dependencia, facilitando el acceso a una alimentación
            adecuada en condiciones de igualdad y con los apoyos necesarios.
          </p>
        </div>
      </div>

      {/* Contenido según pestaña activa (flujo vertical natural sin scroll interno) */}
      <div className="w-full">
        {activeTab === 'junta' ? (
          <div id="panel-junta" role="tabpanel" className="space-y-4">
            {/* Franja de presentación en verde salvia medio (#587667) y texto blanco */}
            <div className="bg-[#587667] text-white p-3.5 sm:p-4 rounded-xl shadow-2xs text-xs sm:text-sm leading-relaxed">
              En NutriDiversa queremos que las personas asociadas, las familias y las entidades
              conozcan nuestra trayectoria y a quienes formamos parte de la Junta Directiva.
            </div>

            {/* Acordeón de las 5 fichas (en fila grid-cols-5 en escritorio, 1 col en móvil) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-start">
              {boardMembers.map((m) => {
                const isExpanded = expandedMemberId === m.id;
                return (
                  <div
                    key={m.id}
                    className="bg-white rounded-xl border border-[#1D3532]/20 p-3.5 space-y-2 shadow-2xs transition-all hover:border-[#1D3532]"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#A94F1D] block">
                      {m.role}
                    </span>

                    {/* Botón interactivo para desplegar */}
                    <button
                      type="button"
                      onClick={() => toggleMember(m.id)}
                      aria-expanded={isExpanded}
                      aria-controls={`details-${m.id}`}
                      className="w-full flex items-center justify-between text-left font-bold text-sm text-[#1D3532] hover:text-[#A94F1D] focus:outline-none focus:ring-1 focus:ring-[#1D3532] rounded group"
                    >
                      <span>{m.name}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-[#A94F1D] shrink-0 ml-1" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#1D3532]/70 group-hover:text-[#A94F1D] shrink-0 ml-1" />
                      )}
                    </button>

                    {/* Contenido desplegable (funciones y formación) */}
                    {isExpanded && (
                      <div
                        id={`details-${m.id}`}
                        className="pt-2 border-t border-[#1D3532]/10 space-y-2 text-xs text-[#20282E]"
                      >
                        <div>
                          <strong className="block text-[#1D3532] mb-0.5">Funciones:</strong>
                          <ul className="list-disc list-inside space-y-1 text-[11px] leading-relaxed">
                            {m.functions.map((f, fIdx) => (
                              <li key={fIdx}>{f}</li>
                            ))}
                          </ul>
                        </div>

                        {m.education && m.education.length > 0 && (
                          <div className="pt-1 border-t border-[#1D3532]/5">
                            <strong className="block text-[#1D3532] mb-0.5">Formación:</strong>
                            <div className="space-y-1 text-[11px] text-[#20282E]/90 leading-snug">
                              {m.education.map((edu, eIdx) => (
                                <p key={eIdx}>{edu}</p>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div id="panel-documentos" role="tabpanel" className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Tarjeta 1: Estatutos de NutriDiversa */}
            <div className="bg-white rounded-xl border border-[#1D3532]/20 p-5 space-y-2.5 shadow-2xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#A94F1D] block">
                NORMATIVA INTERNA
              </span>
              <h3 className="text-base font-bold text-[#1D3532]">
                Estatutos de NutriDiversa
              </h3>
              <p className="text-xs text-[#20282E] leading-relaxed">
                Copia para consulta pendiente de incorporar
              </p>
            </div>

            {/* Tarjeta 2: Resolución de Inscripción */}
            <div className="bg-white rounded-xl border border-[#1D3532]/20 p-5 space-y-2.5 shadow-2xs flex flex-col justify-between">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#A94F1D] block">
                  REGISTRO OFICIAL
                </span>
                <h3 className="text-base font-bold text-[#1D3532]">
                  Resolución de Inscripción en el Registro Nacional de Asociaciones
                </h3>
                <p className="text-xs text-[#20282E] leading-relaxed">
                  Inscrita en el Registro Nacional de Asociaciones: Grupo 1, Sección 1, Número Nacional 632919.
                </p>
              </div>
              <div className="pt-2">
                <a
                  href="/transparencia"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/transparencia');
                  }}
                  className="inline-flex items-center text-xs font-bold text-[#1D3532] hover:text-[#A94F1D] underline"
                >
                  Ver en Transparencia <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Franja inferior institucional */}
      <div className="pt-2 border-t border-[#1D3532]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <p className="text-[#20282E]">
          Sede social en Alicante ·{' '}
          <a href="mailto:info@nutridiversa.org" className="underline font-bold text-[#1D3532]">
            info@nutridiversa.org
          </a>
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="/contacto?motivo=socio"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/contacto?motivo=socio');
            }}
            className="inline-flex items-center min-h-[44px] font-bold text-[#A94F1D] underline hover:no-underline focus:outline-none focus:ring-2 focus:ring-[#A94F1D] rounded px-1"
          >
            Solicitar alta de persona asociada →
          </a>
          <a
            href="/contacto?motivo=colaboracion"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/contacto?motivo=colaboracion');
            }}
            className="inline-flex items-center min-h-[44px] font-bold text-[#A94F1D] underline hover:no-underline focus:outline-none focus:ring-2 focus:ring-[#A94F1D] rounded px-1"
          >
            Proponer una colaboración →
          </a>
        </div>
      </div>
    </div>
  );
};
