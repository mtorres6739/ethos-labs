import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Page not found | Ethos Labs',
};

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Page not found
          </h1>
          
          <p className="text-lg text-muted-foreground mb-10">
            The page you are looking for is not here. You can go back home or contact us.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/">Go back home</Link>
            </Button>
            
            <Button asChild variant="outline" size="lg">
              <Link href="/services">View our services</Link>
            </Button>
            
            <Button asChild variant="secondary" size="lg">
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}