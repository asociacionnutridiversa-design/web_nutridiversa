import React, { useState } from 'react';
import {
  BookOpen,
  ExternalLink,
  ShieldAlert,
  HelpCircle,
  Clock,
  ArrowRight,
  Info,
  CheckCircle2,
} from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { LIBRARY_CATEGORIES, LIBRARY_RESOURCES } from '../../data/associationData';

export const GuiasView: React.FC = () => {
  const { navigateTo } = useAccessibility();
  const [selectedCategory, setSelectedCategory] = useState<string>('todas');
  const [showTechnicalRef, setShowTechnicalRef] = useState<boolean>(false);

  // Filtramos la ficha 6 (CEADAC) del listado para familias en la vista previa
  const visibleResources = LIBRARY_RESOURCES.filter(
    (r) => !r.isInternalTechnicalRef || showTechnicalRef
  );

  const filteredResources =
    selectedCategory === 'todas'
      ? visibleResources
      : visibleResources.filter((r) => r.categoryId === selectedCategory);

  return (
    <div className="w-full flex flex-col justify-between py-5 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-4">
      {/* Cabecera y filtros accesibles por teclado */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[#1D3532]/15 pb-3">
        <div className="space-y-1.5 max-w-2xl">
          <h1 className="text-[clamp(1.65rem,4vw,2.5rem)] font-bold text-[#1D3532] leading-tight">
            Biblioteca de NutriDiversa
          </h1>
          <p className="text-base text-[#20282E] leading-relaxed max-w-[65ch]">
            Encuentra guías y otros recursos sobre alimentación y nutrición. En cada ficha te contamos para quién es el recurso, qué encontrarás y por dónde empezar.
          </p>
        </div>

        {/* 6 Categorías exactas navegables por teclado y móvil con scroll horizontal suave sin desbordar */}
        <div className="w-full md:w-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 overflow-hidden">
          <nav
            aria-label="Filtro de categorías de la Biblioteca"
            className="flex items-center gap-1.5 overflow-x-auto py-1.5 max-w-full w-full scrollbar-thin"
          >
            <button
              type="button"
              aria-pressed={selectedCategory === 'todas'}
              onClick={() => setSelectedCategory('todas')}
              className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold shrink-0 transition-colors focus:outline-none focus:ring-2 focus:ring-[#1D3532] ${
                selectedCategory === 'todas'
                  ? 'bg-[#1D3532] text-white shadow-xs'
                  : 'bg-white border border-[#1D3532]/20 text-[#1D3532] hover:bg-[#EAF5EF]'
              }`}
            >
              Todas ({visibleResources.length})
            </button>
            {LIBRARY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                aria-pressed={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold shrink-0 transition-colors focus:outline-none focus:ring-2 focus:ring-[#1D3532] ${
                  selectedCategory === cat.id
                    ? 'bg-[#1D3532] text-white shadow-xs'
                    : 'bg-white border border-[#1D3532]/20 text-[#1D3532] hover:bg-[#EAF5EF]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Cuadrícula desplazable con las 10 fichas + tarjeta final */}
      <div className="flex-grow overflow-y-auto pr-1 max-h-[62vh]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredResources.map((res, index) => {
            const ordinal = index + 1;
            return (
              <article
                key={res.id}
                className={`bg-white rounded-2xl border p-4 sm:p-5 flex flex-col justify-between space-y-3 shadow-2xs transition-colors hover:border-[#1D3532] ${
                  res.pendingValidation
                    ? 'border-[#D96820]/50 bg-[#FFFDF9]'
                    : 'border-[#1D3532]/20'
                }`}
              >
                <div className="space-y-2.5">
                  {/* Categoría y número de ficha ajustado al listado visible */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#A94F1D] truncate">
                      {res.categoryName}
                    </span>
                    <span className="text-[11px] text-[#20282E]/70 shrink-0 font-medium bg-[#F7F3EB] px-2 py-0.5 rounded-md">
                      Ficha {ordinal} de {visibleResources.length}
                    </span>
                  </div>

                  {/* 1. Título */}
                  <h2 className="text-base sm:text-lg font-bold text-[#1D3532] leading-snug">
                    {res.title}
                  </h2>

                  {/* 2. Para quién */}
                  <p className="text-xs sm:text-[13px] text-[#20282E] leading-relaxed">
                    <strong className="text-[#1D3532]">Para quién —</strong> {res.targetAudience}
                  </p>

                  {/* 3. Resumen de NutriDiversa (antes de los enlaces) */}
                  <div className="bg-[#F7F3EB]/70 rounded-xl p-3 border border-[#1D3532]/10 space-y-1">
                    <p className="text-xs font-bold text-[#1D3532]">Resumen de NutriDiversa:</p>
                    <p className="text-xs sm:text-[13px] text-[#20282E] leading-relaxed">{res.summary}</p>
                  </div>

                  {/* 4. Por dónde empezar */}
                  <p className="text-xs sm:text-[13px] text-[#20282E] leading-relaxed">
                    <strong className="text-[#1D3532]">Por dónde empezar —</strong> {res.whereToStart}
                  </p>

                  {/* 5. Fuente y Última revisión editorial */}
                  <div className="text-[11px] text-[#20282E]/80 border-t border-[#1D3532]/10 pt-2 space-y-0.5">
                    <p>
                      <strong className="text-[#1D3532]">Fuente:</strong> {res.source}
                    </p>
                    {res.reviewDate && (
                      <p className="text-[10px] text-[#1D3532] font-semibold">
                        Última revisión editorial: {res.reviewDate}
                      </p>
                    )}
                  </div>
                </div>

                {/* 6. Enlaces descriptivos a publicaciones originales */}
                <div className="pt-2 border-t border-[#1D3532]/10 space-y-2">
                  {res.links.map((link, lIdx) => (
                    <a
                      key={lIdx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-between w-full min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-[#1D3532] ${
                        link.isPrimary
                          ? 'bg-[#1D3532] hover:bg-[#A94F1D] text-white'
                          : 'border border-[#1D3532] bg-white text-[#1D3532] hover:bg-[#F7F3EB]'
                      }`}
                    >
                      <span className="truncate mr-1">{link.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </article>
            );
          })}

          {/* Tarjeta al final de la Biblioteca */}
          <article
            aria-labelledby="feedback-card-heading"
            className="bg-[#EAF5EF] rounded-2xl border-2 border-dashed border-[#1D3532]/30 p-5 flex flex-col justify-between space-y-4 shadow-sm"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-6 h-6 text-[#A94F1D] shrink-0" aria-hidden="true" />
                <h2 id="feedback-card-heading" className="text-lg font-bold text-[#1D3532] leading-snug">
                  ¿Sobre qué te gustaría saber más?
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#20282E] leading-relaxed">
                ¿Hay algún tema de alimentación o nutrición que te gustaría encontrar en la Biblioteca?
                Tus respuestas nos ayudarán a elegir los temas de las próximas fichas.
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigateTo('/nutridiversa-te-escucha')}
                className="w-full inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-xl bg-[#A94F1D] hover:bg-[#1D3532] text-white font-bold text-xs sm:text-sm transition-colors shadow-xs focus:outline-none focus:ring-2 focus:ring-[#1D3532]"
              >
                <span>Responder a tres preguntas sobre alimentación</span>
                <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </div>

      {/* Barra de pie con aviso de licencia e información */}
      <div className="bg-white rounded-xl border border-[#1D3532]/15 p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
        <p className="text-[#20282E]">
          <strong className="text-[#1D3532]">Aviso de uso y licencias:</strong> Comprueba la licencia
          antes de reutilizar ilustraciones, tablas o fragmentos de los documentos enlazados.
        </p>
        <button
          type="button"
          onClick={() => navigateTo('/contacto')}
          className="font-bold text-[#A94F1D] hover:underline focus:outline-none focus:ring-2 focus:ring-[#1D3532] rounded px-1"
        >
          Proponer una ficha o recurso →
        </button>
      </div>
    </div>
  );
};
