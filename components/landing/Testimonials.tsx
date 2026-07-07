'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  avatar: string;
  rating: number;
}

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export function Testimonials({ testimonials }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 md:py-28 bg-charcoal-dark relative overflow-hidden">
      {/* Efectos de fondo */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-fire-orange/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fire-red/20 rounded-full blur-3xl" />
      </div>

      <div className="container-sns relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-oswald text-4xl md:text-5xl lg:text-6xl font-bold text-limestone-light mb-4">
            Voces del <span className="text-gradient-fire">Fuego</span>
          </h2>
          <p className="font-inter text-lg text-limestone-medium max-w-2xl mx-auto">
            Lo que dicen nuestros grillmasters sobre su experiencia con SnS Grills.
          </p>
        </motion.div>

        {/* Testimonial principal */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
            >
              <Card variant="glass" padding="lg" className="bg-white/5 border-white/10 backdrop-blur-xl">
                <CardContent className="p-8 md:p-12">
                  {/* Quote icon */}
                  <div className="mb-6">
                    <Quote size={48} className="text-fire-orange/30" />
                  </div>

                  {/* Quote text */}
                  <blockquote className="font-playfair text-2xl md:text-3xl lg:text-4xl text-limestone-light italic leading-relaxed mb-8">
                    "{testimonials[currentIndex].quote}"
                  </blockquote>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={20}
                        className={i < testimonials[currentIndex].rating ? 'text-fire-yellow' : 'text-limestone-dark'}
                        fill={i < testimonials[currentIndex].rating ? 'currentColor' : 'none'}
                      />
                    ))}
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-fire-orange">
                      <Image
                        src={testimonials[currentIndex].avatar}
                        alt={testimonials[currentIndex].author}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-oswald text-xl font-bold text-limestone-light">
                        {testimonials[currentIndex].author}
                      </div>
                      <div className="font-inter text-sm text-limestone-medium">
                        {testimonials[currentIndex].role}
                      </div>
                      <div className="font-inter text-xs text-limestone-dark">
                        📍 {testimonials[currentIndex].location}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="p-3 rounded-full bg-white/10 hover:bg-fire-orange text-limestone-light hover:text-white transition-all duration-300"
              aria-label="Testimonio anterior"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-fire-orange w-8'
                      : 'bg-limestone-dark hover:bg-limestone-medium'
                  }`}
                  aria-label={`Ir al testimonio ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-3 rounded-full bg-white/10 hover:bg-fire-orange text-limestone-light hover:text-white transition-all duration-300"
              aria-label="Siguiente testimonio"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}