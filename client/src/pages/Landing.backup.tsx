import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Sparkles, Target, TrendingUp, ArrowRight, Lightbulb, BookOpen, Briefcase, Users, Award, Zap } from "lucide-react";
import heroImg from "@assets/generated_images/Career_pathway_hero_background_d8a4fbe7.png";
import findInterestIcon from "@assets/generated_images/Find_interest_discovery_icon_c42ab2e8.png";
import acquireSkillsIcon from "@assets/generated_images/Acquire_skills_growth_icon_f932da2c.png";
import findPositionsIcon from "@assets/generated_images/Find_positions_achievement_icon_e373ec1e.png";

type LandingProps = {
  onStart: () => void;
};

export default function Landing({ onStart }: LandingProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const features = [
    {
      icon: findInterestIcon,
      iconComponent: Lightbulb,
      title: "Find My Interest",
      description: "Explore your passions through an interactive, judgment-free discovery process that adapts to your unique journey.",
      color: "from-chart-1 to-chart-5",
      stats: "4-phase exploration",
    },
    {
      icon: acquireSkillsIcon,
      iconComponent: BookOpen,
      title: "Acquire Skills",
      description: "Build expertise with personalized learning paths spanning technical, creative, and interpersonal skills tailored to your goals.",
      color: "from-chart-2 to-chart-4",
      stats: "40+ curated courses",
    },
    {
      icon: findPositionsIcon,
      iconComponent: Briefcase,
      title: "Find Positions",
      description: "Discover opportunities perfectly matched to your interests and skills, with detailed insights to help you make confident decisions.",
      color: "from-chart-3 to-chart-1",
      stats: "Smart matching algorithm",
    },
  ];

  const testimonials = [
    { name: "Sarah M.", role: "UX Designer", quote: "This helped me find my path when I felt completely lost. The AI guidance was incredibly intuitive!" },
    { name: "James L.", role: "Data Analyst", quote: "I loved how it connected my interests to real skills and actual job opportunities. Game changer!" },
    { name: "Priya K.", role: "Marketing Manager", quote: "The personalized approach made all the difference. I finally feel confident about my career direction." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-50 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-chart-5 flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-chart-5 bg-clip-text text-transparent">
              CareerPath AI
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => scrollToSection("features")} className="hidden sm:inline-flex">
              Features
            </Button>
            <Button variant="ghost" onClick={() => scrollToSection("how-it-works")} className="hidden sm:inline-flex">
              How It Works
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(168, 85, 247, 0.4) 0%, rgba(236, 72, 153, 0.4) 50%, rgba(251, 146, 60, 0.4) 100%), url(${heroImg})`,
            transform: `translateY(${scrollY * 0.5}px)`,
            opacity: 0.15,
          }}
        />
        
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="inline-block mb-6 animate-float">
            <div className="px-6 py-2 rounded-full bg-gradient-to-r from-primary/20 to-chart-5/20 border border-primary/30">
              <p className="text-sm font-semibold bg-gradient-to-r from-primary to-chart-5 bg-clip-text text-transparent">
                ✨ AI-Powered Career Guidance
              </p>
            </div>
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-bold mb-6 leading-tight animate-fadeInUp">
            Discover Your
            <br />
            <span className="bg-gradient-to-r from-primary via-chart-5 to-chart-4 bg-clip-text text-transparent">
              Perfect Career Path
            </span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed animate-fadeInUp" style={{ animationDelay: "0.1s" }}>
            An intelligent, personalized journey to uncover your passions, 
            build valuable skills, and find opportunities that truly excite you.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeInUp" style={{ animationDelay: "0.2s" }}>
            <Button
              size="lg"
              className="text-lg px-10 py-7 rounded-xl bg-gradient-to-r from-primary to-chart-5 hover:opacity-90 shadow-xl hover:shadow-2xl transition-all hover:scale-105"
              onClick={onStart}
              data-testid="button-start-journey"
            >
              Start Your Journey
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-10 py-7 rounded-xl border-2"
              onClick={() => scrollToSection("features")}
            >
              Learn More
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { icon: Users, label: "10,000+ Users", value: "Guided to Success" },
              { icon: Award, label: "95% Success Rate", value: "Find Their Path" },
              { icon: Zap, label: "15 Min Average", value: "To Get Started" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center animate-fadeInUp" style={{ animationDelay: `${0.3 + idx * 0.1}s` }}>
                <stat.icon className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="text-2xl font-bold">{stat.label}</p>
                <p className="text-sm text-muted-foreground">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 scroll-mt-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Your 3-Step Journey</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A thoughtful, AI-guided process designed to help you find clarity and confidence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <Card
              key={idx}
              className="p-8 hover-elevate transition-all duration-300 group border-2 cursor-pointer"
              onClick={onStart}
              data-testid={`card-feature-${idx + 1}`}
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} p-1 mb-6 group-hover:scale-110 transition-transform`}>
                <div className="w-full h-full bg-background rounded-xl flex items-center justify-center">
                  <img
                    src={feature.icon}
                    alt={feature.title}
                    className="w-10 h-10 object-contain"
                  />
                </div>
              </div>
              
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold text-muted-foreground">STEP {idx + 1}</span>
                <Badge className="text-xs">{feature.stats}</Badge>
              </div>
              
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {feature.description}
              </p>
              
              <div className="flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all">
                Get Started <ArrowRight className="h-4 w-4" />
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="bg-gradient-to-br from-primary/5 via-chart-5/5 to-chart-4/5 py-24 scroll-mt-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground">
              Simple, personalized, and designed with you in mind
            </p>
          </div>

          <div className="space-y-12">
            {[
              {
                step: 1,
                title: "Share Your Interests",
                description: "Answer thoughtful questions about what excites you, your work preferences, and career aspirations. No rigid tests - just honest exploration.",
                icon: Lightbulb,
              },
              {
                step: 2,
                title: "Build Your Skills",
                description: "Get personalized course recommendations across technical, creative, and soft skills. Choose what resonates and build your unique learning path.",
                icon: BookOpen,
              },
              {
                step: 3,
                title: "Discover Opportunities",
                description: "See positions matched to your profile with detailed insights. Save favorites and explore roles that align with your journey.",
                icon: Briefcase,
              },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6 items-start animate-fadeInUp" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-chart-5 flex items-center justify-center text-white font-bold text-xl">
                    {item.step}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <item.icon className="h-6 w-6 text-primary" />
                    <h3 className="text-2xl font-bold">{item.title}</h3>
                  </div>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              size="lg"
              className="text-lg px-10 py-7 rounded-xl bg-gradient-to-r from-primary to-chart-5 hover:opacity-90 shadow-xl"
              onClick={onStart}
            >
              Start Now - It's Free
              <Sparkles className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">What People Are Saying</h2>
          <p className="text-xl text-muted-foreground">
            Real stories from people who found their path
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <Card key={idx} className="p-6 hover-elevate transition-all">
              <div className="mb-4">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Sparkles key={i} className="h-4 w-4 text-chart-4 fill-chart-4" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-chart-5 flex items-center justify-center text-white font-bold">
                  {testimonial.name[0]}
                </div>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <footer className="border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-chart-5 flex items-center justify-center">
                  <Sparkles className="h-4 w-4 text-white" />
                </div>
                <span className="font-semibold">CareerPath AI</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Empowering your career journey with AI-guided personalization.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button onClick={() => scrollToSection("features")} className="hover:text-foreground transition-colors">Features</button></li>
                <li><button onClick={() => scrollToSection("how-it-works")} className="hover:text-foreground transition-colors">How It Works</button></li>
                <li><button onClick={onStart} className="hover:text-foreground transition-colors">Get Started</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#about" className="hover:text-foreground transition-colors">About Us</a></li>
                <li><a href="#blog" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#careers" className="hover:text-foreground transition-colors">Careers</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#privacy" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="#terms" className="hover:text-foreground transition-colors">Terms of Service</a></li>
                <li><a href="#contact" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>&copy; 2025 CareerPath AI. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Twitter</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">LinkedIn</a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Badge({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary ${className}`}>
      {children}
    </span>
  );
}
