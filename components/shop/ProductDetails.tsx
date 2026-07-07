'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils/cn';

interface Product {
  description: string;
  specs?: { label: string; value: string }[];
}

interface ProductDetailsProps {
  product: Product;
}

const defaultSpecs = [
  { label: "Material", value: "Cerámica refractaria de alta densidad" },
  { label: "Diámetro", value: "54 cm (21 pulgadas)" },
  { label: "Área de cocción", value: "2,268 cm²" },
  { label: "Peso", value: "95 kg" },
  { label: "Garantía", value: "2 años contra defectos de fábrica" },
  { label: "Origen", value: "Diseño USA / Distribución oficial México" },
];

export function ProductDetails({ product }: ProductDetailsProps) {
  const [activeTab, setActiveTab] = useState<'descripcion' | 'especificaciones' | 'envios'>('descripcion');

  const specs = product.specs || defaultSpecs;

  return (
    <div className="bg-white rounded-2xl border border-limestone-dark/20 shadow-sm overflow-hidden">
      {/* Tabs Header */}
      <div className="flex border-b border-limestone-dark/20 overflow-x-auto scrollbar-hide">
        {[
          { id: 'descripcion', label: 'Descripción' },
          { id: 'especificaciones', label: 'Especificaciones' },
          { id: 'envios', label: 'Envíos y Garantía' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "flex-1 min-w-max px-6 py-4 font-oswald text-sm font-semibold uppercase tracking-wider transition-all duration-300 border-b-2",
              activeTab === tab.id
                ? "text-fire-orange border-fire-orange bg-fire-orange/5"
                : "text-earth-stone border-transparent hover:text-charcoal-dark hover:bg-limestone-light"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tabs Content */}
      <div className="p-6 md:p-10">
        {activeTab === 'descripcion' && (
          <div className="prose prose-lg max-w-none font-inter text-earth-brown leading-relaxed">
            <p>{product.description}</p>
            <p className="mt-4">
              La Kamado Cerámica SnS 21" es la parrilla definitiva para el grillmaster exigente. 
              Su construcción en cerámica refractaria permite mantener temperaturas estables durante horas, 
              ideal para cocción lenta (low & slow) o sellado a altas temperaturas (hasta 400°C).
            </p>
            <ul className="list-disc pl-5 mt-4 space-y-2">
              <li>Sistema de flujo de aire preciso para control total de temperatura.</li>
              <li>Rejilla de acero inoxidable grado alimenticio.</li>
              <li>Termómetro integrado en la tapa.</li>
              <li>Compatible con el inserto Slow 'N Sear para cocción en dos zonas.</li>
            </ul>
          </div>
        )}

        {activeTab === 'especificaciones' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {specs.map((spec, index) => (
              <div 
                key={index} 
                className="flex justify-between items-center p-4 rounded-xl bg-limestone-light border border-limestone-dark/10"
              >
                <span className="font-oswald text-sm font-semibold text-earth-stone uppercase tracking-wider">
                  {spec.label}
                </span>
                <span className="font-inter text-sm font-medium text-charcoal-dark text-right">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'envios' && (
          <div className="space-y-6 font-inter text-earth-brown">
            <div>
              <h3 className="font-oswald text-xl font-bold text-charcoal-dark mb-2">🚚 Envíos en la Península de Yucatán</h3>
              <p>Realizamos entregas personales en Mérida y alrededores sin costo adicional. Para envíos a Cancún, Playa del Carmen, Valladolid y resto de la península, cotizamos según el volumen y peso del producto.</p>
            </div>
            <div>
              <h3 className="font-oswald text-xl font-bold text-charcoal-dark mb-2">️ Garantía Oficial SnS Grills</h3>
              <p>Todos nuestros productos cuentan con garantía directa de fábrica de 2 años contra defectos de manufactura. Al ser distribuidores oficiales, gestionamos cualquier reclamación directamente con la casa matriz en USA.</p>
            </div>
            <div>
              <h3 className="font-oswald text-xl font-bold text-charcoal-dark mb-2">💳 Pagos con Bitcoin</h3>
              <p>Aceptamos Bitcoin vía Lightning Network y On-Chain a través de nuestro BTCPay Server. Los pagos con Bitcoin reciben un 5% de descuento automático sobre el precio publicado.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}