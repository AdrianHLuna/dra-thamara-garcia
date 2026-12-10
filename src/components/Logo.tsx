import Image from "next/image";

interface LogoProps {
  className?: string;
  /** Alto en px del ícono — por defecto grande, nunca un ícono diminuto (QA de tamaño de logo). */
  size?: number;
}

/**
 * Logo real de la Dra. Thamara García: silueta de perfil femenino dentro de
 * una luna creciente, con destellos — fondo recortado a transparente (PNG,
 * flood-fill desde los bordes sobre el JPG original) para usarse sobre
 * cualquier color de fondo del sitio.
 */
export default function Logo({ className = "", size = 64 }: LogoProps) {
  return (
    <Image
      src="/brand/logo.png"
      alt="Dra. Thamara García Arce"
      width={size}
      height={size}
      priority
      className={`h-auto w-auto object-contain ${className}`}
      style={{ height: size }}
    />
  );
}
