
import { Button } from '@/components/ui/button';

interface HeroBannerProps {
  title: string;
  subtitle: string;
  backgroundImage: string;
  ctaText?: string;
  ctaAction?: () => void;
}

const HeroBanner = ({ title, subtitle, backgroundImage, ctaText, ctaAction }: HeroBannerProps) => {
  return (
    <section 
      className="relative h-64 md:h-80 bg-cover bg-center bg-no-repeat flex items-center justify-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">{title}</h1>
        <p className="text-lg md:text-xl mb-6 max-w-2xl mx-auto">{subtitle}</p>
        {ctaText && ctaAction && (
          <Button 
            onClick={ctaAction}
            className="docomo-gradient text-white px-8 py-3 text-lg hover:opacity-90 transition-all duration-300"
          >
            {ctaText}
          </Button>
        )}
      </div>
    </section>
  );
};

export default HeroBanner;
