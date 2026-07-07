import { StructureBuilder } from 'sanity/structure';

export const structure = (S: StructureBuilder) =>
  S.list()
    .title('SnS Grills Mérida')
    .items([
      // Configuración del Sitio
      S.documentListItem()
        .id('siteSettings')
        .title('⚙️ Configuración del Sitio')
        .schemaType('siteSettings'),
      
      S.divider(),
      
      // Productos
      S.listItem()
        .title('🔥 Productos')
        .child(
          S.documentTypeList('product')
            .title('Productos')
        ),
      
      S.listItem()
        .title('📂 Categorías')
        .child(
          S.documentTypeList('category')
            .title('Categorías')
        ),
      
      S.divider(),
      
      // Blog
      S.listItem()
        .title('📝 Blog')
        .child(
          S.documentTypeList('blogPost')
            .title('Artículos')
        ),
      
      S.listItem()
        .title('👥 Grillmasters')
        .child(
          S.documentTypeList('grillmaster')
            .title('Autores y Clientes')
        ),
      
      S.divider(),
      
      // Testimonios
      S.listItem()
        .title('⭐ Testimonios')
        .child(
          S.documentTypeList('testimonial')
            .title('Testimonios')
        ),
      
      S.divider(),
      
      // FAQ
      S.documentListItem()
        .id('faq')
        .title('❓ Preguntas Frecuentes')
        .schemaType('faq'),
    ]);