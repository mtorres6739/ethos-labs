import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Check, Users, Lightbulb, Code2 } from 'lucide-react';

export const metadata = {
  title: 'About Us | Ethos Labs',
  description: 'Learn about Ethos Labs, our mission, values, and the team behind our client communication tools.',
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-background z-0" />
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Our Story
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Founded on the belief that better communication tools lead to stronger client relationships.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl font-bold mb-6">From Idea to Impact</h2>
              <p className="text-muted-foreground mb-4">
                Ethos Labs was born from a simple observation: businesses were struggling to maintain meaningful connections with their clients in an increasingly digital world.
              </p>
              <p className="text-muted-foreground mb-4">
                Our founders, having experienced this challenge firsthand in their previous roles, set out to create software that would bridge this gap. They envisioned tools that weren't just functional, but intuitive and engaging.
              </p>
              <p className="text-muted-foreground mb-4">
                Since our founding in 2018, we've grown from a small team of passionate developers to a full-service software company, helping businesses of all sizes transform their client communications.
              </p>
            </div>
            <div className="order-1 lg:order-2 relative h-[400px] rounded-lg overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-muted/50 flex items-center justify-center">
                <div className="relative w-full h-full">
                  <Image 
                    src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                    alt="Ethos Labs team collaborating" 
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Mission & Values</h2>
            <p className="text-muted-foreground">
              We're guided by a clear mission and a set of core values that influence everything we do.
            </p>
          </div>

          <div className="mb-16">
            <div className="bg-background rounded-lg p-8 shadow-md">
              <h3 className="text-2xl font-bold mb-4 text-center">Our Mission</h3>
              <p className="text-center text-lg max-w-2xl mx-auto">
                To empower businesses with intuitive software tools that strengthen client relationships, streamline communications, and create exceptional experiences.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Clarity',
                description: 'We believe in clear communication, transparent processes, and straightforward solutions.',
                icon: <Lightbulb className="h-10 w-10 text-primary" />,
              },
              {
                title: 'Collaboration',
                description: 'We work closely with our clients, understanding their needs to create truly effective tools.',
                icon: <Users className="h-10 w-10 text-primary" />,
              },
              {
                title: 'Craft',
                description: 'We take pride in our work, paying attention to every detail and continuously refining our skills.',
                icon: <Code2 className="h-10 w-10 text-primary" />,
              },
            ].map((value, index) => (
              <Card key={index} className="border-none shadow-md">
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center">
                    <div className="mb-4">{value.icon}</div>
                    <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>



      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Join Us on Our Mission</h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              We're always looking for talented individuals who share our passion for creating exceptional client experiences.
            </p>
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
