import React, { useState } from 'react';
import { BookOpen, ExternalLink, ShieldAlert, Sparkles, Filter } from 'lucide-react';
import { LIBRARY_CATEGORIES, LIBRARY_RESOURCES } from '../../data/associationData';

export const GuiasView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('todas');

  const filteredResources =
    selectedCategory === 'todas'
      ? LIBRARY_RESOURCES
      : LIBRARY_RESOURCES.filter((r) => r.category === selectedCategory);

  return (
    <div className="w-full h-full flex flex-col justify-between py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-4">
      {/* Cabecera y filtros compactos */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1D3532]/15 pb-4">
        <div className="space-y-1.5 max-w-2xl">
          <p className="uppercase tracking-[0.08em] text-xs font-bold text-[#A94F1D]">
            Biblioteca NutriDiversa
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1D3532] leading-tight">
            Recursos y guías fiables de organismos oficiales
          </h1>
          <p className="text-xs sm:text-sm text-[#20282E] leading-relaxed">
            10 recursos oficiales y rigurosos seleccionados para familias, personas cuidadoras y profesionales.
          </p>
        </div>

        {/* Pestañas de categorías con scroll horizontal suave solo si es necesario */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1 max-w-full">
          <button
            type="button"
            onClick={() => setSelectedCategory('todas')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-colors ${
              selectedCategory === 'todas'
                ? 'bg-[#1D3532] text-white shadow-xs'
                : 'bg-white border border-[#1D3532]/20 text-[#1D3532] hover:bg-[#EAF5EF]'
            }`}
          >
            Todas ({LIBRARY_RESOURCES.length})
          </button>
          {LIBRARY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-[#1D3532] text-white shadow-xs'
                  : 'bg-white border border-[#1D3532]/20 text-[#1D3532] hover:bg-[#EAF5EF]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* Cuadrícula adaptable que contiene las fichas sin que desborde la pantalla */}
      <div className="flex-grow overflow-y-auto pr-1 max-h-[56vh] sm:max-h-[60vh]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredResources.map((res) => (
            <div
              key={res.id}
              className="bg-white rounded-xl border border-[#1D3532]/20 p-4 space-y-2.5 flex flex-col justify-between shadow-2xs hover:border-[#D96820] transition-colors"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#A94F1D] truncate">
                    {res.author}
                  </span>
                  <span className="text-[11px] text-[#20282E]/70 shrink-0 font-medium">{res.year}</span>
                </div>
                <h2 className="text-sm sm:text-base font-bold text-[#1D3532] leading-snug line-clamp-2">
                  {res.title}
                </h2>
                <p className="text-xs text-[#20282E] leading-relaxed line-clamp-2">
                  {res.description}
                </p>
              </div>

              <div className="pt-1 flex items-center justify-between border-t border-[#1D3532]/10 text-xs">
                <span className="text-[11px] font-medium text-[#1D3532] bg-[#EAF5EF] px-2 py-0.5 rounded-md">
                  {res.scope}
                </span>
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center font-bold text-[#A94F1D] hover:underline"
                >
                  Abrir <ExternalLink className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Banner de rigor y aviso */}
      <div className="bg-[#EAF5EF] rounded-xl border border-[#1D3532]/20 p-3 flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-[#D96820] shrink-0" aria-hidden="true" />
          <p className="text-[#20282E]">
            Material con fines divulgativos y formativos. No sustituye la valoración clínica individual.
          </p>
        </div>
        <p className="font-bold text-[#1D3532] shrink-0 hidden sm:block">
          Revisión técnica: 22/11/2026
        </p>
      </div>
    </div>
  );
};
