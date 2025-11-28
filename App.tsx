/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { 
  VideoCameraIcon, 
  ShieldExclamationIcon, 
  FingerPrintIcon, 
  EyeIcon, 
  ServerIcon, 
  WrenchScrewdriverIcon, 
  ArrowPathIcon,
  CheckCircleIcon,
  PhoneIcon,
  EnvelopeIcon,
  Bars3Icon,
  XMarkIcon,
  ClockIcon,
  CpuChipIcon,
  CircleStackIcon,
  UserGroupIcon,
  BoltIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';

// --- LOGO COMPONENT ---
// Concept: Abstract Eye / Aperture / Target. Insinuates surveillance and focus.
const WatchfulLogo: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Outer Shield/Iris */}
    <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" className="opacity-50" />
    <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="1" className="opacity-30" />
    
    {/* The Pupil / Lens - The authority point */}
    <path d="M50 20V35" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    <path d="M50 80V65" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    <path d="M20 50H35" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    <path d="M80 50H65" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    
    {/* Central Core */}
    <circle cx="50" cy="50" r="8" fill="currentColor" />
  </svg>
);

const ServiceCard = ({ icon: Icon, title, features, highlight = false }: { icon: any, title: string, features: string[], highlight?: boolean }) => (
  <div className={`
    bg-zinc-900/30 border p-6 rounded-sm transition-all duration-300 group
    ${highlight ? 'border-blue-900/50 bg-blue-900/10 hover:bg-blue-900/20' : 'border-zinc-800 hover:border-blue-900 hover:bg-zinc-900/60'}
  `}>
    <div className={`w-12 h-12 rounded flex items-center justify-center mb-6 transition-colors border ${highlight ? 'bg-blue-900/30 border-blue-500/30 text-blue-400' : 'bg-black border-zinc-800 text-zinc-400 group-hover:text-blue-500 group-hover:border-blue-900'}`}>
      <Icon className="w-6 h-6" />
    </div>
    <h3 className={`text-xl font-bold mb-4 tracking-tight ${highlight ? 'text-blue-100' : 'text-white'}`}>{title}</h3>
    <ul className="space-y-3">
      {features.map((feature, idx) => (
        <li key={idx} className={`flex items-start text-sm transition-colors ${highlight ? 'text-zinc-300' : 'text-zinc-500 group-hover:text-zinc-400'}`}>
          <span className={`mr-3 mt-0.5 text-[10px] ${highlight ? 'text-blue-400' : 'text-blue-900 group-hover:text-blue-500'}`}>■</span>
          {feature}
        </li>
      ))}
    </ul>
  </div>
);

const BrandBadge: React.FC<{ name: string }> = ({ name }) => (
  <div className="px-4 py-2 bg-black border border-zinc-900 text-zinc-600 font-bold text-xs uppercase hover:text-blue-500 hover:border-zinc-700 transition-colors cursor-default tracking-widest">
    {name}
  </div>
);

const App: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    whatsapp: false,
    type: 'Residencial (Hogar)',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, whatsapp: e.target.checked }));
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = `COTIZACIÓN SEGURIDAD - ${formData.type} - ${formData.name}`;
    const body = `SOLICITUD DE PROYECTO:%0D%0A%0D%0A` +
                 `Cliente: ${formData.name}%0D%0A` +
                 `Teléfono: ${formData.phone} (WhatsApp Disponible: ${formData.whatsapp ? 'SÍ' : 'NO'})%0D%0A` +
                 `Tipo de Proyecto: ${formData.type}%0D%0A` +
                 `%0D%0AMensaje/Requerimiento:%0D%0A${formData.message}`;

    window.location.href = `mailto:fn.securitysystems@proton.me?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-xl border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="text-blue-600">
                <WatchfulLogo className="w-10 h-10" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-widest text-white leading-none uppercase">
                  FN Security
                </span>
                <span className="text-[10px] text-zinc-500 tracking-[0.3em] uppercase leading-none mt-1">
                  Sistemas & Control
                </span>
              </div>
            </div>
            
            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-10 items-center">
              <a href="#inicio" className="text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-colors">Inicio</a>
              <a href="#soluciones" className="text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-colors">Soluciones</a>
              <a href="#sectores" className="text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-colors">Sectores</a>
              <a href="#contacto" className="px-6 py-2 bg-blue-700 hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-widest rounded-sm transition-colors border border-blue-500/50 hover:shadow-[0_0_15px_rgba(37,99,235,0.4)]">
                Cotizar Proyecto
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-zinc-400 hover:text-white">
                {mobileMenuOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-zinc-950 border-b border-zinc-900 px-4 py-6 space-y-6">
            <a href="#inicio" className="block text-zinc-400 hover:text-white font-bold uppercase tracking-wider text-sm" onClick={() => setMobileMenuOpen(false)}>Inicio</a>
            <a href="#soluciones" className="block text-zinc-400 hover:text-white font-bold uppercase tracking-wider text-sm" onClick={() => setMobileMenuOpen(false)}>Soluciones</a>
            <a href="#sectores" className="block text-zinc-400 hover:text-white font-bold uppercase tracking-wider text-sm" onClick={() => setMobileMenuOpen(false)}>Sectores</a>
            <a href="#contacto" className="block w-full text-center py-3 bg-blue-700 text-white uppercase tracking-widest font-bold text-xs" onClick={() => setMobileMenuOpen(false)}>Cotizar Ahora</a>
          </div>
        )}
      </header>

      <main id="inicio">
        <Hero />

        {/* Brands Section */}
        <div className="border-y border-zinc-900 bg-black py-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em] mb-8">Tecnología de Grado Militar & Corporativo</p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-8 opacity-60 hover:opacity-100 transition-opacity duration-500">
              {['Dahua', 'Hikvision', 'Ajax', 'IMOU', 'EZVIZ', 'ZKTeco', 'Uniview', 'Ubiquiti', 'Ruijie Reyee'].map(brand => (
                <BrandBadge key={brand} name={brand} />
              ))}
            </div>
          </div>
        </div>

        {/* Solutions Grid */}
        <section id="soluciones" className="py-32 bg-zinc-950 relative overflow-hidden">
           {/* Subtle background glow */}
           <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-blue-900/5 rounded-full blur-[100px] pointer-events-none"></div>
           
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight text-white">Capacidades Operativas</h2>
              <p className="text-zinc-500 max-w-2xl mx-auto text-lg font-light">Arquitectura de seguridad técnica, automatización de control y modernización de infraestructura.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              
              {/* CÁMARAS Y ANALÍTICA */}
              <ServiceCard 
                icon={VideoCameraIcon}
                title="CCTV & Analítica Avanzada"
                features={[
                  'LPR / ANPR (Lectura de Patentes)',
                  'Reconocimiento Facial Biométrico',
                  'Mapas de Calor & Conteo de Personas',
                  'Cámaras Térmicas & Termografía',
                  'Protección Perimetral (Cruce de Línea)'
                ]}
              />

              {/* MODERNIZACIÓN - Directo y Técnico */}
              <ServiceCard 
                icon={ArrowPathIcon}
                title="Modernización & Retrofit"
                highlight={true}
                features={[
                  'Migración de Análogo a IP',
                  'Voceo IP & Audio Disuasivo',
                  'Expansión de Zonas Ciegas',
                  'Cableado Estructurado Certificado',
                  'Integración IA en Sistemas Antiguos'
                ]}
              />

              {/* GESTIÓN DE DATOS */}
              <ServiceCard 
                icon={CircleStackIcon}
                title="Gestión de Datos & Automatización"
                features={[
                  'Listas Negras y Blancas (Acceso)',
                  'Automatización de Portones/Barreras',
                  'Reglas de Eventos Personalizadas',
                  'Base de Datos de Rostros/Placas',
                  'Gestión Centralizada (CMS/VMS)'
                ]}
              />

              {/* INTRUSIÓN */}
              <ServiceCard 
                icon={ShieldExclamationIcon}
                title="Intrusión & Alarmas Grado 2/3"
                features={[
                  'Sensores Doble Tecnología (PIR+MW)',
                  'Sistemas Anti-Inhibición/Jamming',
                  'Foto-Verificación Inmediata',
                  'Integración total con CCTV',
                  'Armado/Desarmado Remoto App'
                ]}
              />

              {/* CONTROL DE ACCESO */}
              <ServiceCard 
                icon={FingerPrintIcon}
                title="Control de Acceso ZKTeco"
                features={[
                  'Biometría Facial Visible Light',
                  'Acceso Vehicular UHF Larga Distancia',
                  'Torniquetes y Barreras Físicas',
                  'Control de Asistencia y Tiempo',
                  'Auditoría de Logs de Entrada'
                ]}
              />

              {/* REDES */}
              <ServiceCard 
                icon={ServerIcon}
                title="Redes & Infraestructura"
                features={[
                  'Optimización Ancho de Banda CCTV',
                  'Enlaces Inalámbricos Punto a Punto',
                  'Segregación VLAN Seguridad',
                  'Switching PoE+ Industrial',
                  'Soluciones Ubiquiti & Ruijie'
                ]}
              />

              {/* ALMACENAMIENTO */}
              <ServiceCard 
                icon={CpuChipIcon}
                title="Almacenamiento Crítico"
                features={[
                  'Discos Duros Vigilancia 24/7 (Purple/SkyHawk)',
                  'Configuración RAID (Redundancia)',
                  'Respaldo en la Nube (Cloud Storage)',
                  'Compresión H.265+ (Smart Codec)',
                  'Recuperación de Evidencia'
                ]}
              />

              {/* MANTENIMIENTO */}
              <ServiceCard 
                icon={WrenchScrewdriverIcon}
                title="Soporte Técnico Especializado"
                features={[
                  'Diagnóstico de Fallas de Tierra',
                  'Actualización de Firmware',
                  'Limpieza y Enfoque de Lentes',
                  'Revisión de Voltajes y Fuentes',
                  'Pruebas de Baterías y Respaldo'
                ]}
              />

            </div>
          </div>
        </section>

        {/* Sectors */}
        <section id="sectores" className="py-24 bg-black border-t border-zinc-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-8 text-white text-center">Entornos Protegidos</h2>
            <p className="text-zinc-500 mb-16 text-center max-w-2xl mx-auto">
               Diseño de anillos de seguridad específicos para la naturaleza de cada amenaza.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {['Pymes y Negocios', 'Bodegas y Logística', 'Oficinas Corporativas', 'Hogares y Residencias', 'Comunidades', 'Locales Comerciales', 'Industrias Críticas', 'Entornos Educativos'].map((sector) => (
                 <div key={sector} className="flex items-center gap-3 bg-zinc-900/40 p-4 border border-zinc-800 rounded-sm">
                   <div className="w-1.5 h-1.5 bg-blue-600 rounded-full shadow-[0_0_10px_rgba(37,99,235,0.8)]"></div>
                   <span className="text-xs md:text-sm font-medium text-zinc-300 uppercase tracking-wide">{sector}</span>
                 </div>
               ))}
            </div>
          </div>
        </section>

        {/* POR QUÉ ELEGIRME - NUEVA SECCIÓN */}
        <section className="py-24 bg-zinc-950 relative border-t border-zinc-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                         <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-blue-900/20 border border-blue-900/30 text-blue-400 text-[10px] font-bold tracking-[0.2em] uppercase mb-6">
                            Sin Burocracia
                        </div>
                        <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-white leading-tight">
                            Protocolo de <br />
                            <span className="text-blue-500">Servicio Directo</span>
                        </h2>
                        <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                            Las grandes empresas de seguridad envían vendedores, luego técnicos subcontratados y te asignan un número de ticket cuando tienes problemas. <strong className="text-white">Yo opero diferente.</strong>
                        </p>
                        
                        <div className="space-y-6">
                             <div className="flex gap-4">
                                <div className="mt-1">
                                    <ChatBubbleLeftRightIcon className="w-6 h-6 text-blue-500" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold uppercase tracking-wide text-sm">Trato Personalizado y Directo</h4>
                                    <p className="text-zinc-500 text-sm mt-1">Sin intermediarios ni call centers. Usted habla directamente con el especialista técnico certificado que conoce su sistema.</p>
                                </div>
                             </div>

                             <div className="flex gap-4">
                                <div className="mt-1">
                                    <BoltIcon className="w-6 h-6 text-blue-500" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold uppercase tracking-wide text-sm">Respuesta Inmediata</h4>
                                    <p className="text-zinc-500 text-sm mt-1">Ante emergencias o fallos, la reacción es prioritaria. Diagnóstico rápido y soluciones efectivas sin tiempos de espera burocráticos.</p>
                                </div>
                             </div>

                             <div className="flex gap-4">
                                <div className="mt-1">
                                    <CheckCircleIcon className="w-6 h-6 text-blue-500" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold uppercase tracking-wide text-sm">Garantía de Ejecución</h4>
                                    <p className="text-zinc-500 text-sm mt-1">Responsabilidad unipersonal sobre la instalación. Trabajo con limpieza, orden y estética profesional.</p>
                                </div>
                             </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent rounded-lg blur-2xl"></div>
                        <div className="relative bg-black border border-zinc-800 p-8 md:p-12 rounded-lg shadow-2xl">
                             <WatchfulLogo className="w-16 h-16 text-zinc-700 mb-8" />
                             <h3 className="text-2xl font-bold text-white mb-4">"Seguridad es Confianza"</h3>
                             <p className="text-zinc-500 italic mb-8">
                                "Mi reputación depende de que su sistema funcione cuando más lo necesita. No vendo cajas, vendo la tranquilidad de saber que su patrimonio está vigilado bajo estándares profesionales."
                             </p>
                             <div className="flex items-center gap-4 border-t border-zinc-800 pt-6">
                                <div className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center border border-zinc-800">
                                    <UserGroupIcon className="w-5 h-5 text-zinc-400" />
                                </div>
                                <div>
                                    <div className="text-white font-bold text-sm uppercase">Especialista Independiente</div>
                                    <div className="text-zinc-600 text-xs">Certificado & Calificado</div>
                                </div>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Contact Section */}
        <section id="contacto" className="py-24 bg-zinc-950 relative border-t border-zinc-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="bg-black border border-zinc-900 rounded-sm p-8 md:p-12 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-extrabold mb-4 text-white uppercase tracking-tight">Inicia Protocolo de Seguridad</h2>
                <p className="text-red-500 font-medium tracking-wide">
                  El tiempo corre. La inseguridad no espera.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div className="flex items-center gap-5 group">
                    <div className="w-12 h-12 bg-zinc-900 rounded flex items-center justify-center text-zinc-500 group-hover:text-white group-hover:bg-zinc-800 transition-all border border-zinc-800">
                      <PhoneIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Contacto Directo</h4>
                      <p className="text-xl font-bold text-white tracking-wide">+56 9 7571 0814</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-5 group">
                    <div className="w-12 h-12 bg-zinc-900 rounded flex items-center justify-center text-zinc-500 group-hover:text-white group-hover:bg-zinc-800 transition-all border border-zinc-800">
                      <EnvelopeIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Correo Encriptado</h4>
                      <p className="text-sm font-medium text-white break-all">fn.securitysystems@proton.me</p>
                    </div>
                  </div>

                  <div className="p-6 bg-zinc-900/50 rounded border border-zinc-800 flex items-start gap-4">
                    <ClockIcon className="w-6 h-6 text-red-500 shrink-0 mt-1 animate-pulse" />
                    <div>
                        <h4 className="text-white font-bold mb-1 uppercase tracking-wider text-sm">Disponibilidad Operativa</h4>
                        <p className="text-zinc-300 text-lg font-bold">24/7</p>
                        <p className="text-zinc-500 text-xs mt-1">Soporte técnico y emergencias de seguridad.</p>
                    </div>
                  </div>
                </div>

                <form className="space-y-5" onSubmit={handleContactSubmit}>
                  <div>
                    <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Identidad / Nombre</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-blue-600 focus:bg-black transition-colors" 
                      placeholder="Nombre completo" 
                      required 
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Teléfono de Contacto</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-blue-600 focus:bg-black transition-colors" 
                      placeholder="+56 9..." 
                      required 
                    />
                    
                    {/* REQUESTED CHECKBOX */}
                    <div className="flex items-center mt-3 gap-2">
                        <div className="relative flex items-center">
                            <input 
                                type="checkbox" 
                                id="whatsapp-check" 
                                name="whatsapp"
                                checked={formData.whatsapp}
                                onChange={handleCheckboxChange}
                                className="peer h-4 w-4 cursor-pointer appearance-none rounded-sm border border-zinc-700 bg-zinc-900 checked:border-green-500 checked:bg-green-600 focus:outline-none transition-all" 
                            />
                            <svg className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                        </div>
                        <label htmlFor="whatsapp-check" className="text-xs text-zinc-400 cursor-pointer hover:text-white transition-colors select-none">
                            Número disponible en WhatsApp
                        </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Nivel de Riesgo / Proyecto</label>
                    <select 
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-blue-600 focus:bg-black transition-colors"
                    >
                      <option>Residencial (Hogar)</option>
                      <option>Corporativo (Empresa)</option>
                      <option>Industrial / Bodega</option>
                      <option>Comunidad / Edificio</option>
                      <option>Urgencia Técnica</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Detalle de Requerimiento</label>
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-blue-600 focus:bg-black transition-colors h-24 resize-none" 
                      placeholder="Describa la situación de seguridad actual..."
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="w-full py-4 bg-white hover:bg-zinc-200 text-black font-extrabold uppercase tracking-widest rounded-sm transition-colors shadow-lg">
                    Solicitar Blindaje
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-zinc-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
            <div className="text-blue-700 mb-6 opacity-80">
                <WatchfulLogo className="w-16 h-16" />
            </div>
          <h2 className="text-2xl font-bold tracking-widest text-white mb-2 uppercase">
             FN <span className="text-blue-600">Security</span> Systems
          </h2>
          <p className="text-zinc-600 text-xs font-mono uppercase tracking-[0.2em] mb-8">
            Vigilancia. Control. Autoridad.
          </p>
          <div className="text-zinc-700 text-[10px] uppercase tracking-wider">
            © {new Date().getFullYear()} FN Security Systems. Operaciones 24/7.
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/56975710814"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform flex items-center justify-center group"
        title="Chat en WhatsApp"
      >
        <span className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full border-2 border-black animate-bounce"></span>
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
            <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2z"/>
        </svg>
      </a>
    </div>
  );
};

export default App;