import logoAsset from "@/assets/logo-vivi.png.asset.json";

export function BrandLogo({ className = "size-16" }: { className?: string }) {
  return (
    <img
      src={logoAsset.url}
      alt="De Moda con Vivi"
      className={`shrink-0 object-contain ${className}`}
      width={121}
      height={115}
    />
  );
}