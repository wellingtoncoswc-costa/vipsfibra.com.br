/**
 * Official white Vip's Fibra logo (icon + name + slogan), for dark backgrounds.
 * The image is trimmed to the artwork, so its height is the logo's real height.
 * Plain PNG on purpose: a <picture> with a WebP source shows nothing at all when
 * the .webp file is missing on the server, instead of falling back to the PNG.
 */
export default function BrandLogo({ className = '' }: { className?: string }) {
  return <img src="/logo-white.png" alt="Vip's Fibra" width={348} height={240} className={`w-auto ${className}`} />
}
