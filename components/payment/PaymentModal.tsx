'use client';

import { useState } from 'react';
import { BTCPayPOS } from './BTCPayPOS';

interface PaymentModalProps {
  productName?: string;
  productSlug?: string;
  amount?: number;
  triggerClassName?: string;
  triggerLabel?: string;
}

export function PaymentModal({ 
  productName, 
  productSlug, 
  amount,
  triggerClassName,
  triggerLabel = 'Pagar Ahora'
}: PaymentModalProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={triggerClassName}
      >
        {triggerLabel}
      </button>

      {/* Modal */}
      <BTCPayPOS
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        productName={productName}
        productSlug={productSlug}
        amount={amount}
      />
    </>
  );
}