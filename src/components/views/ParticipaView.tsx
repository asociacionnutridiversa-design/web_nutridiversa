import React from 'react';
import { Heart, Users, Building2, MessageSquareHeart, ArrowRight } from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';

export const ParticipaView: React.FC = () => {
  const { navigateTo } = useAccessibility();

  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    navigateTo(path);
  };

  return (
    <div className="w-full flex flex-col justify-between py-5 sm:py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
      {/* Encabezado */}
      <div className="border-b border-[#1D3532]/15 pb-4 space-y-1.5 max-w-3xl">
        <h1 className="text-[clamp(1.65rem,4vw,2.5rem)] font-bold text-[#1D3532] leading-tight">
          Participa y colabora
        </h1>
        <p className="text-xl sm:text-2xl font-bold text-[#A94F1D]">
          ¡Te estamos esperando!
        </p>
      </div>

      {/* Contenedor con flujo vertical natural sin scroll interno */}
      <div className="w-full space-y-6">
        {/* 1. Tres tarjetas de colaboración */}
        <section
          id="colabora"
          aria-label="Vías de participación y colaboración"
          className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch scroll-mt-20"
        >
          {/* Tarjeta 1: Quiero ayudar */}
          <article className="bg-white rounded-2xl border border-[#1D3532]/20 p-5 sm:p-6 flex flex-col justify-between space-y-4 shadow-2xs hover:border-[#1D3532] transition-colors">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#EAF5EF] flex items-center justify-center text-[#1D3532]">
                <Heart className="w-5 h-5 text-[#A94F1D]" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-[#1D3532] leading-snug">
                Quiero ayudar
              </h2>
              <p className="text-sm text-[#20282E] leading-relaxed">
                Cuéntanos cómo te gustaría participar en NutriDiversa o qué podrías aportar a la asociación.
              </p>
            </div>
            <div className="pt-2">
              <a
                href="/contacto?motivo=ayudar"
                onClick={(e) => handleNav(e, '/contacto?motivo=ayudar')}
                className="inline-flex items-center justify-center w-full min-h-[46px] px-5 py-2.5 rounded-xl border border-[#1D3532]/30 bg-white text-[#1D3532] hover:bg-[#EAF5EF] font-bold text-sm transition-colors text-center focus:outline-none focus:ring-2 focus:ring-[#1D3532]"
              >
                Quiero ayudar
              </a>
            </div>
          </article>

          {/* Tarjeta 2 (Central - DESTACADA): Quiero ser socio */}
          <article className="bg-[#E5EEE4] rounded-2xl border-2 border-[#1D3532] p-5 sm:p-6 flex flex-col justify-between space-y-4 shadow-sm relative">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center text-[#1D3532] shadow-2xs">
                <Users className="w-5 h-5 text-[#1D3532]" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-[#1D3532] leading-snug">
                Quiero ser socio
              </h2>
              <p className="text-sm sm:text-base text-[#20282E] leading-relaxed">
                Forma parte de NutriDiversa. Podrás participar en la Asamblea General, aportar ideas
                y contribuir a las decisiones de la asociación. Tu cuota nos ayuda a seguir
                preparando recursos sobre alimentación y nutrición para más personas y familias.
              </p>
            </div>
            <div className="pt-2">
              <a
                href="/contacto?motivo=socio"
                onClick={(e) => handleNav(e, '/contacto?motivo=socio')}
                className="inline-flex items-center justify-center w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-[#1D3532] hover:bg-[#A94F1D] text-white font-bold text-sm transition-colors text-center shadow-xs focus:outline-none focus:ring-2 focus:ring-[#1D3532]"
              >
                Quiero ser socio
              </a>
            </div>
          </article>

          {/* Tarjeta 3: Represento a una entidad o quiero proponer una actividad */}
          <article className="bg-white rounded-2xl border border-[#1D3532]/20 p-5 sm:p-6 flex flex-col justify-between space-y-4 shadow-2xs hover:border-[#1D3532] transition-colors">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#EAF5EF] flex items-center justify-center text-[#1D3532]">
                <Building2 className="w-5 h-5 text-[#1D3532]" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-[#1D3532] leading-snug">
                Represento a una entidad o quiero proponer una actividad
              </h2>
              <p className="text-sm text-[#20282E] leading-relaxed">
                Si quieres acercar información sobre alimentación y nutrición a más personas y familias, cuéntanos qué colaboración tienes en mente.
              </p>
            </div>
            <div className="pt-2">
              <a
                href="/contacto?motivo=colaboracion"
                onClick={(e) => handleNav(e, '/contacto?motivo=colaboracion')}
                className="inline-flex items-center justify-center w-full min-h-[46px] px-5 py-2.5 rounded-xl border border-[#1D3532]/30 bg-white text-[#1D3532] hover:bg-[#EAF5EF] font-bold text-sm transition-colors text-center focus:outline-none focus:ring-2 focus:ring-[#1D3532]"
              >
                Proponer una colaboración
              </a>
            </div>
          </article>
        </section>

        {/* 3. Tarjeta «NutriDiversa te escucha» */}
        <section
          aria-labelledby="te-escucha-heading"
          className="bg-[#E5EEE4] rounded-2xl border border-[#1D3532]/20 p-5 sm:p-7 shadow-2xs"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Texto y llamada a la acción */}
            <div className="md:col-span-8 space-y-3">
              <div className="flex items-center gap-2 text-[#A94F1D]">
                <MessageSquareHeart className="w-5 h-5" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Participación y escucha activa
                </span>
              </div>
              <h2 id="te-escucha-heading" className="text-xl sm:text-2xl font-bold text-[#1D3532]">
                NutriDiversa te escucha
              </h2>
              <p className="text-sm sm:text-base text-[#20282E] leading-relaxed max-w-2xl">
                ¿Qué dudas sobre alimentación aparecen en tu día a día? Queremos conocer qué temas te
                interesan para preparar recursos y actividades informativas.
              </p>
              <div className="pt-2">
                <a
                  href="/nutridiversa-te-escucha"
                  onClick={(e) => handleNav(e, '/nutridiversa-te-escucha')}
                  className="inline-flex items-center justify-center min-h-[46px] px-6 py-2.5 rounded-xl bg-[#A94F1D] hover:bg-[#1D3532] text-white font-bold text-sm sm:text-base transition-colors shadow-xs focus:outline-none focus:ring-2 focus:ring-[#1D3532]"
                >
                  <span>Responder a tres preguntas sobre alimentación</span>
                  <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Fotografía a la derecha en tamaño más pequeño */}
            <div className="md:col-span-4 flex justify-center">
              <div className="rounded-2xl overflow-hidden border border-[#1D3532]/15 shadow-sm bg-white w-full max-w-[280px] h-40 sm:h-44">
                <img
                  src="/images/escucha.webp"
                  alt="Un grupo de madres y padres conversan en círculo en una sala luminosa de la asociación, mientras una profesional escucha y toma notas en una libreta"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Pie informativo de la sección */}
      <div className="pt-2 border-t border-[#1D3532]/15 flex flex-wrap items-center justify-between gap-3 text-xs text-[#20282E]">
        <span>NutriDiversa · Asociación estatal sin ánimo de lucro (RNA 632919)</span>
        <a
          href="/contacto"
          onClick={(e) => handleNav(e, '/contacto')}
          className="font-bold text-[#1D3532] hover:underline"
        >
          Formulario de contacto general →
        </a>
      </div>
    </div>
  );
};
