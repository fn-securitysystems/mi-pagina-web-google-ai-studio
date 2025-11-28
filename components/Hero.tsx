/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';
import { ShieldCheckIcon, VideoCameraIcon, LockClosedIcon, WifiIcon, EyeIcon } from '@heroicons/react/24/outline';

export const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-zinc-950 pt-20 pb-32 space-y-24">
      {/* Background Effects - Darker, more ominous */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black"></div>
        <div className="tech-grid absolute inset-0 opacity-10"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        
        {/* Badge - Authority */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-bold tracking-[0.2em] uppercase mb-10 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
          Vigilancia Activa 24/7
        </div>

        {/* Main Title - Psychological Tension */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-white mb-8 leading-tight max-w-6xl">
          La Vulnerabilidad es una <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-zinc-200 to-blue-500 glow-text">
            Invitación Silenciosa
          </span>
        </h1>

        {/* Subtitle - Inducing Need */}
        <p className="mt-4 text-xl md:text-2xl text-zinc-500 max-w-4xl mx-auto mb-12 leading-relaxed font-light">
          El riesgo es invisible hasta que es irreversible. Establece <strong className="text-white font-semibold">dominio total</strong> sobre tu perímetro antes de que la oportunidad se convierta en pérdida.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-5 w-full justify-center items-center">
          <a 
            href="#contacto"
            className="w-full sm:w-auto px-10 py-4 bg-white text-black font-bold text-sm tracking-widest uppercase rounded hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          >
            Blindar Propiedad
          </a>
          <a 
            href="https://wa.me/56975710814"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-10 py-4 bg-transparent border border-zinc-700 text-white font-bold text-sm tracking-widest uppercase rounded hover:bg-zinc-900 hover:border-blue-600 transition-all flex items-center justify-center gap-2"
          >
            <EyeIcon className="w-5 h-5 text-blue-500" />
            Auditoría de Riesgo
          </a>
        </div>

        {/* Quick Stats / Icons - Minimalist Authority */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 text-zinc-500 w-full border-t border-zinc-900 pt-12">
          <div className="flex flex-col items-center gap-3 group cursor-default">
            <VideoCameraIcon className="w-8 h-8 text-zinc-600 group-hover:text-blue-500 transition-colors" />
            <span className="text-xs font-bold uppercase tracking-widest">Visión Omnipresente</span>
          </div>
          <div className="flex flex-col items-center gap-3 group cursor-default">
             <LockClosedIcon className="w-8 h-8 text-zinc-600 group-hover:text-blue-500 transition-colors" />
            <span className="text-xs font-bold uppercase tracking-widest">Control de Acceso</span>
          </div>
          <div className="flex flex-col items-center gap-3 group cursor-default">
             <ShieldCheckIcon className="w-8 h-8 text-zinc-600 group-hover:text-blue-500 transition-colors" />
            <span className="text-xs font-bold uppercase tracking-widest">Disuasión Activa</span>
          </div>
          <div className="flex flex-col items-center gap-3 group cursor-default">
             <WifiIcon className="w-8 h-8 text-zinc-600 group-hover:text-blue-500 transition-colors" />
            <span className="text-xs font-bold uppercase tracking-widest">Redes Blindadas</span>
          </div>
        </div>
      </div>
    </div>
  );
};