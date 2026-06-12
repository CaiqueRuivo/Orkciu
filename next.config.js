/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Permite usar os SVGs locais de placeholder com o componente <Image>.
    // Quando as fotos reais do produto forem adicionadas (jpg/png/webp), isso pode ser removido.
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

module.exports = nextConfig;
