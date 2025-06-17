import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Code,
  Users,
  Zap,
  Workflow,
  LayoutDashboard,
  FileText,
  MessageSquare,
  BarChart4,
  Sparkles,
  Bot,
  Layers,
  GitMerge,
  Check,
  Lightbulb
} from 'lucide-react';

export const metadata = {
  title: 'AI Services | Ethos Labs',
  description: 'Explore our AI agents, machine learning models, and intelligent automation solutions.',
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-background z-0" />
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              AI Solutions & Services
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              We build intelligent AI agents and applications that automate workflows and enhance business operations.
            </p>
          </div>
        </div>
      </section>

      {/* Services Overview Tabs */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="ai-agents" className="max-w-4xl mx-auto">
            <div className="flex justify-center mb-8">
              <TabsList className="grid grid-cols-2 md:grid-cols-4 w-full md:w-auto">
                <TabsTrigger value="ai-agents" className="px-4 py-2">AI Agents</TabsTrigger>
                <TabsTrigger value="ml-models" className="px-4 py-2">ML Models</TabsTrigger>
                <TabsTrigger value="ai-apps" className="px-4 py-2">AI Apps</TabsTrigger>
                <TabsTrigger value="ai-infrastructure" className="px-4 py-2">AI Infrastructure</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="ai-agents" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl font-bold mb-4">Intelligent AI Agents</h2>
                  <p className="text-muted-foreground mb-6">
                    We build autonomous AI agents that handle complex tasks, make decisions, and interact with users naturally using advanced LLMs and reasoning capabilities.
                  </p>
                  <ul className="space-y-3 mb-6">
                    {[
                      'Customer support agents with 24/7 availability',
                      'Sales assistants that qualify and nurture leads',
                      'Data analysis agents for automated insights',
                      'Multi-modal agents handling text, voice, and vision'
                    ].map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <Check className="h-5 w-5 text-primary mr-2 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild>
                    <Link href="/contact">Build Your AI Agent</Link>
                  </Button>
                </div>
                <div className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-xl">
                  <Image
                    src="https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                    alt="AI agents and automation"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="ml-models" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="order-2 md:order-1 relative h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-xl">
                  <Image
                    src="https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                    alt="Machine learning models and data science"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="order-1 md:order-2">
                  <h2 className="text-3xl font-bold mb-4">Custom ML Models</h2>
                  <p className="text-muted-foreground mb-6">
                    We develop and deploy custom machine learning models tailored to your specific use cases, from predictive analytics to computer vision.
                  </p>
                  <ul className="space-y-3 mb-6">
                    {[
                      'Predictive models for forecasting and planning',
                      'Computer vision for image and video analysis',
                      'Natural language processing for text analysis',
                      'Recommendation systems and personalization'
                    ].map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <Check className="h-5 w-5 text-primary mr-2 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild>
                    <Link href="/contact">Develop Your Model</Link>
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="ai-apps" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl font-bold mb-4">AI-Powered Applications</h2>
                  <p className="text-muted-foreground mb-6">
                    Full-stack applications integrated with cutting-edge AI capabilities including LLMs, vector databases, and real-time processing.
                  </p>
                  <ul className="space-y-3 mb-6">
                    {[
                      'RAG applications with vector search capabilities',
                      'Real-time AI chat and collaboration platforms',
                      'Intelligent document processing systems',
                      'AI-enhanced analytics and reporting dashboards'
                    ].map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <Check className="h-5 w-5 text-primary mr-2 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild>
                    <Link href="/contact">Build Your AI App</Link>
                  </Button>
                </div>
                <div className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-xl">
                  <Image
                    src="https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                    alt="AI-powered applications"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="ai-infrastructure" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="order-2 md:order-1 relative h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-xl">
                  <Image
                    src="https://images.pexels.com/photos/7376/startup-photos.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                    alt="AI infrastructure and cloud deployment"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="order-1 md:order-2">
                  <h2 className="text-3xl font-bold mb-4">AI Infrastructure & DevOps</h2>
                  <p className="text-muted-foreground mb-6">
                    Scalable AI infrastructure using modern stacks including LangChain, vector databases, and cloud-native deployment strategies.
                  </p>
                  <ul className="space-y-3 mb-6">
                    {[
                      'Vector database setup and optimization (Pinecone, Weaviate)',
                      'LangChain and LlamaIndex integration pipelines',
                      'Model deployment and monitoring on AWS/GCP/Azure',
                      'MLOps workflows with automated retraining'
                    ].map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <Check className="h-5 w-5 text-primary mr-2 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild>
                    <Link href="/contact">Scale Your AI Infrastructure</Link>
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">How We Deliver</h2>
            <p className="text-muted-foreground">
              Our comprehensive approach ensures we deliver solutions that truly meet your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Discovery & Strategy',
                description: 'We start by understanding your business, clients, and goals to create a tailored strategy.',
                icon: <Lightbulb className="h-10 w-10 text-primary" />,
              },
              {
                title: 'Design & Prototyping',
                description: 'Our designers create intuitive interfaces that align with your brand and delight your clients.',
                icon: <LayoutDashboard className="h-10 w-10 text-primary" />,
              },
              {
                title: 'Development',
                description: 'Our engineers build robust, scalable solutions using modern technologies and best practices.',
                icon: <Code className="h-10 w-10 text-primary" />,
              },
              {
                title: 'Testing & Quality Assurance',
                description: 'Rigorous testing ensures your solution works flawlessly across all devices and scenarios.',
                icon: <FileText className="h-10 w-10 text-primary" />,
              },
              {
                title: 'Deployment & Integration',
                description: 'We carefully launch your solution and integrate it with your existing systems.',
                icon: <GitMerge className="h-10 w-10 text-primary" />,
              },
              {
                title: 'Ongoing Support',
                description: 'Our relationship continues with maintenance, updates, and strategic guidance.',
                icon: <MessageSquare className="h-10 w-10 text-primary" />,
              },
            ].map((service, index) => (
              <Card key={index} className="border-none shadow-md">
                <CardHeader>
                  <div className="mb-4">{service.icon}</div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our AI Technology Stack</h2>
            <p className="text-muted-foreground">
              We leverage cutting-edge AI frameworks and cloud platforms to build intelligent, scalable solutions.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: 'OpenAI GPT', icon: <div className="text-2xl font-bold text-[#10A37F]">🤖</div> },
              { name: 'LangChain', icon: <div className="text-2xl font-bold text-[#1C3A3A]">🦜</div> },
              { name: 'Pinecone', icon: <div className="text-2xl font-bold text-[#6366F1]">🌲</div> },
              { name: 'Python', icon: <div className="text-2xl font-bold text-[#3776AB]">🐍</div> },
              { name: 'TensorFlow', icon: <div className="text-2xl font-bold text-[#FF6F00]">🧠</div> },
              { name: 'AWS Bedrock', icon: <div className="text-2xl font-bold text-[#FF9900]">☁️</div> },
              { name: 'Hugging Face', icon: <div className="text-2xl font-bold text-[#FFD21E]">🤗</div> },
              { name: 'FastAPI', icon: <div className="text-2xl font-bold text-[#009688]">⚡</div> },
            ].map((tech, index) => (
              <div key={index} className="flex flex-col items-center justify-center p-6 bg-muted/20 rounded-lg">
                <div className="mb-3">{tech.icon}</div>
                <span className="font-medium">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Business with AI?</h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Let's discuss how our AI solutions can automate your workflows, enhance decision-making, and drive growth.
            </p>
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">Start Your AI Journey</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
