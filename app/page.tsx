import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Bot, Brain, Cpu, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { HeroSection } from '@/components/hero-section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section with Google Gemini Effect */}
      <HeroSection />

      {/* Services Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">AI Solutions & Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We specialize in building intelligent AI agents and applications using modern AI stacks to automate complex business processes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'AI Agents & Assistants',
                description: 'Intelligent AI agents that handle complex tasks, customer support, and business operations autonomously.',
                icon: <Bot className="h-10 w-10 text-primary" />,
              },
              {
                title: 'Machine Learning Models',
                description: 'Custom ML models for prediction, classification, and data analysis tailored to your business needs.',
                icon: <Brain className="h-10 w-10 text-primary" />,
              },
              {
                title: 'AI-Powered Applications',
                description: 'Full-stack applications integrated with LLMs, computer vision, and natural language processing.',
                icon: <Zap className="h-10 w-10 text-primary" />,
              },
              {
                title: 'AI Infrastructure & DevOps',
                description: 'Scalable AI infrastructure using modern stacks like LangChain, Vector DBs, and cloud platforms.',
                icon: <Cpu className="h-10 w-10 text-primary" />,
              },
            ].map((service, index) => (
              <Card key={index} className="border-none shadow-md hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mb-4">{service.icon}</div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                  <Link 
                    href="/services" 
                    className="inline-flex items-center text-primary mt-4 text-sm font-medium hover:underline"
                  >
                    Learn more <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>



      {/* Testimonials Section */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">AI Success Stories</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              See how our AI solutions have transformed businesses and automated complex workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                quote: "The AI agent Ethos Labs built for us processes 10,000+ customer inquiries daily with 95% accuracy. It's revolutionized our customer service operations.",
                author: "Sarah Johnson",
                role: "CTO, TechFlow Inc."
              },
              {
                quote: "Their custom ML model increased our prediction accuracy by 40% and automated our entire data analysis pipeline. ROI was achieved in just 3 months.",
                author: "Michael Chen",
                role: "Head of Data Science, Innovate Partners"
              },
              {
                quote: "The AI-powered application they developed using LangChain and vector databases has transformed how we handle document processing and knowledge retrieval.",
                author: "Alex Rodriguez",
                role: "VP of Engineering, Elevate Solutions"
              }
            ].map((testimonial, index) => (
              <Card key={index} className="border-none shadow-md">
                <CardContent className="pt-6">
                  <div className="mb-4 text-primary">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className="text-lg">★</span>
                    ))}
                  </div>
                  <p className="mb-6 italic">&ldquo;{testimonial.quote}&rdquo;</p>
                  <div>
                    <p className="font-medium">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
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
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="mb-8 md:mb-0 md:max-w-2xl">
              <h2 className="text-3xl font-bold mb-4">Ready to harness the power of AI?</h2>
              <p className="text-primary-foreground/80 max-w-xl">
                Let's discuss how we can build intelligent AI agents and applications that automate your workflows and drive business growth.
              </p>
            </div>
            <Button asChild size="lg" variant="secondary" className="md:flex-shrink-0">
              <Link href="/contact">Contact Us Today</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
