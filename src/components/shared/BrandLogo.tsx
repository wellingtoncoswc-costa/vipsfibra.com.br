/**
 * Official white Vip's Fibra logo (icon + name + slogan), for dark backgrounds.
 * The image is trimmed to the artwork, so its height is the logo's real height.
 */
export default function BrandLogo({ className = '' }: { className?: string }) {
  return (
    <picture>
      <source srcSet="/logo-white.webp" type="image/webp" />
      <img src="/logo-white.png" alt="Vip's Fibra" width={348} height={240} className={`w-auto ${className}`} />
    </picture>
  )
}
