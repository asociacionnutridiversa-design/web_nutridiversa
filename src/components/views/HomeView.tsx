import React from 'react';
import {
  ShieldCheck,
  Globe,
  MapPin,
  HeartHandshake,
  ArrowRight,
  MessageSquareHeart,
} from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { INSTITUTIONAL_DATA, TRUST_BAND_ITEMS } from '../../data/associationData';

export const HomeView: React.FC = () => {
  const { navigateTo } = useAccessibility();

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    navigateTo(path);
  };

  const trustIcons = [
    <ShieldCheck key="nat" className="w-5 h-5 text-[#1D3532] shrink-0" aria-hidden="true" />,
    <Globe key="alc" className="w-5 h-5 text-[#1D3532] shrink-0" aria-hidden="true" />,
    <MapPin key="sede" className="w-5 h-5 text-[#1D3532] shrink-0" aria-hidden="true" />,
    <HeartHandshake key="enf" className="w-5 h-5 text-[#1D3532] shrink-0" aria-hidden="true" />,
  ];

  return (
    <div className="w-full flex flex-col justify-between py-5 sm:py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
      {/* 2. Distribución general en escritorio: Dos columnas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center flex-grow">
        {/* 3. Columna izquierda — Texto y botones */}
        <div className="lg:col-span-6 space-y-4 sm:space-y-5">
          {/* Línea introductoria */}
          <p className="uppercase tracking-[0.08em] text-xs sm:text-sm font-bold text-[#A94F1D]">
            ASOCIACIÓN DE NUTRICIÓN INCLUSIVA Y DISCAPACIDAD
          </p>

          {/* Título principal de la página con fluid clamp */}
          <h1 className="text-[clamp(1.75rem,4.5vw,2.75rem)] font-bold text-[#1D3532] leading-[1.2]">
            Alimentación y nutrición accesibles
          </h1>

          {/* Párrafo de bienvenida */}
          <p className="text-base text-[#20282E] leading-relaxed max-w-[65ch]">
            Compartimos información y recursos sobre alimentación y nutrición para personas con
            discapacidad, personas autistas, personas con enfermedades raras o en situación de
            dependencia, sus familias y quienes las acompañan.
          </p>

          {/* Dos botones juntos: apilados verticalmente al 100% en móvil, fila en sm+ */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 w-full">
            <a
              href="/biblioteca"
              onClick={(e) => handleNav(e, '/biblioteca')}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-xl bg-[#1D3532] hover:bg-[#A94F1D] text-white font-bold text-base transition-colors shadow-sm text-center w-full sm:w-auto"
            >
              Ver la biblioteca
            </a>

            <a
              href="/participa#colabora"
              onClick={(e) => handleNav(e, '/participa#colabora')}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-xl border-2 border-[#1D3532] bg-[#F7F3EB] hover:bg-[#EAF5EF] text-[#1D3532] font-bold text-base transition-colors text-center w-full sm:w-auto"
            >
              Colabora
            </a>
          </div>
        </div>

        {/* 4. Columna derecha — Esquema de círculos + 5. Tarjeta del primer proyecto piloto */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center space-y-4 w-full">
          {/* Recuadro del esquema de círculos ampliado (elemento visual principal, responsive) */}
          <div className="w-full max-w-[540px] flex items-center justify-center">
            <img
              src={INSTITUTIONAL_DATA.heroDiagramUrl}
              alt="Esquema de la comunidad NutriDiversa: Personas con discapacidad, Familias, Personas cuidadoras y Entidades y profesionales en torno al logotipo central de la Asociación de Nutrición en la Discapacidad"
              className="w-full h-auto max-h-[300px] sm:max-h-[340px] object-contain mix-blend-multiply select-none"
            />
          </div>

          {/* 5. Tarjeta del primer proyecto piloto centrada debajo del esquema */}
          <aside
            aria-label="Primer proyecto piloto"
            className="w-full max-w-[460px] bg-[#FFF9F3] rounded-2xl border border-[#D96820]/30 shadow-2xs p-4 sm:p-5 space-y-2.5 transition-colors hover:border-[#D96820]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="uppercase tracking-[0.08em] text-xs lg:text-[0.6875rem] font-bold text-[#A94F1D]">
                PRIMER PROYECTO PILOTO
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#EAF5EF] text-[#1D3532] border border-[#1D3532]/20">
                En preparación
              </span>
            </div>

            <h2 className="text-lg lg:text-base font-bold text-[#1D3532] leading-snug">
              Alimentación y autismo en familias de menores y jóvenes de 6 a 17 años
            </h2>

            <div className="pt-1">
              <a
                href="/proyecto"
                onClick={(e) => handleNav(e, '/proyecto')}
                className="inline-flex items-center min-h-[44px] py-2 font-bold text-base lg:text-sm text-[#A94F1D] hover:text-[#1D3532] transition-colors group"
              >
                <span>Conocer el proyecto</span>
                <ArrowRight className="w-4 h-4 ml-1.5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </div>

      {/* 5b. Tarjeta «NutriDiversa te escucha» (entre presentación/proyecto piloto y datos institucionales) */}
      <section
        aria-labelledby="home-te-escucha-heading"
        className="w-full bg-[#E5EEE4] rounded-2xl border border-[#1D3532]/20 p-5 sm:p-6 shadow-2xs"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2 text-[#A94F1D]">
              <MessageSquareHeart className="w-5 h-5 shrink-0" aria-hidden="true" />
              <h2
                id="home-te-escucha-heading"
                className="text-[1.25rem] lg:text-[1.375rem] font-bold text-[#1D3532] leading-snug"
              >
                NutriDiversa te escucha
              </h2>
            </div>
            <p className="text-base text-[#20282E] leading-relaxed">
              ¿Qué dudas sobre alimentación aparecen en tu día a día? Queremos conocer qué temas te
              interesan para preparar recursos y actividades informativas.
            </p>
          </div>

          <div className="shrink-0 w-full lg:w-auto">
            <a
              href="/nutridiversa-te-escucha"
              onClick={(e) => handleNav(e, '/nutridiversa-te-escucha')}
              className="inline-flex items-center justify-center w-full lg:w-auto min-h-[48px] px-5 py-3 rounded-xl bg-[#A94F1D] hover:bg-[#1D3532] text-white font-bold text-base transition-colors shadow-xs text-center focus:outline-none focus:ring-2 focus:ring-[#1D3532]"
            >
              <span>Responder a tres preguntas sobre alimentación</span>
              <ArrowRight className="w-4 h-4 ml-2 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 6. Parte inferior — Fichas institucionales (Naturaleza, Alcance, Ubicación, Enfoque) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-[#1D3532]/15">
        {TRUST_BAND_ITEMS.map((item, idx) => (
          <div
            key={item.label}
            className="bg-white/80 rounded-xl border border-[#1D3532]/30 lg:border-[#1D3532]/15 p-4 lg:p-3 flex items-start gap-3 lg:gap-2.5 shadow-2xs"
          >
            <div className="mt-0.5 shrink-0">{trustIcons[idx]}</div>
            <div className="space-y-1 lg:space-y-0.5 min-w-0">
              <p className="text-sm lg:text-[0.6875rem] font-bold uppercase tracking-wider text-[#A94F1D]">
                {item.label}
              </p>
              <p className="text-base lg:text-sm font-bold text-[#20282E] leading-snug break-words">
                {item.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
