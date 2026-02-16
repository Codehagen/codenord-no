"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Zap, 
  Database, 
  BarChart3, 
  Cpu, 
  ArrowRight, 
  CheckCircle2,
  Menu,
  X,
  ChevronDown
} from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const services = [
    {
      icon: Zap,
      title: "Automatisering",
      description: "Automatisér repetitive oppgaver og effektiviser arbeidsflyten i din bedrift."
    },
    {
      icon: Database,
      title: "API-integrasjon",
      description: "Koble sammen systemene dine slik at data flyter sømløst mellom plattformer."
    },
    {
      icon: BarChart3,
      title: "Dataanalyse",
      description: "Få innsikt i virksomheten din med avanserte dashbord og visualiseringer."
    },
    {
      icon: Cpu,
      title: "AI-løsninger",
      description: "Kunstig intelligens som hjelper deg å ta bedre beslutninger raskere."
    }
  ];

  const stats = [
    { value: "94.5%", label: "Effektivitetsscore" },
    { value: "2,847", label: "Aktive brukere" },
    { value: "14,392", label: "Automatiserte oppgaver" },
    { value: "1,284", label: "Timer spart/mnd" }
  ];

  const processSteps = [
    {
      title: "Analyser",
      description: "Vi identifiserer flaskehalser i dine eksisterende prosesser."
    },
    {
      title: "Utvikler",
      description: "Skreddersydd løsning bygges med moderne teknologi."
    },
    {
      title: "Deployer",
      description: "Løsningen settes i produksjon og integreres med dine systemer."
    },
    {
      title: "Optimaliserer",
      description: "Kontinuerlig forbedring basert på data og tilbakemeldinger."
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#2B7FFF] rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth="2">
                <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                <path d="m3.3 7 8.7 5 8.7-5" />
                <path d="M12 22V12" />
              </svg>
            </div>
            <span className="text-xl font-semibold text-[#101828]">CodeNord</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#tjenester" className="text-[#6B7280] hover:text-[#101828] transition-colors">Tjenester</a>
            <a href="#proses" className="text-[#6B7280] hover:text-[#101828] transition-colors">Proses</a>
            <a href="#kontakt" className="text-[#6B7280] hover:text-[#101828] transition-colors">Kontakt</a>
            <Button className="bg-[#2B7FFF] hover:bg-[#1a6fd9] text-white">Kom i gang</Button>
          </nav>

          <button 
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
            <a href="#tjenester" className="text-[#6B7280]">Tjenester</a>
            <a href="#proses" className="text-[#6B7280]">Proses</a>
            <a href="#kontakt" className="text-[#6B7280]">Kontakt</a>
            <Button className="bg-[#2B7FFF] w-full">Kom i gang</Button>
          </div>
        )}
      </header>

      {/* Hero Section - with background image */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `linear-gradient(rgba(16, 24, 40, 0.75), rgba(16, 24, 40, 0.75)), url('https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920&q=80')`
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center text-white">
          <p 
            className="hero-fade-up text-sm font-medium uppercase tracking-[0.2em] text-white/70 mb-6"
            style={{ animationDelay: "100ms" }}
          >
            Nord-Norges ledende tech-selskap
          </p>
          <h1 
            className="hero-fade-up text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight mb-6"
            style={{ animationDelay: "250ms" }}
          >
            Vi utvikler digitale løsninger
            <span className="block text-[#2B7FFF]"> for bedrifter</span>
          </h1>
          <p 
            className="hero-fade-up text-lg sm:text-xl leading-relaxed text-white/80 max-w-2xl mx-auto mb-10"
            style={{ animationDelay: "400ms" }}
          >
            Vi utvikler skreddersydde programvareløsninger som effektiviserer arbeidsprosesser og fjerner flaskehalser i din bedrift.
          </p>
          <div className="hero-fade-up flex flex-col sm:flex-row gap-4 justify-center" style={{ animationDelay: "550ms" }}>
            <Button size="lg" className="bg-[#2B7FFF] hover:bg-[#1a6fd9] text-white text-lg px-8 rounded-full">
              Kom i gang
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 border-white text-white hover:bg-white hover:text-[#101828] rounded-full bg-transparent">
              Book møte
            </Button>
          </div>
        </div>

        <a 
          href="#tjenester"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors"
          aria-label="Scroll ned"
        >
          <span className="animate-gentle-float inline-block">
            <ChevronDown className="size-6" />
          </span>
        </a>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-[#2B7FFF] mb-2">{stat.value}</div>
                <div className="text-[#6B7280]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="tjenester" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#101828] mb-4">Våre tjenester</h2>
            <p className="text-xl text-[#6B7280] max-w-2xl mx-auto">
              Vi leverer skreddersydde løsninger tilpasset din bedrifts unike behov
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="border-gray-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-[#2B7FFF]/10 rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-[#2B7FFF]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#101828] mb-2">{service.title}</h3>
                  <p className="text-[#6B7280]">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="proses" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#101828] mb-4">Vår proses</h2>
            <p className="text-xl text-[#6B7280] max-w-2xl mx-auto">
              Slik hjelper vi deg fra utfordring til skreddersydd løsning
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="relative">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-[#2B7FFF] text-white rounded-full flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block flex-1 h-0.5 bg-gray-200" />
                  )}
                </div>
                <h3 className="text-xl font-semibold text-[#101828] mb-2">{step.title}</h3>
                <p className="text-[#6B7280]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="kontakt" className="py-20 px-6 bg-[#101828]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Klar for å effektivisere din bedrift?
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Start reisen mot en mer effektiv arbeidshverdag. La oss diskutere hvordan vi kan skape verdi for din virksomhet.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-[#2B7FFF] hover:bg-[#1a6fd9] text-white text-lg px-8 rounded-full">
              Kom i gang
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 border-white text-white hover:bg-white hover:text-[#101828] rounded-full bg-transparent">
              Book møte
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#2B7FFF] rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth="2">
                  <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                  <path d="m3.3 7 8.7 5 8.7-5" />
                  <path d="M12 22V12" />
                </svg>
              </div>
              <span className="text-xl font-semibold text-[#101828]">CodeNord</span>
            </div>
            <div className="text-[#6B7280] text-sm">
              © 2026 CodeNord. Alle rettigheter reservert.
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-[#6B7280] hover:text-[#2B7FFF] transition-colors">LinkedIn</a>
              <a href="#" className="text-[#6B7280] hover:text-[#2B7FFF] transition-colors">Twitter</a>
              <a href="#" className="text-[#6B7280] hover:text-[#2B7FFF] transition-colors">Kontakt</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
