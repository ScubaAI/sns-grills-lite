// app/(marketing)/eventos/page.tsx
import Link from 'next/link';
import { Metadata } from 'next';
import { client } from '@/sanity/lib/client';
import { getAllEvents } from '@/sanity/lib/queries/events';
import { SanityImage } from '@/components/sanity/SanityImage';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Calendar, MapPin, Clock, ArrowRight, Flame } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export const metadata: Metadata = {
  title: 'Eventos y Talleres | SnS Grills Mérida',
  description:
    'Talleres de parrilla, catas y encuentros de grillmasters en Mérida. Aprende, comparte y enciende el fuego con nosotros.',
};

export const revalidate = 3600;

export default async function EventosPage() {
  const events = await client.fetch(getAllEvents);

  // Separar eventos futuros vs pasados (opcional, aquí mostramos todos ordenados)
  const upcomingEvents = events.filter(
    (e) => new Date(e.date) >= new Date()
  );
  const pastEvents = events.filter((e) => new Date(e.date) < new Date());

  return (
    <main className="min-h-screen bg-limestone-light dark:bg-charcoal-dark">
      {/* ═══════ HERO SECTION ═══════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-earth-sand via-limestone-light to-earth-sand dark:from-charcoal-dark dark:via-charcoal-light dark:to-charcoal-dark py-20 md:py-32">
        <div className="container-sns relative z-10">
          <ScrollReveal>
            <div className="max-w-3xl">
              <Badge variant="featured" className="mb-6">
                🔥 Comunidad Asadera
              </Badge>
              <h1 className="font-oswald text-5xl md:text-7xl font-bold text-charcoal-dark dark:text-limestone-light mb-6 leading-tight">
                Eventos &
                <span className="block text-fire-orange">Talleres</span>
              </h1>
              <p className="font-inter text-xl md:text-2xl text-earth-brown dark:text-limestone-medium leading-relaxed">
                Encuentros presenciales para aprender técnicas, probar nuevos
                asadores y compartir la pasión por el fuego vivo.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Decoración */}
        <div className="absolute inset-0 opacity-10 dark:opacity-5 pointer-events-none">
          <div className="absolute top-20 right-10 w-96 h-96 bg-fire-orange rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-fire-red rounded-full blur-3xl" />
        </div>
      </section>

      {/* ═══════ PRÓXIMOS EVENTOS ═══════ */}
      <section className="py-16 md:py-24">
        <div className="container-sns">
          <div className="flex items-center gap-3 mb-12">
            <Flame className="text-fire-orange w-8 h-8" />
            <h2 className="font-oswald text-3xl md:text-4xl font-bold text-charcoal-dark dark:text-limestone-light">
              Próximos Eventos
            </h2>
          </div>

          {upcomingEvents.length === 0 ? (
            <div className="bg-limestone-medium dark:bg-charcoal-light rounded-2xl p-12 text-center border border-limestone-dark/30 dark:border-charcoal-light/30">
              <Calendar className="w-16 h-16 text-earth-stone dark:text-limestone-dark mx-auto mb-4 opacity-50" />
              <h3 className="font-oswald text-2xl font-semibold text-charcoal-dark dark:text-limestone-light mb-2">
                No hay eventos programados
              </h3>
              <p className="font-inter text-earth-stone dark:text-limestone-medium mb-6">
                Estamos preparando nuevas experiencias. ¡Suscríbete al newsletter
                para enterarte primero!
              </p>
              <Button variant="secondary" asChild>
                <Link href="/#newsletter">Suscribirme</Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {upcomingEvents.map((event, index) => (
                <ScrollReveal key={event._id} delay={index * 0.1}>
                  <article className="group h-full bg-white dark:bg-charcoal-dark rounded-2xl overflow-hidden border border-limestone-dark/30 dark:border-charcoal-light/30 shadow-lg hover:shadow-2xl hover:shadow-fire-orange/20 transition-all duration-500 flex flex-col md:flex-row">
                    {/* Imagen */}
                    <div className="relative w-full md:w-2/5 aspect-[16/10] md:aspect-auto overflow-hidden">
                      {event.mainImage ? (
                        <SanityImage
                          source={event.mainImage}
                          alt={event.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                          sizes="(max-width: 768px) 100vw, 40vw"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-fire-orange/20 to-fire-red/20 flex items-center justify-center">
                          <Flame className="w-16 h-16 text-fire-orange/50" />
                        </div>
                      )}
                      {/* Badge de categoría sobre imagen */}
                      {event.category && (
                        <div className="absolute top-4 left-4">
                          <Badge variant="heritage" className="backdrop-blur-sm bg-earth-clay/90 text-white">
                            {event.category}
                          </Badge>
                        </div>
                      )}
                    </div>

                    {/* Contenido */}
                    <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
                      <div>
                        <h3 className="font-oswald text-2xl md:text-3xl font-bold text-charcoal-dark dark:text-limestone-light mb-3 group-hover:text-fire-orange transition-colors duration-300">
                          {event.title}
                        </h3>
                        <p className="font-inter text-base text-earth-stone dark:text-limestone-medium mb-6 line-clamp-3">
                          {event.description}
                        </p>

                        {/* Meta info compacta */}
                        <div className="space-y-2 mb-6">
                          <div className="flex items-center gap-2 text-sm font-medium text-charcoal-dark dark:text-limestone-light">
                            <Calendar size={16} className="text-fire-orange" />
                            <time>
                              {format(new Date(event.date), "EEEE d 'de' MMMM, yyyy", { locale: es })}
                            </time>
                          </div>
                          {event.time && (
                            <div className="flex items-center gap-2 text-sm text-earth-stone dark:text-limestone-medium">
                              <Clock size={16} className="text-fire-orange" />
                              <span>{event.time}</span>
                            </div>
                          )}
                          {event.location && (
                            <div className="flex items-center gap-2 text-sm text-earth-stone dark:text-limestone-medium">
                              <MapPin size={16} className="text-fire-orange" />
                              <span>{event.location}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* CTA + Precio */}
                      <div className="flex items-center justify-between pt-6 border-t border-limestone-dark/20 dark:border-charcoal-light/20">
                        <div>
                          {event.price > 0 ? (
                            <span className="font-oswald text-2xl font-bold text-fire-red">
                              ${event.price.toLocaleString()} MXN
                            </span>
                          ) : (
                            <span className="font-oswald text-lg font-bold text-green-600 dark:text-green-400">
                              Entrada Libre
                            </span>
                          )}
                        </div>
                        {event.registrationUrl && (
                          <Button variant="primary" size="sm" asChild>
                            <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer">
                              Reservar Lugar
                              <ArrowRight size={16} className="ml-2" />
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ═══════ EVENTOS PASADOS (Opcional, colapsado) ═══════ */}
      {pastEvents.length > 0 && (
        <section className="py-16 bg-limestone-medium/50 dark:bg-charcoal-light/30">
          <div className="container-sns">
            <h2 className="font-oswald text-2xl font-bold text-earth-stone dark:text-limestone-dark mb-8">
              Eventos Anteriores
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
              {pastEvents.slice(0, 3).map((event) => (
                <div key={event._id} className="bg-white dark:bg-charcoal-dark rounded-xl overflow-hidden border border-limestone-dark/20 dark:border-charcoal-light/20">
                  {event.mainImage && (
                    <div className="aspect-video relative">
                      <SanityImage source={event.mainImage} alt={event.title} fill sizes="33vw" />
                    </div>
                  )}
                  <div className="p-4">
                    <p className="font-oswald text-lg font-semibold text-charcoal-dark dark:text-limestone-light mb-1">
                      {event.title}
                    </p>
                    <p className="font-inter text-sm text-earth-stone dark:text-limestone-dark">
                      {format(new Date(event.date), 'd MMM yyyy', { locale: es })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}