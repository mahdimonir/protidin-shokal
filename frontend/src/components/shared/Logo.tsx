import Link from "next/link";
import Image from "next/image";
interface LogoProps {
  className?: string;
  imageClassName?: string;
}

export const Logo = ({
  className = "flex items-center gap-1.5 group",
  imageClassName = "h-10 w-auto object-contain"
}: LogoProps) => (
  <Link href="/" className={className}>
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
      <circle cx="24" cy="24" r="10" fill="#e5001a" />
      <g stroke="#e5001a" strokeWidth="2.5" strokeLinecap="round">
        <line x1="24" y1="2" x2="24" y2="9" />
        <line x1="24" y1="39" x2="24" y2="46" />
        <line x1="2" y1="24" x2="9" y2="24" />
        <line x1="39" y1="24" x2="46" y2="24" />
        <line x1="7.5" y1="7.5" x2="12.5" y2="12.5" />
        <line x1="35.5" y1="35.5" x2="40.5" y2="40.5" />
        <line x1="40.5" y1="7.5" x2="35.5" y2="12.5" />
        <line x1="12.5" y1="35.5" x2="7.5" y2="40.5" />
      </g>
    </svg>
    <div className="leading-none flex flex-col justify-center">
      <Image src="/logo.png" alt="Protidin Shokal" width={300} height={70} className={imageClassName} priority />
    </div>
  </Link>
);
