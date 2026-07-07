'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface Event {
  id: string;
  title: string;
  slug: string;
  date: string;
  time: string;
  location: string;
  image: string;
  attendees: number;
  maxAttendees: number;
  category: string;
  price: string;
}

interface EventsSectionProps {
  events: Event[];
}

export function EventsSection({ events }: EventsSectionProps) {
  return (
    <section className="py-20 md:py-28 bg-limestone-light relative overflow-hidden">
      <div className="container-sns relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fire-orange/10 text-fire-orange mb-4">
            <Calendar size={16} />
            <span className="font-oswald text-sm font-semibold uppercase tracking-wider">
              Próximos eventos
            </span>
          </div>
          <h2 className="font-oswald text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal-dark mb-4">
            Talleres y <span className="text-gradient-fire">Catas</span>
          </h2>
          <p className="font-inter text-lg text-earth-stone max-w-2xl mx-auto">
            Aprende de los mejores grillmasters. Eventos exclusivos para apasionados del fuego.
          </p>
        </motion.div>

        {/* Grid de eventos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.slice(0, 3).map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card variant="product" padding="none" hoverable className="h-full group">
                {/* Imagen */}
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/80 via-transparent to-transparent" />
                  
                  {/* Fecha */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-3 text-center shadow-lg">
                    <div className="font-oswald text-2xl font-bold text-fire-orange leading-none">
                      {event.date.split(' ')[0]}
                    </div>
                    <div className="font-inter text-xs text-earth-brown uppercase tracking-wider mt-1">
                      {event.date.split(' ')[1]}
                    </div>
                  </div>

                  {/* Categoría */}
                  <div className="absolute bottom-4 left-4">
                    <Badge variant="heritage">{event.category}</Badge>
                  </div>
                </div>

                {/* Contenido */}
                <CardContent className="p-6">
                  <h3 className="font-oswald text-xl font-bold text-charcoal-dark mb-4 group-hover:text-fire-orange transition-colors duration-300 line-clamp-2">
                    {event.title}
                  </h3>

                  {/* Info */}
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-earth-stone">
                      <Calendar size={16} className="text-fire-orange" />
                      <span className="font-inter text-sm">{event.date} · {event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-earth-stone">
                      <MapPin size={16} className="text-fire-orange" />
                      <span className="font-inter text-sm">{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-earth-stone">
                      <Users size={16} className="text-fire-orange" />
                      <span className="font-inter text-sm">
                        {event.attendees}/{event.maxAttendees} asistentes
                      </span>
                    </div>
                  </div>

                  {/* Precio y CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-limestone-dark/20">
                    <div>
                      <div className="font-oswald text-2xl font-bold text-fire-red">
                        {event.price}
                      </div>
                      <div className="font-inter text-xs text-earth-stone">por persona</div>
                    </div>
                    <Button variant="primary" size="sm" asChild>
                      <Link href={`/eventos/${event.slug}`}>
                        Reservar
                        <ArrowRight size={16} className="ml-2" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Button variant="secondary" size="lg" asChild>
            <Link href="/eventos">
              Ver Todos los Eventos
              <ArrowRight size={20} className="ml-2" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}