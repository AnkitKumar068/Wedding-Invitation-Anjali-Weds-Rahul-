import { Link, useLocation } from 'react-router-dom';
import logo from '@/assets/logo.png';
import topLogo from '@/assets/top_logo.png';
import { cn } from '@/lib/utils';

interface WeddingHeaderProps {
  showNav?: boolean;
  activeNav?: string;
  useTopLogo?: boolean;
  containerClassName?: string;
  logoContainerClassName?: string;
  navClassName?: string;
}

const WeddingHeader = ({
  showNav = true,
  activeNav = 'Home',
  useTopLogo = false,
  containerClassName,
  logoContainerClassName,
  navClassName,
}: WeddingHeaderProps) => {
  const displayLogo = useTopLogo ? topLogo : logo;
  const location = useLocation();

  const isHomePage = location.pathname === '/';

  return (
    <header
      className={cn(
        "flex flex-col items-center pt-6 md:pt-[50vh] pb-8 transition-all duration-1000",
        containerClassName
      )}
    >
      {/* Logo */}
      <div
        className={cn(
          `
          w-32 md:w-56 lg:w-64 
          mb-8 md:mb-10 
          transform 
          translate-y-4 md:-translate-y-28 
          transition-transform duration-700 
          md:mt-10 
          ${useTopLogo ? "-mt-4" : "md:mt-36 relative md:top-28"}
          `,
          logoContainerClassName
        )}
      >
        <img
          src={displayLogo}
          alt="Anjali & Rahul"
          className="w-full h-auto object-contain"
        />
      </div>

      {/* DATE & LOCATION */}
      {isHomePage && (
        <p className="font-lora text-[10px] md:text-sm text-burgundy-light tracking-[0.3em] md:tracking-[0.4em] uppercase font-medium whitespace-nowrap text-center">
          April 28, 2026 · Tinplate, Golmuri
        </p>
      )}
    </header>
  );
};

export default WeddingHeader;