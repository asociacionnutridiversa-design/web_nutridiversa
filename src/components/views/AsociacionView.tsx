import React, { useState } from 'react';
import { Landmark, Users, FileText, ExternalLink, ShieldCheck } from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { BOARD_MEMBERS, OFFICIAL_DOCUMENTS, INSTITUTIONAL_DATA } from '../../data/associationData';

export const AsociacionView: React.FC = () => {
  const { navigateTo } = useAccessibility();
  const [activeTab, setActiveTab] = useState<'junta' | 'documentos'>('junta');

  return (
    <div className="w-full h-full flex flex-col justify-between py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-4">
      {/* Cabecera */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1D3532]/15 pb-4">
        <div className="space-y-1.5 max-w-3xl">
          <p className="uppercase tracking-[0.08em] text-xs font-bold text-[#A94F1D]">
            Conócenos · Gobernanza y Transparencia
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1D3532] leading-tight">
            Asociación NutriDiversa
          </h1>
          <p className="text-xs sm:text-sm text-[#20282E] leading-relaxed">
            Entidad estatal sin ánimo de lucro inscrita en el Registro Nacional de Asociaciones (RNA nº 632919) con NIF G22670707 y sede en Alicante.
          </p>
        </div>

        {/* Pestañas de alternancia */}
        <div className="flex items-center gap-2 bg-[#EAF5EF] p-1.5 rounded-xl border border-[#1D3532]/15 shrink-0" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'junta'}
            onClick={() => setActiveTab('junta')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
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
            onClick={() => setActiveTab('documentos')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'documentos'
                ? 'bg-[#1D3532] text-white shadow-xs'
                : 'text-[#1D3532] hover:bg-white/60'
            }`}
          >
            Estatutos y Documentos
          </button>
        </div>
      </div>

      {/* Contenido en cuadrícula compacta */}
      <div className="flex-grow flex items-center">
        {activeTab === 'junta' ? (
          <div className="w-full space-y-4">
            <p className="text-xs sm:text-sm text-[#20282E] bg-white p-3 rounded-xl border border-[#1D3532]/15">
              En NutriDiversa queremos que las personas asociadas, las familias y las entidades
              conozcan con total transparencia a quienes formamos su Junta Directiva. Todos los
              cargos son no remunerados y se desempeñan de forma altruista.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {BOARD_MEMBERS.map((m) => (
                <div
                  key={m.id}
                  className="bg-white rounded-xl border border-[#1D3532]/20 p-4 space-y-2 shadow-2xs hover:border-[#A94F1D] transition-colors"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#A94F1D]">
                    {m.role}
                  </span>
                  <h2 className="text-sm sm:text-base font-bold text-[#1D3532] leading-snug">
                    {m.name}
                  </h2>
                  <p className="text-xs text-[#20282E] leading-relaxed line-clamp-3">
                    {m.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
            {OFFICIAL_DOCUMENTS.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-xl border border-[#1D3532]/20 p-5 space-y-3 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#A94F1D]">
                    {doc.badge}
                  </span>
                  <span className="text-[11px] text-[#20282E]/70 font-semibold">{doc.date}</span>
                </div>
                <h2 className="text-base font-bold text-[#1D3532]">{doc.title}</h2>
                <p className="text-xs sm:text-sm text-[#20282E] leading-relaxed">
                  {doc.description}
                </p>
                <div className="pt-2">
                  <a
                    href={doc.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-xs font-bold text-[#1D3532] hover:text-[#A94F1D] underline"
                  >
                    Consultar documento oficial <ExternalLink className="w-3.5 h-3.5 ml-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pie institucional */}
      <div className="pt-2 border-t border-[#1D3532]/15 flex flex-wrap items-center justify-between gap-3 text-xs">
        <p className="text-[#20282E]">
          Sede social en Alicante · Contacto institucional:{' '}
          <a href="mailto:info@nutridiversa.org" className="underline font-bold text-[#1D3532]">
            info@nutridiversa.org
          </a>
        </p>
        <button
          onClick={() => navigateTo('/contacto?perfil=socio')}
          className="font-bold text-[#A94F1D] hover:underline"
        >
          Solicitar alta de persona asociada →
        </button>
      </div>
    </div>
  );
};
