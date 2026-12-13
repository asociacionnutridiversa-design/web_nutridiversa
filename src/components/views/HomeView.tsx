import React from 'react';
import {
  ShieldCheck,
  Globe,
  MapPin,
  HeartHandshake,
  ArrowRight,
  BookOpen,
  Users,
  Compass,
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
    <div className="w-full h-full flex flex-col justify-between py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
      {/* Sección principal Hero: dos columnas equilibradas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center flex-grow">
        {/* Columna Izquierda: Identidad y llamada a la acción */}
        <div className="lg:col-span-6 space-y-4">
          <p className="uppercase tracking-[0.08em] text-xs font-bold text-[#A94F1D]">
            Asociación de nutrición inclusiva y discapacidad
          </p>

          <h1 className="text-2xl sm:text-3xl lg:text-[2.6rem] font-bold text-[#1D3532] leading-tight">
            Alimentación y nutrición accesibles para personas con discapacidad y sus familias
          </h1>

          <p className="text-sm sm:text-base text-[#20282E] leading-relaxed max-w-[58ch]">
            Compartimos información fiable sobre alimentación y nutrición, recursos y
            actividades educativas para personas con discapacidad, personas autistas, personas
            con enfermedades raras o en situación de dependencia, sus familias y quienes las
            acompañan.
          </p>

          {/* Accesos directos a las páginas del menú */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="/que-hacemos"
              onClick={(e) => handleNav(e, '/que-hacemos')}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-2.5 rounded-xl bg-[#1D3532] hover:bg-[#A94F1D] text-white font-bold text-sm sm:text-base transition-colors shadow-sm"
            >
              Conocer NutriDiversa <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
            </a>

            <a
              href="/proyecto"
              onClick={(e) => handleNav(e, '/proyecto')}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-2.5 rounded-xl border-2 border-[#1D3532] bg-white text-[#1D3532] font-bold text-sm sm:text-base hover:bg-[#EAF5EF] transition-colors"
            >
              Proyecto piloto
            </a>

            <a
              href="/biblioteca"
              onClick={(e) => handleNav(e, '/biblioteca')}
              className="inline-flex items-center justify-center min-h-[48px] px-4 py-2.5 rounded-xl text-[#A94F1D] font-bold text-sm sm:text-base hover:underline"
            >
              <BookOpen className="w-4 h-4 mr-2" aria-hidden="true" /> Biblioteca
            </a>
          </div>
        </div>

        {/* Columna Derecha: Imagen integrada con el esquema */}
        <div className="lg:col-span-6 flex flex-col sm:flex-row items-center gap-4 justify-center">
          <div className="w-full sm:w-1/2 rounded-2xl overflow-hidden border border-[#1D3532]/15 shadow-sm bg-white">
            <img
              src="/images/portada.webp"
              alt="Una madre y su hijo interactúan de forma cercana en la mesa de una cocina luminosa, con fruta y alimentos frescos"
              className="w-full h-48 sm:h-64 object-cover"
            />
          </div>
          <div className="w-full sm:w-1/2 flex items-center justify-center">
            <img
              src={INSTITUTIONAL_DATA.heroDiagramUrl}
              alt="Esquema de la comunidad NutriDiversa: Personas con discapacidad, Familias, Personas cuidadoras y Entidades y profesionales"
              className="w-full max-h-56 sm:max-h-64 object-contain mix-blend-multiply"
            />
          </div>
        </div>
      </div>

      {/* Franja de Confianza inferior */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-[#1D3532]/15">
        {TRUST_BAND_ITEMS.map((item, idx) => (
          <div
            key={item.label}
            className="bg-white/80 rounded-xl border border-[#1D3532]/15 p-3 flex items-start gap-2.5 shadow-2xs"
          >
            <div className="mt-0.5">{trustIcons[idx]}</div>
            <div className="space-y-0.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#A94F1D]">
                {item.label}
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#20282E] leading-snug">
                {item.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
