import type { Metadata } from 'next';
import { FlameReveal, StoneReveal, CinematicReveal } from '@/components/animations';
import { DemoForm } from '@/components/forms/DemoForm';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { 
  Flame, 
  Clock, 
  Users, 
  CheckCircle, 
  Calendar, 
  MapPin, 
  MessageCircle,
  Star,
  Shield,
  Zap
} from 'lucide-react';

// ============================================
// 📊 METADATA
// ============================================

export const metadata: Metadata = {
  title: 'Agenda tu Demostración Gratuita | SnS Grills Mérida',
  description:
    'Ven a nuestro showroom en Mérida y prueba nuestras parrillas artesanales en vivo. Asesoría personalizada, sin compromiso. Agenda tu cita ahora.',
  keywords: [
    'demostración parrillas mérida',
    'asesoría parrilla yucatán',
    'probar kamado mérida',
    'showroom parrillas mérida',
    'demostración gratuita sns grills',
  ],
  openGraph: {
    title: 'Agenda tu Demostración Gratuita | SnS Grills Mérida',
    description: 'Prueba nuestras parrillas en vivo. Asesoría personalizada sin compromiso.',
    url: '/asesoria',
  },
};

// ============================================
// 🏗️ COMPONENTE PRINCIPAL
// ============================================

export default function AsesoriaPage() {
  return (
    <div className="min-h-screen bg-limestone-light pb-20">
      
      {/* ============================================
          HERO SECTION
          ============================================ */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-br from-charcoal-dark via-charcoal-light to-charcoal-dark">
        {/* Efectos de fondo */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-fire-orange rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-fire-red rounded-full blur-3xl" />
        </div>

        <div className="container-sns relative z-10 text-center">
          <FlameReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fire-orange/20 text-fire-orange mb-6 border border-fire-orange/30">
              <Calendar size={16} />
              <span className="font-oswald text-xs font-bold uppercase tracking-widest">
                Demostración Gratuita
              </span>
            </div>
          </FlameReveal>

          <FlameReveal delay={0.1}>
            <h1 className="font-oswald text-5xl md:text-6xl lg:text-7xl font-bold text-limestone-light mb-6 leading-tight">
              Vive la Experiencia del{' '}
              <span className="text-gradient-fire">Fuego</span>
            </h1>
          </FlameReveal>

          <FlameReveal delay={0.2}>
            <p className="font-inter text-lg md:text-xl text-limestone-medium max-w-3xl mx-auto mb-8 leading-relaxed">
              Agenda una demostración personalizada en nuestro showroom de Mérida. 
              Prueba nuestras parrillas en vivo, resuelve todas tus dudas y descubre 
              por qué somos los favoritos de los grillmasters yucatecos.
            </p>
          </FlameReveal>

          <FlameReveal delay={0.3}>
            <div className="flex flex-wrap justify-center gap-6 text-limestone-light/80">
              <div className="flex items-center gap-2">
                <CheckCircle size={18} className="text-success" />
                <span className="font-inter text-sm">100% Gratuito</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={18} className="text-success" />
                <span className="font-inter text-sm">Sin Compromiso</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={18} className="text-success" />
                <span className="font-inter text-sm">Asesoría Personalizada</span>
              </div>
            </div>
          </FlameReveal>
        </div>
      </section>

      {/* ============================================
          SECCIÓN PRINCIPAL: BENEFICIOS + CALENDARIO
          ============================================ */}
      <section className="py-16 md:py-24">
        <div className="container-sns">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            
            {/* Columna Izquierda: Beneficios (2/5) */}
            <div className="lg:col-span-2 space-y-6">
              <StoneReveal>
                <div className="sticky top-28">
                  <h2 className="font-oswald text-3xl md:text-4xl font-bold text-charcoal-dark mb-6">
                    ¿Qué incluye tu <span className="text-fire-orange">Demo</span>?
                  </h2>

                  <div className="space-y-4">
                    {[
                      {
                        icon: Flame,
                        title: 'Prueba en Vivo',
                        description: 'Enciende y cocina con nuestras parrillas. Siente la diferencia.',
                      },
                      {
                        icon: Users,
                        title: 'Asesoría Experta',
                        description: 'Nuestros grillmasters te guían según tu estilo y necesidades.',
                      },
                      {
                        icon: Clock,
                        title: '60 Minutos',
                        description: 'Tiempo suficiente para explorar, preguntar y decidir.',
                      },
                      {
                        icon: MapPin,
                        title: 'Showroom en Mérida',
                        description: 'Visita nuestro espacio en García Ginerés. Estacionamiento disponible.',
                      },
                      {
                        icon: Shield,
                        title: 'Sin Presión',
                        description: 'Ven a aprender, no a comprar. La decisión es tuya.',
                      },
                    ].map((item, index) => {
                      const Icon = item.icon;
                      return (
                        <div 
                          key={index}
                          className="flex items-start gap-4 p-4 rounded-xl bg-white border border-limestone-dark/20 hover:border-fire-orange/30 transition-all duration-300"
                        >
                          <div className="p-3 rounded-lg bg-fire-orange/10 text-fire-orange flex-shrink-0">
                            <Icon size={24} />
                          </div>
                          <div>
                            <h3 className="font-oswald text-lg font-bold text-charcoal-dark mb-1">
                              {item.title}
                            </h3>
                            <p className="font-inter text-sm text-earth-stone leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Testimonio rápido */}
                  <div className="mt-8 p-6 rounded-xl bg-gradient-to-br from-fire-orange/5 to-fire-red/5 border border-fire-orange/20">
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} className="text-fire-yellow fill-fire-yellow" />
                      ))}
                    </div>
                    <p className="font-playfair text-lg italic text-charcoal-dark mb-3">
                      "La demostración me convenció en 5 minutos. La calidad de las parrillas es increíble y el equipo muy profesional."
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-earth-sand flex items-center justify-center font-oswald font-bold text-earth-brown">
                        CM
                      </div>
                      <div>
                        <p className="font-oswald text-sm font-bold text-charcoal-dark">
                          Carlos Méndez
                        </p>
                        <p className="font-inter text-xs text-earth-stone">
                          Grillmaster · Mérida
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </StoneReveal>
            </div>

            {/* Columna Derecha: Calendario (3/5) */}
            <div className="lg:col-span-3">
              <StoneReveal delay={0.2}>
                <Card variant="default" padding="none" className="overflow-hidden">
                  <CardContent className="p-0">
                    {/* Header del calendario */}
                    <div className="p-6 md:p-8 bg-gradient-to-br from-fire-orange/10 to-fire-red/10 border-b border-limestone-dark/20">
                      <div className="flex items-center gap-3 mb-2">
                        <Calendar size={24} className="text-fire-orange" />
                        <h3 className="font-oswald text-2xl font-bold text-charcoal-dark">
                          Agenda tu Cita
                        </h3>
                      </div>
                      <p className="font-inter text-sm text-earth-stone">
                        Selecciona el día y hora que mejor te convenga. Recibirás confirmación por email y WhatsApp.
                      </p>
                    </div>

                    {/* Embed de Cal.com */}
                    <div className="p-4 md:p-6">
                      <DemoForm />
                    </div>
                  </CardContent>
                </Card>
              </StoneReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECCIÓN: QUÉ ESPERAR
          ============================================ */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-limestone-light to-limestone-medium">
        <div className="container-sns">
          <CinematicReveal>
            <div className="text-center mb-12">
              <h2 className="font-oswald text-4xl md:text-5xl font-bold text-charcoal-dark mb-4">
                Tu Experiencia <span className="text-gradient-fire">Paso a Paso</span>
              </h2>
              <p className="font-inter text-lg text-earth-stone max-w-2xl mx-auto">
                Así será tu visita a nuestro showroom
              </p>
            </div>
          </CinematicReveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {
                step: '01',
                title: 'Agenda',
                description: 'Elige el día y hora que mejor te convenga desde nuestro calendario.',
                icon: Calendar,
              },
              {
                step: '02',
                title: 'Confirma',
                description: 'Recibirás un email y WhatsApp con los detalles y cómo llegar.',
                icon: MessageCircle,
              },
              {
                step: '03',
                title: 'Visita',
                description: 'Ven a nuestro showroom y prueba las parrillas en vivo con nuestros expertos.',
                icon: MapPin,
              },
              {
                step: '04',
                title: 'Decide',
                description: 'Sin presión. Si te convence, te ayudamos con el proceso de compra.',
                icon: CheckCircle,
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <StoneReveal key={index} delay={index * 0.1}>
                  <div className="relative p-6 rounded-2xl bg-white border border-limestone-dark/20 hover:border-fire-orange/30 transition-all duration-300 group">
                    {/* Número de paso */}
                    <div className="absolute -top-4 -left-2 font-oswald text-6xl font-bold text-fire-orange/10 group-hover:text-fire-orange/20 transition-colors">
                      {item.step}
                    </div>

                    {/* Icono */}
                    <div className="relative z-10 mb-4">
                      <div className="inline-flex p-3 rounded-xl bg-fire-orange/10 text-fire-orange group-hover:bg-fire-orange group-hover:text-white transition-all duration-300">
                        <Icon size={24} />
                      </div>
                    </div>

                    {/* Contenido */}
                    <h3 className="font-oswald text-xl font-bold text-charcoal-dark mb-2">
                      {item.title}
                    </h3>
                    <p className="font-inter text-sm text-earth-stone leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </StoneReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================
          SECCIÓN: FAQ
          ============================================ */}
      <section className="py-16 md:py-24">
        <div className="container-sns max-w-4xl">
          <CinematicReveal>
            <div className="text-center mb-12">
              <h2 className="font-oswald text-4xl md:text-5xl font-bold text-charcoal-dark mb-4">
                Preguntas <span className="text-gradient-fire">Frecuentes</span>
              </h2>
            </div>
          </CinematicReveal>

          <div className="space-y-4">
            {[
              {
                question: '¿La demostración tiene algún costo?',
                answer: 'No, la demostración es 100% gratuita. Nuestro objetivo es que conozcas nuestras parrillas y resuelvas todas tus dudas sin ningún compromiso de compra.',
              },
              {
                question: '¿Cuánto dura la demostración?',
                answer: 'La sesión dura aproximadamente 60 minutos, tiempo suficiente para que explores las parrillas, hagas preguntas y veas una demostración de cocción en vivo.',
              },
              {
                question: '¿Puedo llevar a mi familia o amigos?',
                answer: '¡Por supuesto! De hecho, lo recomendamos. La experiencia del asado es para compartir. Solo indícanos cuántas personas vendrán al agendar tu cita.',
              },
              {
                question: '¿Qué debo llevar a la demostración?',
                answer: 'Solo tus ganas de aprender. Nosotros nos encargamos de todo: parrillas, carbón, alimentos para la demostración y toda la información que necesites.',
              },
              {
                question: '¿Dónde está ubicado el showroom?',
                answer: 'Estamos en la colonia García Ginerés, Mérida. Te enviaremos la ubicación exacta y las indicaciones para llegar por email y WhatsApp después de que agendes tu cita.',
              },
              {
                question: '¿Puedo cancelar o reprogramar mi cita?',
                answer: 'Sí, puedes cancelar o reprogramar hasta 24 horas antes de tu cita sin ningún problema. Solo usa el link que te enviamos en el email de confirmación.',
              },
            ].map((faq, index) => (
              <StoneReveal key={index} delay={index * 0.05}>
                <details className="group p-6 rounded-2xl bg-white border border-limestone-dark/20 hover:border-fire-orange/30 transition-all duration-300">
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <h3 className="font-oswald text-lg font-bold text-charcoal-dark pr-8">
                      {faq.question}
                    </h3>
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-fire-orange/10 flex items-center justify-center group-open:bg-fire-orange group-open:text-white transition-all duration-300">
                      <svg
                        className="w-4 h-4 transform group-open:rotate-180 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </summary>
                  <p className="mt-4 font-inter text-sm text-earth-stone leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              </StoneReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          CTA ALTERNATIVO: WHATSAPP
          ============================================ */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-success/5 to-success/10 border-t border-success/20">
        <div className="container-sns max-w-4xl text-center">
          <CinematicReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/20 text-success mb-6 border border-success/30">
              <MessageCircle size={16} />
              <span className="font-oswald text-xs font-bold uppercase tracking-wider">
                ¿Prefieres WhatsApp?
              </span>
            </div>

            <h2 className="font-oswald text-3xl md:text-4xl font-bold text-charcoal-dark mb-4">
              Agenda por <span className="text-success">WhatsApp</span>
            </h2>
            <p className="font-inter text-lg text-earth-stone mb-8 max-w-2xl mx-auto">
              Si prefieres hablar directamente con nosotros, escríbenos por WhatsApp y te ayudamos a agendar tu demostración.
            </p>

            <Button variant="primary" size="xl" asChild className="bg-success hover:bg-success/90 shadow-xl shadow-success/30">
              <a 
                href="https://wa.me/5219991234567?text=Hola,%20me%20gustaría%20agendar%20una%20demostración%20de%20parrillas"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={20} className="mr-2" />
                Escribir por WhatsApp
              </a>
            </Button>
          </CinematicReveal>
        </div>
      </section>
    </div>
  );
}