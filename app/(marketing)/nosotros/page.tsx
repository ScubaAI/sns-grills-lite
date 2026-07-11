// app/(marketing)/nosotros/page.tsx
import { Metadata } from 'next';
import { client } from '@/sanity/lib/client';
import { groq } from 'next-sanity';
import { SanityImage } from '@/components/sanity/SanityImage';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { Badge } from '@/components/ui/Badge';
import { Flame, Award, Users, Heart, Instagram, Facebook } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Nosotros | Los Grillmasters de SnS',
  description:
    'Conoce al equipo detrás de SnS Grills Mérida. Pasión, tradición y experiencia en cada asador.',
};

export const revalidate = 3600;

const GRILLMASTERS_QUERY = groq`*[_type == "grillmaster"] | order(order asc) {
  _id,
  name,
  role,
  specialty,
  bio,
  image,
  socialLinks
}`;

export default async function NosotrosPage() {
  const grillmasters = await client.fetch(GRILLMASTERS_QUERY);

  return (
    <main className="min-h-screen bg-limestone-light dark:bg-charcoal-dark">
      {/* ═══════ HERO NARRATIVO ═══════ */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="container-sns relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <Badge variant="heritage" className="mb-6">
                Nuestra Historia
              </Badge>
              <h1 className="font-oswald text-5xl md:text-7xl font-bold text-charcoal-dark dark:text-limestone-light mb-6 leading-tight">
                Más que asadores,
                <span className="block text-fire-orange">somos familia.</span>
              </h1>
              <div className="space-y-4 font-inter text-lg text-earth-brown dark:text-limestone-medium leading-relaxed">
                <p>
                  SnS Grills nació en Mérida con una misión simple: traer la
                  auténtica experiencia de parrilla americana al corazón de
                  Yucatán.
                </p>
                <p>
                  Creemos que el fuego une a las personas. Cada asador que
                  vendemos no es solo metal y cerámica; es el centro de futuras
                  memorias, domingos familiares y amistades forjadas entre brasas.
                </p>
              </div>

              {/* Stats rápidos */}
              <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-limestone-dark/30 dark:border-charcoal-light/30">
                {[
                  { icon: Flame, label: 'Años de Fuego', value: '5+' },
                  { icon: Users, label: 'Familias Felices', value: '500+' },
                  { icon: Award, label: 'Eventos', value: '50+' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center lg:text-left">
                    <stat.icon className="w-8 h-8 text-fire-orange mx-auto lg:mx-0 mb-2" />
                    <p className="font-oswald text-3xl font-bold text-charcoal-dark dark:text-limestone-light">
                      {stat.value}
                    </p>
                    <p className="font-inter text-xs uppercase tracking-wider text-earth-stone dark:text-limestone-dark">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Imagen decorativa del equipo/fuego */}
            <ScrollReveal delay={0.2}>
              <div className="relative aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-fire-orange/20">
                {/* Placeholder hasta tener foto real del equipo */}
                <div className="absolute inset-0 bg-gradient-to-br from-earth-clay to-charcoal-dark flex items-center justify-center">
                   <Flame className="w-32 h-32 text-fire-orange/30 animate-pulse" />
                </div>
                {/* TODO: Reemplazar con SanityImage cuando haya foto de equipo */}
                {/* <SanityImage source={teamPhoto} alt="Equipo SnS Grills" fill /> */}
                
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/80 via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <p className="font-playfair text-2xl italic text-limestone-light">
                    "El fuego no solo cocina alimentos, cocina recuerdos."
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══════ EQUIPO / GRILLMASTERS ═══════ */}
      <section className="py-20 bg-limestone-medium/50 dark:bg-charcoal-light/20">
        <div className="container-sns">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-oswald text-4xl md:text-5xl font-bold text-charcoal-dark dark:text-limestone-light mb-4">
              Conoce a los <span className="text-fire-orange">Grillmasters</span>
            </h2>
            <p className="font-inter text-lg text-earth-brown dark:text-limestone-medium">
              Expertos apasionados listos para asesorarte en tu próxima compra o
              enseñarte a dominar el fuego.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {grillmasters.map((member, index) => (
              <ScrollReveal key={member._id} delay={index * 0.1}>
                <div className="group relative bg-white dark:bg-charcoal-dark rounded-2xl overflow-hidden border border-limestone-dark/30 dark:border-charcoal-light/30 shadow-lg hover:shadow-2xl hover:shadow-fire-orange/15 transition-all duration-500 hover:-translate-y-2 h-full flex flex-col">
                  {/* Foto */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-limestone-medium dark:bg-charcoal-light">
                    {member.image ? (
                      <SanityImage
                        source={member.image}
                        alt={member.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        sizes="(max-width: 768px) 100vw, 25vw"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Users className="w-16 h-16 text-earth-stone/30" />
                      </div>
                    )}
                    
                    {/* Overlay gradiente */}
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/90 via-charcoal-dark/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                    
                    {/* Nombre sobre imagen (móvil/tablet) o visible siempre */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <p className="font-oswald text-2xl font-bold text-white mb-1">
                        {member.name}
                      </p>
                      <p className="font-inter text-sm text-fire-orange font-medium uppercase tracking-wider">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  {/* Info (visible en desktop principalmente, o expandida) */}
                  <div className="p-6 flex-1 flex flex-col">
                    {member.specialty && (
                      <Badge variant="certified" className="self-start mb-3 text-xs">
                        🏆 {member.specialty}
                      </Badge>
                    )}
                    
                    <p className="font-inter text-sm text-earth-brown dark:text-limestone-medium line-clamp-4 mb-4 flex-grow">
                      {member.bio || 'Apasionado por el fuego y la buena comida.'}
                    </p>

                    {/* Social Links */}
                    {member.socialLinks && member.socialLinks.length > 0 && (
                      <div className="flex gap-3 pt-4 border-t border-limestone-dark/20 dark:border-charcoal-light/20">
                        {member.socialLinks.map((link: any) => (
                          <a
                            key={link.platform}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-full bg-limestone-medium dark:bg-charcoal-light text-earth-stone dark:text-limestone-dark hover:bg-fire-orange hover:text-white transition-all duration-300"
                            aria-label={link.platform}
                          >
                            {link.platform === 'instagram' && <Instagram size={16} />}
                            {link.platform === 'facebook' && <Facebook size={16} />}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          
          {grillmasters.length === 0 && (
             <div className="text-center py-12">
               <p className="font-inter text-earth-stone">Próximamente conocerás al equipo.</p>
             </div>
          )}
        </div>
      </section>

      {/* ═══════ VALORES / MANIFIESTO ═══════ */}
      <section className="py-20 bg-charcoal-dark text-limestone-light relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           {/* Patrón sutil o textura de humo */}
           <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-fire-orange/20 via-transparent to-transparent" />
        </div>
        
        <div className="container-sns relative z-10">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            {[
              {
                icon: Heart,
                title: 'Pasión Auténtica',
                desc: 'No vendemos parrillas, compartimos un estilo de vida. Cada producto lo hemos probado y aprobado nosotros mismos.',
              },
              {
                icon: Award,
                title: 'Calidad Sin Compromisos',
                desc: 'Solo trabajamos con marcas que respetan la ingeniería y la tradición. SnS, Slow \'N Sear y los mejores accesorios.',
              },
              {
                icon: Users,
                title: 'Comunidad Primero',
                desc: 'Nuestros clientes son familia. Soporte post-venta real, talleres gratuitos y asesoría honesta siempre.',
              },
            ].map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 0.2}>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-fire-orange/10 flex items-center justify-center mb-6 text-fire-orange">
                    <value.icon size={32} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-oswald text-2xl font-bold mb-4">{value.title}</h3>
                  <p className="font-inter text-limestone-medium leading-relaxed opacity-80">
                    {value.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}