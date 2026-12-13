import React, { useState } from 'react';
import {
  BookOpen,
  MessageSquareHeart,
  GraduationCap,
  Handshake,
  Accessibility,
  Sparkles,
  HeartHandshake,
  Users,
  CheckCircle2,
} from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { WHAT_WE_DO_LINES, NATIONAL_ACTION_SCOPES } from '../../data/associationData';

export const QueHacemosView: React.FC = () => {
  const { navigateTo } = useAccessibility();
  const [selectedTab, setSelectedTab] = useState<'lineas' | 'alcance'>('lineas');

  const lineIcons = [
    <BookOpen key="info" className="w-5 h-5 text-[#D96820]" aria-hidden="true" />,
    <MessageSquareHeart key="escucha" className="w-5 h-5 text-[#D96820]" aria-hidden="true" />,
    <GraduationCap key="edu" className="w-5 h-5 text-[#D96820]" aria-hidden="true" />,
    <Handshake key="entidades" className="w-5 h-5 text-[#D96820]" aria-hidden="true" />,
  ];

  const scopeIcons = [
    <Accessibility key="disc" className="w-5 h-5 text-[#1D3532]" aria-hidden="true" />,
    <Sparkles key="tea" className="w-5 h-5 text-[#1D3532]" aria-hidden="true" />,
    <HeartHandshake key="raras" className="w-5 h-5 text-[#1D3532]" aria-hidden="true" />,
    <Users key="familias" className="w-5 h-5 text-[#1D3532]" aria-hidden="true" />,
  ];

  return (
    <div className="w-full h-full flex flex-col justify-between py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-5">
      {/* Cabecera compacta */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1D3532]/15 pb-4">
        <div className="space-y-1.5 max-w-2xl">
          <p className="uppercase tracking-[0.08em] text-xs font-bold text-[#A94F1D]">
            Qué hacemos · Vocación estatal e inclusiva
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1D3532] leading-tight">
            Trabajamos para que la información alimentaria sea comprensible y útil
          </h1>
          <p className="text-xs sm:text-sm text-[#20282E] leading-relaxed">
            Impulsamos líneas de información alimentaria accesible y participativa en toda España,
            acompañando a familias y organizaciones con rigor y transparencia.
          </p>
        </div>

        {/* Selector de pestañas internas */}
        <div className="flex items-center gap-2 bg-[#EAF5EF] p-1.5 rounded-xl border border-[#1D3532]/15 shrink-0" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={selectedTab === 'lineas'}
            onClick={() => setSelectedTab('lineas')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
              selectedTab === 'lineas'
                ? 'bg-[#1D3532] text-white shadow-xs'
                : 'text-[#1D3532] hover:bg-white/60'
            }`}
          >
            4 Líneas de actuación
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={selectedTab === 'alcance'}
            onClick={() => setSelectedTab('alcance')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
              selectedTab === 'alcance'
                ? 'bg-[#1D3532] text-white shadow-xs'
                : 'text-[#1D3532] hover:bg-white/60'
            }`}
          >
            Ámbitos de atención
          </button>
        </div>
      </div>

      {/* Contenido en cuadrícula que no desborda */}
      <div className="flex-grow flex items-center">
        {selectedTab === 'lineas' ? (
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WHAT_WE_DO_LINES.map((line, idx) => (
              <div
                key={line.id}
                className="bg-white rounded-2xl border border-[#1D3532]/20 p-5 space-y-3 flex flex-col justify-between shadow-2xs hover:border-[#D96820] transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#EAF5EF] flex items-center justify-center">
                    {lineIcons[idx]}
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-[#1D3532] leading-snug">
                    {line.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#20282E] leading-relaxed">
                    {line.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {NATIONAL_ACTION_SCOPES.map((scope, idx) => (
              <div
                key={scope.title}
                className="bg-white rounded-2xl border border-[#1D3532]/20 p-5 space-y-3 flex flex-col justify-between shadow-2xs hover:border-[#1D3532] transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#EAF5EF] flex items-center justify-center">
                    {scopeIcons[idx]}
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-[#1D3532] leading-snug">
                    {scope.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#20282E] leading-relaxed">
                    {scope.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pie de acción rápido */}
      <div className="pt-2 border-t border-[#1D3532]/15 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
        <p className="text-[#20282E]">
          Asociación sin ánimo de lucro inscrita en el Registro Nacional de Asociaciones (RNA nº 632919).
        </p>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigateTo('/proyecto')}
            className="font-bold text-[#A94F1D] hover:underline"
          >
            Ver proyecto piloto →
          </button>
          <button
            onClick={() => navigateTo('/participa')}
            className="font-bold text-[#1D3532] hover:underline"
          >
            NutriDiversa te escucha →
          </button>
        </div>
      </div>
    </div>
  );
};
