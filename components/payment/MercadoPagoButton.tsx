'use client';

import { useState } from 'react';
import { CreditCard, ExternalLink, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface MercadoPagoButtonProps {
  productName: string;
  productSlug?: string;
  amount: number;
  customerEmail?: string;
  customerName?: string;
  quantity?: number;
  description?: string;
  className?: string;
  children?: React.ReactNode;
}

export function MercadoPagoButton({
  productName,
  productSlug,
  amount,
  customerEmail,
  customerName,
  quantity = 1,
  description,
  className,
  children,
}: MercadoPagoButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePayment = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/mercadopago', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productName,
          productSlug,
          amount,
          customerEmail,
          customerName,
          quantity,
          description: description || productName,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(result.error || 'Error al crear la preferencia de pago');
      }

      const initPoint = result.data.initPoint || result.data.sandboxInitPoint;
      if (initPoint) {
        window.location.href = initPoint;
      } else {
        throw new Error('No se recibió el enlace de pago');
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error desconocido';
      setError(message);
      console.error('[MercadoPagoButton] Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={className}>
      <Button
        variant="secondary"
        size="xl"
        onClick={handlePayment}
        loading={loading}
        disabled={loading || amount <= 0}
        className="w-full"
      >
        {loading ? (
          <>
            <Loader2 size={20} className="animate-spin" />
            Preparando pago...
          </>
        ) : (
          <>
            <CreditCard size={20} />
            {children || 'Pagar con Mercado Pago'}
            <ExternalLink size={16} />
          </>
        )}
      </Button>

      {error && (
        <p className="mt-2 text-sm text-error text-center font-inter">
          {error}
        </p>
      )}
    </div>
  );
}
