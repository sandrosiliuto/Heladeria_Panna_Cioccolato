import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Instagram, 
  Facebook, 
  MapPin, 
  Clock, 
  Phone, 
  MessageCircle, 
  IceCream, 
  PartyPopper, 
  Menu, 
  X,
  ChevronRight,
  Star,
  UtensilsCrossed,
  Coffee,
  Waves
} from 'lucide-react';

// --- Constants ---
const WHATSAPP_NUMBER = "34604376604";
const COLORS = {
  pink: "#FF2A6D",
  black: "#111111",
  white: "#F9F9F9",
  brown: "#D2A679"
};

const FLAVORS = {
  classicos: [
    { name: "Pistacho", desc: "Textura perfecta, toque salado-dulce" },
    { name: "Stracciatella", desc: "Clásico italiano con trozos de chocolate" },
    { name: "Cremino", desc: "Capa sobre capa de placer" },
    { name: "Mascarpone", desc: "Cremoso y suave" },
    { name: "Chocolate Negro Vegano", desc: "Intenso y bajo en azúcar" }
  ],
  frutales: [
    { name: "Mango", desc: "Pura fruta tropical" },
    { name: "Maracuyá", desc: "Acidez y frescura" },
    { name: "Fresa", desc: "El favorito de siempre" },
    { name: "Melón", desc: "Dulzor veraniego" }
  ],
  especiales: [
    { name: "Ferro Rocher", desc: "Un pecado de avellana y chocolate" },
    { name: "Oreo", desc: "Crujiente y divertido" },
    { name: "Vainilla", desc: "Clásico con aroma real" },
    { name: "Yogur", desc: "Ligero y bajo en azúcar" },
    { name: "Dragonfruit", desc: "Exótico y vibrante" }
  ]
};

const REVIEWS = [
  { text: "Los mejores helados del sur de Tenerife. El de pistacho tiene la textura perfecta y el toque perfecto entre salado y dulce, 10/10.", author: "Laura Duque" },
  { text: "Excelente helado italiano, servicio impecable.", author: "Spt" },
  { text: "Best ice cream I have ever eaten, big portions and good price. Interesting flavours.", author: "Bartosz Radziszewski" },
  { text: "Vegan dark chocolate ice cream AMAZING. Other flavours were dragonfruit, mango, banana, coconut. Received service with a smile.", author: "Brooklyn" }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Sabores', href: '#sabores' },
    { name: 'Pedido', href: '#pedido' },
    { name: 'Eventos', href: '#eventos' },
    { name: 'Contacto', href: '#contacto' }
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-panna-black/95 backdrop-blur-sm py-2 shadow-lg' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <a href="#inicio" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-panna-pink rounded-full flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform">
            <IceCream className="text-white w-6 h-6" />
          </div>
          <span className="text-white font-heading text-xl font-bold tracking-tight">
            PANNA <span className="text-panna-pink font-light">CIOCCOLATO</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-white font-medium">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="hover:text-panna-pink transition-colors text-sm uppercase tracking-wider">{link.name}</a>
          ))}
          <a 
            href="https://wa.me/34604376604" 
            target="_blank" 
            rel="noreferrer"
            className="bg-panna-pink hover:bg-white hover:text-panna-pink px-5 py-2 rounded-full transition-all text-sm font-bold flex items-center gap-2 shadow-lg"
          >
            <MessageCircle size={18} /> PEDIR YA
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-panna-black border-b border-white/10"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navLinks.map(link => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-white text-lg font-medium border-b border-white/5 pb-2 hover:text-panna-pink"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="https://wa.me/34604376604" 
                target="_blank" 
                rel="noreferrer"
                className="bg-panna-pink text-white text-center py-3 rounded-lg font-bold flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} /> WHATSAPP DIRECTO
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Banner = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  useEffect(() => {
    const checkTime = () => {
      const now = new Date();
      const hours = now.getHours();
      setIsOpen(hours >= 10 && hours < 22);
    };
    checkTime();
    const interval = setInterval(checkTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`w-full text-center py-2 text-xs font-bold uppercase tracking-widest ${isOpen ? 'bg-green-500 text-white' : 'bg-red-500 text-white'} fixed top-0 z-[60] mt-14 md:mt-0`}>
      {isOpen ? '🍦 ESTAMOS ABIERTOS - 10:00 a 22:00' : '⏰ CERRADO - ABRIMOS A LAS 10:00'}
    </div>
  );
};

const SectionHeading = ({ title, subtitle, light = false }: { title: string, subtitle?: string, light?: boolean }) => (
  <div className="text-center mb-12">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`text-4xl md:text-5xl font-bold mb-4 ${light ? 'text-white' : 'text-panna-black'}`}
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={`max-w-2xl mx-auto text-lg ${light ? 'text-white/70' : 'text-panna-black/60'}`}
      >
        {subtitle}
      </motion.p>
    )}
    <div className="w-20 h-1 bg-panna-pink mx-auto mt-6 rounded-full" />
  </div>
);

export default function App() {
  const [orderData, setOrderData] = useState({
    name: '',
    date: new Date().toISOString().split('T')[0],
    time: '12:00',
    details: ''
  });

  const sendWhatsApp = (type: 'takeaway' | 'event') => {
    let message = "";
    if (type === 'takeaway') {
      message = `Hola, quiero hacer un pedido para llevar en Panna Cioccolato.\n\n` +
                `*Nombre:* ${orderData.name || '[Nombre]'}\n` +
                `*Fecha de recogida:* ${orderData.date}\n` +
                `*Hora de recogida:* ${orderData.time}\n\n` +
                `*Helados deseados:* ${orderData.details || '[Sabor y cantidad]'}\n\n` +
                `*Comentarios:* [Alergias, etc.]`;
    } else {
      message = `Hola, necesito un presupuesto para un evento.\n\n` +
                `*Tipo de evento:* [Boda / Cumpleaños / Comunión / Empresa]\n` +
                `*Nº invitados:* [Número]\n` +
                `*Ubicación:* [Lugar]\n\n` +
                `Quiero informarme sobre vuestro servicio de helados para eventos.`;
    }
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="overflow-x-hidden font-body">
      <Banner />
      <Navbar />

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Image/Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-panna-black/80 via-panna-black/40 to-panna-black/90 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1576506295286-5cda18df43e7?auto=format&fit=crop&q=80&w=2000" 
            alt="Gelato Background" 
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 inline-block bg-panna-pink/20 backdrop-blur-md border border-panna-pink/30 px-4 py-2 rounded-full text-panna-pink font-bold text-sm tracking-widest uppercase"
          >
            🍦 EL MÉDANO • TENERIFE
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-8xl font-bold text-white mb-6 tracking-tighter"
          >
            PANNA <span className="text-panna-pink">CIOCCOLATO</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-10 font-light leading-relaxed"
          >
            El auténtico gelato italiano llega a El Médano. Helado artesanal hecho a la vista de todos, frente al mar con la icónica Montaña Roja de fondo.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col md:flex-row gap-4 justify-center items-center"
          >
            <button 
              onClick={() => document.getElementById('pedido')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full md:w-auto bg-panna-pink text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-panna-pink transition-all shadow-[0_0_20px_rgba(255,42,109,0.4)] flex items-center justify-center gap-2 group"
            >
              <MessageCircle className="group-hover:scale-110 transition-transform" />
              PIDE PARA LLEVAR
            </button>
            <button 
              onClick={() => document.getElementById('eventos')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full md:w-auto bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-panna-black transition-all flex items-center justify-center gap-2"
            >
              <PartyPopper />
              TUS EVENTOS
            </button>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2">
            <div className="w-1 h-2 bg-panna-pink rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Location / Experience Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-panna-yellow/20 rounded-full blur-3xl" />
            <img 
              src="https://images.unsplash.com/photo-1501446529957-6226bd447c46?auto=format&fit=crop&q=80&w=1000" 
              alt="El Médano Beach" 
              className="rounded-2xl shadow-2xl relative z-10 border-4 border-panna-yellow"
            />
            <div className="absolute -bottom-6 -right-6 bg-panna-black text-panna-yellow p-6 rounded-2xl shadow-xl z-20 max-w-xs">
              <p className="font-heading text-lg font-bold mb-1 uppercase">¡A un paso del mar!</p>
              <p className="text-white/70 text-sm">Disfruta de tu helado con vistas a la Montaña Roja.</p>
            </div>
          </motion.div>
          <div>
            <span className="text-panna-pink font-bold tracking-widest uppercase text-sm mb-4 block">Ubicación Privilegiada</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-panna-black">En el corazón de El Médano</h2>
            <p className="text-lg text-panna-black/70 mb-8 leading-relaxed">
              Estamos en la <strong>Calle Carmen Nóbrega, 1</strong>. A pocos pasos del paseo marítimo, donde la brisa marina y el sol de Tenerife son el acompañamiento perfecto para un gelato artesanal.
            </p>
            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-panna-yellow rounded-lg text-panna-black">
                  <Waves size={24} />
                </div>
                <div>
                  <h4 className="font-bold">Playa Dorada</h4>
                  <p className="text-sm text-panna-black/60">A 50 metros</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-panna-yellow rounded-lg text-panna-black">
                  <UtensilsCrossed size={24} />
                </div>
                <div>
                  <h4 className="font-bold">Cocina Abierta</h4>
                  <p className="text-sm text-panna-black/60">Hecho hoy mismo</p>
                </div>
              </div>
            </div>
            <a 
              href="https://share.google/qbI06K0KS2GfhDFJV" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-panna-black text-panna-yellow px-8 py-4 rounded-full font-bold hover:bg-panna-pink hover:text-white transition-all group shadow-lg"
            >
              <MapPin className="group-hover:animate-bounce" />
              CÓMO LLEGAR - GOOGLE MAPS
            </a>
          </div>
        </div>
      </section>

      {/* Flavor Catalog */}
      <section id="sabores" className="py-24 bg-panna-yellow">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading 
            title="Nuestros Sabores" 
            subtitle="Elaborados diariamente con ingredientes naturales y mucho amor." 
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Classicos Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl shadow-xl border-4 border-panna-black"
            >
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-panna-pink">
                <IceCream /> Clásicos
              </h3>
              <ul className="space-y-6">
                {FLAVORS.classicos.map(s => (
                  <li key={s.name} className="group cursor-default">
                    <h4 className="font-bold text-lg group-hover:text-panna-pink transition-colors">{s.name}</h4>
                    <p className="text-panna-black/60 text-sm">{s.desc}</p>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Frutales Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-xl border-4 border-panna-black"
            >
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-panna-pink">
                <Waves /> Frutales
              </h3>
              <ul className="space-y-6">
                {FLAVORS.frutales.map(s => (
                  <li key={s.name} className="group cursor-default">
                    <h4 className="font-bold text-lg group-hover:text-panna-pink transition-colors">{s.name}</h4>
                    <p className="text-panna-black/60 text-sm">{s.desc}</p>
                  </li>
                ))}
              </ul>
              {/* Extra badge */}
              <div className="mt-8 p-4 bg-green-500 text-white rounded-2xl text-xs font-bold uppercase text-center shadow-md uppercase tracking-widest">
                🌿 OPCIONES VEGANAS DISPONIBLES
              </div>
            </motion.div>

            {/* Especiales Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-3xl shadow-xl border-4 border-panna-black"
            >
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-panna-pink">
                <Star /> Especiales
              </h3>
              <ul className="space-y-6">
                {FLAVORS.especiales.map(s => (
                  <li key={s.name} className="group cursor-default">
                    <h4 className="font-bold text-lg group-hover:text-panna-pink transition-colors">{s.name}</h4>
                    <p className="text-panna-black/60 text-sm">{s.desc}</p>
                  </li>
                ))}
              </ul>
              {/* Coffee/Desserts */}
              <div className="mt-10 pt-6 border-t border-panna-black/5 flex items-center justify-between">
                <span className="font-bold flex items-center gap-2"><Coffee size={20} /> Café & Waffles</span>
                <span className="text-panna-pink font-bold">¡Prúbalos!</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Ordering Form (WhatsApp Integration) */}
      <section id="pedido" className="py-24 bg-panna-black relative text-white overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <IceCream className="absolute top-10 left-10 w-40 h-40 rotate-12" />
          <IceCream className="absolute bottom-10 right-10 w-40 h-40 -rotate-12" />
        </div>

        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <SectionHeading 
            title="Haz tu Pedido" 
            subtitle="Pide tus helados por WhatsApp y recógelos sin esperas."
            light
          />
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-md p-8 md:p-12 rounded-[2.5rem] border border-white/10 shadow-2xl"
          >
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/50 px-1">Nombre Completo</label>
                <input 
                  type="text" 
                  placeholder="Tu nombre"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-panna-pink outline-none transition-all placeholder:text-white/20"
                  onChange={(e) => setOrderData({...orderData, name: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/50 px-1">Fecha Recogida</label>
                  <input 
                    type="date" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-4 focus:ring-2 focus:ring-panna-pink outline-none transition-all [color-scheme:dark]"
                    value={orderData.date}
                    onChange={(e) => setOrderData({...orderData, date: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/50 px-1">Hora Recogida</label>
                  <input 
                    type="time" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-4 focus:ring-2 focus:ring-panna-pink outline-none transition-all [color-scheme:dark]"
                    value={orderData.time}
                    onChange={(e) => setOrderData({...orderData, time: e.target.value})}
                  />
                </div>
              </div>
            </div>
            
            <div className="space-y-2 mb-8">
              <label className="text-xs font-bold uppercase tracking-widest text-white/50 px-1">Tus Sabores & Cantidad</label>
              <textarea 
                placeholder="Ej. 1 tarrina de Pistacho, 2 cucuruchos de Stracciatella..."
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-3xl px-6 py-4 focus:ring-2 focus:ring-panna-pink outline-none transition-all placeholder:text-white/20 resize-none text-lg"
                onChange={(e) => setOrderData({...orderData, details: e.target.value})}
              />
            </div>

            <button 
              onClick={() => sendWhatsApp('takeaway')}
              className="w-full bg-panna-pink hover:bg-white hover:text-panna-pink py-5 rounded-3xl font-bold text-xl transition-all shadow-[0_10px_30px_rgba(255,42,109,0.3)] flex items-center justify-center gap-3"
            >
              <IceCream /> CONFIRMAR POR WHATSAPP
            </button>
            <p className="text-center mt-6 text-white/40 text-sm italic">
              * Este botón generará un mensaje automático en tu WhatsApp.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Events Section */}
      <section id="eventos" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-panna-pink/5 rounded-[3rem] p-8 md:p-20 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-panna-pink/10 -skew-x-12 translate-x-20" />
            
            <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
              <div>
                <span className="text-panna-pink font-bold uppercase tracking-widest text-sm mb-4 block">Celebraciones & Catering</span>
                <h2 className="text-4xl md:text-6xl font-bold mb-8 text-panna-black leading-tight">¿Celebras algo? Nosotros ponemos el helado</h2>
                <p className="text-xl text-panna-black/70 mb-10 leading-relaxed font-light">
                  Lleva la experiencia Panna Cioccolato a tu boda, cumpleaños o evento corporativo. Creamos momentos dulces e inolvidables.
                </p>
                
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                  <li className="flex items-center gap-3 font-bold"><div className="w-2 h-2 bg-panna-pink rounded-full" /> Tartas Personalizadas</li>
                  <li className="flex items-center gap-3 font-bold"><div className="w-2 h-2 bg-panna-pink rounded-full" /> Barras de Helado</li>
                  <li className="flex items-center gap-3 font-bold"><div className="w-2 h-2 bg-panna-pink rounded-full" /> Cumpleaños Infantiles</li>
                  <li className="flex items-center gap-3 font-bold"><div className="w-2 h-2 bg-panna-pink rounded-full" /> Catering Empresas</li>
                </ul>

                <button 
                  onClick={() => sendWhatsApp('event')}
                  className="bg-panna-pink text-white px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-all shadow-xl flex items-center gap-3"
                >
                  <PartyPopper /> PRESUPUESTO PARA MI EVENTO
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=600" alt="Event 1" className="rounded-3xl shadow-lg mt-8" />
                <img src="https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&q=80&w=600" alt="Event 2" className="rounded-3xl shadow-lg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-panna-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col items-center mb-12">
            <div className="flex gap-1 text-yellow-400 mb-4">
              {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" size={24} />)}
            </div>
            <h2 className="text-4xl font-bold text-center">Lo que dicen nuestros clientes</h2>
            <p className="text-panna-black/50 font-bold mt-2 text-sm uppercase tracking-widest">Puntuación media: 4.8 / 5.0 en Google</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {REVIEWS.map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-lg border border-panna-pink/5"
              >
                <div className="text-panna-pink mb-4">
                  <Star fill="currentColor" size={20} />
                </div>
                <p className="text-panna-black/80 italic mb-6 leading-relaxed">"{review.text}"</p>
                <p className="font-bold text-panna-pink">— {review.author}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contacto" className="bg-panna-black text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-panna-pink rounded-full flex items-center justify-center">
                  <IceCream className="text-white w-6 h-6" />
                </div>
                <span className="text-white font-heading text-xl font-bold">
                  PANNA <span className="text-panna-pink font-light">CIOCCOLATO</span>
                </span>
              </div>
              <p className="text-white/60 mb-8 leading-relaxed">
                El auténtico espíritu del gelato italiano en el sur de Tenerife. Calidad artesanal y servicio impecable para residentes y visitantes.
              </p>
              <div className="flex gap-4">
                <a href="https://instagram.com/pannacioccolato_elmedano" target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/5 hover:bg-panna-pink transition-colors rounded-full flex items-center justify-center">
                  <Instagram size={20} />
                </a>
                <a href="https://facebook.com/pannacioccolatogelateria" target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/5 hover:bg-panna-pink transition-colors rounded-full flex items-center justify-center">
                  <Facebook size={20} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 border-b border-white/10 pb-2">Enlaces Rápidos</h4>
              <ul className="space-y-4 text-white/60">
                <li><a href="#inicio" className="hover:text-panna-pink transition-colors">Inicio</a></li>
                <li><a href="#sabores" className="hover:text-panna-pink transition-colors">Nuestros Sabores</a></li>
                <li><a href="#pedido" className="hover:text-panna-pink transition-colors">Pedido Takeaway</a></li>
                <li><a href="#eventos" className="hover:text-panna-pink transition-colors">Eventos & Catering</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 border-b border-white/10 pb-2">Contacto & Ubicación</h4>
              <ul className="space-y-4 text-white/60 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="text-panna-pink shrink-0" size={18} />
                  <span>Calle Carmen Nóbrega, 1,<br />38612 El Médano, Tenerife</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="text-panna-pink" size={18} />
                  <span>+34 604 37 66 04</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="text-panna-pink" size={18} />
                  <span>Abierto todos los días:<br />10:00 – 22:00</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 border-b border-white/10 pb-2">Novedades</h4>
              <p className="text-sm text-white/60 mb-4">Síguenos en redes sociales para ver los nuevos sabores de temporada.</p>
              <a 
                href="https://wa.me/34604376604" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-2 bg-panna-pink text-white w-full py-4 rounded-xl justify-center font-bold hover:scale-105 transition-transform"
              >
                <MessageCircle size={18} /> WHATSAPP DIRECTO
              </a>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-white/40 text-xs">
            <p>© 2024 Heladería Panna Cioccolato. Todos los derechos reservados.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-panna-pink">Privacidad</a>
              <a href="#" className="hover:text-panna-pink">Aviso Legal</a>
              <a href="#" className="hover:text-panna-pink">Cookies</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Sticky Button for Mobile */}
      <div className="fixed bottom-6 right-6 md:hidden z-[100]">
        <button 
          onClick={() => sendWhatsApp('takeaway')}
          className="bg-green-500 text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center animate-bounce hover:animate-none group relative"
        >
          <MessageCircle size={32} />
          <span className="absolute -top-12 right-0 bg-panna-black text-white text-[10px] py-1 px-3 rounded-full font-bold whitespace-nowrap shadow-lg">
            ¡PIDE POR AQUÍ! 🍦
          </span>
        </button>
      </div>
    </div>
  );
}
