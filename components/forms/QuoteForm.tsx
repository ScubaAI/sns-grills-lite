'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { quoteFormSchema, type QuoteFormData } from '@/lib/utils/validation';
import { generateWhatsAppLink, generateQuoteMessage, WHATSAPP_NUMBER } from '@/lib/utils/whatsapp';

interface QuoteFormProps {
  productName: string;
  productSlug: string;
}

const usageOptions = [
  { value: 'personal', label: 'Uso Personal (Familia y Amigos)' },
  { value: 'semi-profesional', label: 'Semi-Profesional (Eventos)' },
  { value: 'profesional', label: 'Profesional (Restaurante)' },
  { value: 'comercial', label: 'Comercial (Venta de Alimentos)' },
];

const budgetOptions = [
  { value: 'menos-15k', label: 'Menos de $15,000 MXN' },
  { value: '15k-25k', label: '$15,000 - $25,000 MXN' },
  { value: '25k-40k', label: '$25,000 - $40,000 MXN' },
  { value: 'mas-40k', label: 'Más de $40,000 MXN' },
];

export function QuoteForm({ productName, productSlug }: QuoteFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      message: '',
    },
  });

  const onSubmit = async (data: QuoteFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // 1. Enviar a API de leads (para persistencia en BD)
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          source: 'quote',
          productSlug: productSlug,
          message: data.message,
          metadata: {
            productName,
            budget: data.budget,
            usage: data.usage,
          },
        }),
      });

      if (!response.ok) {
        throw new Error('Error al enviar lead');
      }

      // 2. Generar mensaje de WhatsApp
      const whatsappMessage = generateQuoteMessage({
        ...data,
        productName,
        productSlug,
      });

      // 3. Abrir WhatsApp en nueva pestaña
      const whatsappLink = generateWhatsAppLink({
        phone: WHATSAPP_NUMBER,
        message: whatsappMessage,
      });
      
      window.open(whatsappLink, '_blank');

      // 4. Mostrar éxito
      setSubmitStatus('success');
      reset();
    } catch (error) {
      console.error('Error al enviar cotización:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {submitStatus === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center py-12"
          >
            <CheckCircle size={64} className="text-success mx-auto mb-4" />
            <h3 className="font-oswald text-2xl font-bold text-charcoal-dark mb-2">
              ¡Cotización Enviada!
            </h3>
            <p className="font-inter text-earth-stone mb-6">
              Te contactaremos en menos de 24 horas con tu cotización personalizada.
            </p>
            <Button
              variant="outline"
              onClick={() => setSubmitStatus('idle')}
            >
              Enviar otra cotización
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
          >
            {/* Información del Producto */}
            <div className="p-4 rounded-xl bg-fire-orange/5 border border-fire-orange/20">
              <p className="font-oswald text-xs font-semibold text-fire-orange uppercase tracking-wider mb-1">
                Producto a Cotizar
              </p>
              <p className="font-inter text-sm font-medium text-charcoal-dark">
                {productName}
              </p>
            </div>

            {/* Datos Personales */}
            <div className="space-y-4">
              <h3 className="font-oswald text-lg font-bold text-charcoal-dark mb-4">
                Datos Personales
              </h3>

              <Input
                label="Nombre Completo"
                placeholder="Juan Pérez"
                error={errors.name?.message}
                {...register('name')}
                required
              />

              <Input
                label="Email"
                type="email"
                placeholder="juan@ejemplo.com"
                error={errors.email?.message}
                {...register('email')}
                required
              />

              <Input
                label="Teléfono / WhatsApp"
                type="tel"
                placeholder="999 123 4567"
                error={errors.phone?.message}
                {...register('phone')}
                required
              />
            </div>

            {/* Información de Uso */}
            <div className="space-y-4">
              <h3 className="font-oswald text-lg font-bold text-charcoal-dark mb-4">
                Información de Uso
              </h3>

              <Select
                label="¿Para qué usarás la parrilla?"
                placeholder="Selecciona el tipo de uso"
                options={usageOptions}
                error={errors.usage?.message}
                {...register('usage')}
                required
              />

              <Select
                label="¿Cuál es tu presupuesto?"
                placeholder="Selecciona tu rango de presupuesto"
                options={budgetOptions}
                error={errors.budget?.message}
                {...register('budget')}
                required
              />
            </div>

            {/* Mensaje Adicional */}
            <div className="space-y-2">
              <label className="block font-oswald text-sm font-semibold text-earth-brown uppercase tracking-wider">
                Mensaje Adicional (Opcional)
              </label>
              <textarea
                {...register('message')}
                rows={4}
                placeholder="Cuéntanos más sobre lo que necesitas..."
                className="w-full px-4 py-3 rounded-xl border border-limestone-dark/40 bg-white font-inter text-sm text-charcoal-light placeholder:text-earth-stone/60 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fire-orange focus-visible:ring-offset-2 focus-visible:ring-offset-limestone-light resize-none"
                maxLength={500}
              />
              {errors.message && (
                <p className="font-inter text-xs text-error flex items-center gap-1">
                  <AlertCircle size={14} />
                  {errors.message.message}
                </p>
              )}
            </div>

            {/* Error General */}
            {submitStatus === 'error' && (
              <div className="p-4 rounded-xl bg-error/10 border border-error/20">
                <p className="font-inter text-sm text-error flex items-center gap-2">
                  <AlertCircle size={16} />
                  Hubo un error al enviar la cotización. Por favor intenta de nuevo.
                </p>
              </div>
            )}

            {/* Botón de Envío */}
            <Button
              type="submit"
              variant="primary"
              size="xl"
              className="w-full"
              disabled={isSubmitting}
              loading={isSubmitting}
              leftIcon={isSubmitting ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
            >
              {isSubmitting ? 'Enviando...' : 'Enviar Cotización'}
            </Button>

            {/* Nota de privacidad */}
            <p className="font-inter text-xs text-earth-stone text-center">
              Al enviar este formulario, aceptas nuestra política de privacidad.
              Tus datos están seguros y no serán compartidos con terceros.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}