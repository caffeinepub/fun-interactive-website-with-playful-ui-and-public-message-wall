import DelightButton from '../components/widgets/DelightButton';
import RandomCard from '../components/widgets/RandomCard';
import MiniChallenge from '../components/widgets/MiniChallenge';
import { FileText, CheckCircle, Target, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 bg-gradient-to-br from-background via-accent/20 to-background">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6 text-center md:text-left">
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-tight">
                Expert Tender & Bid Management Services
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl">
                We help businesses win more contracts with professional tender writing, compliance review, and submission support.
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-2 bg-accent/50 px-4 py-2 rounded-full">
                  <FileText className="w-4 h-4 text-hack-green" />
                  Professional Writing
                </span>
                <span className="flex items-center gap-2 bg-accent/50 px-4 py-2 rounded-full">
                  <CheckCircle className="w-4 h-4 text-hack-cyan" />
                  Compliance Assured
                </span>
                <span className="flex items-center gap-2 bg-accent/50 px-4 py-2 rounded-full">
                  <Target className="w-4 h-4 text-hack-purple" />
                  Results Driven
                </span>
              </div>
            </div>
            <div className="flex-shrink-0">
              <img
                src="/assets/generated/tenderbiz-hero.dim_512x512.png"
                alt="TenderPro Solutions - Professional tender and bid management services"
                className="w-64 h-64 md:w-80 md:h-80 object-contain rounded-2xl shadow-warm-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-4 text-foreground">
            Our Services
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Comprehensive tender support to maximize your success rate
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-card border-2 border-hack-green/20 rounded-xl hover:border-hack-green/40 transition-all hover:shadow-warm">
              <div className="w-12 h-12 bg-hack-green/10 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-hack-green" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground">Bid Writing</h3>
              <p className="text-muted-foreground leading-relaxed">
                Professional tender document preparation with compelling narratives that highlight your strengths and address all evaluation criteria.
              </p>
            </div>
            <div className="p-8 bg-card border-2 border-hack-cyan/20 rounded-xl hover:border-hack-cyan/40 transition-all hover:shadow-warm">
              <div className="w-12 h-12 bg-hack-cyan/10 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle className="w-6 h-6 text-hack-cyan" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground">Compliance Review</h3>
              <p className="text-muted-foreground leading-relaxed">
                Thorough compliance checks to ensure your submission meets all requirements, reducing the risk of disqualification.
              </p>
            </div>
            <div className="p-8 bg-card border-2 border-hack-purple/20 rounded-xl hover:border-hack-purple/40 transition-all hover:shadow-warm">
              <div className="w-12 h-12 bg-hack-purple/10 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-hack-purple" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground">Submission Readiness</h3>
              <p className="text-muted-foreground leading-relaxed">
                End-to-end support from opportunity identification through to final submission, ensuring nothing is overlooked.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Widgets Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-4 text-foreground">
            Quick Engagement Tools
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Try our interactive features while you explore our services
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <DelightButton />
            <RandomCard />
            <MiniChallenge />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-gradient-to-br from-hack-green/10 via-hack-cyan/10 to-hack-purple/10 rounded-2xl p-12 text-center border-2 border-hack-green/20 shadow-warm-lg">
            <MessageCircle className="w-16 h-16 mx-auto mb-6 text-hack-green" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Visit our Guestbook to leave a message, ask a question, or share your tender requirements. We're here to help you succeed.
            </p>
            <Button 
              size="lg"
              className="bg-gradient-to-r from-hack-green to-hack-cyan hover:from-hack-green/90 hover:to-hack-cyan/90 text-white text-lg px-8 py-6 h-auto"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Visit Guestbook
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
