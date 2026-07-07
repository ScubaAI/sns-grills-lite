import type { Metadata } from 'next';
import { SuccessState } from '@/components/payment/SuccessState';
import { PendingState } from '@/components/payment/PendingState';
import { ErrorState } from '@/components/payment/ErrorState';
import { Flame } from 'lucide-react';

// ============================================
// 📊 METADATA
// ============================================

export const metadata: Metadata = {
  title: 'Confirmación de Pago | SnS Grills Mérida',
  description: 'Estado de tu pago y próximos pasos',
  robots: {
    index: false,
    follow: false,
  },
};

// ============================================
// 🎯 TIPOS
// ============================================

interface ConfirmacionPageProps {
  searchParams: Promise<{
    status?: 'success' | 'pending' | 'error' | 'expired';
    method?: 'lightning' | 'onchain' | 'mercadopago' | 'stripe';
    reference?: string;
    amount?: string;
    product?: string;
  }>;
}

// ============================================
// 🏗️ COMPONENTE PRINCIPAL
// ============================================

export default async function ConfirmacionPage({ searchParams }: ConfirmacionPageProps) {
  const params = await searchParams;
  
  const status = params.status || 'success';
  const method = params.method || 'lightning';
  const reference = params.reference || '';
  const amount = params.amount || '';
  const product = params.product || '';

  return (
    <div className="min-h-screen bg-limestone-light flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-2xl">
        
        {/* Header de página */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fire-orange/10 text-fire-orange mb-4">
            <Flame size={16} />
            <span className="font-oswald text-xs font-bold uppercase tracking-widest">
              SnS Grills Mérida
            </span>
          </div>
        </div>

        {/* Estado del pago */}
        {status === 'success' && (
          <SuccessState 
            method={method}
            reference={reference}
            amount={amount}
            product={product}
          />
        )}

        {status === 'pending' && (
          <PendingState 
            method={method}
            reference={reference}
            amount={amount}
            product={product}
          />
        )}

        {(status === 'error' || status === 'expired') && (
          <ErrorState 
            status={status}
            method={method}
            reference={reference}
          />
        )}

        {/* Si no hay status, mostrar estado por defecto */}
        {!status && (
          <SuccessState 
            method="lightning"
            reference=""
            amount=""
            product=""
          />
        )}
      </div>
    </div>
  );
}