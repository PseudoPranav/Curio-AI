import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Sparkles, Target, TrendingUp, ArrowRight, Lightbulb, BookOpen, Briefcase, Users, Award, Zap, Compass, GraduationCap, Trophy } from "lucide-react";
import heroImg from "@assets/generated_images/Career_pathway_hero_background_d8a4fbe7.png";

type LandingProps = {
  onStart: () => void;
};

export default function Landing({ onStart }: LandingProps) {
  const [scrollY, setScrollY] = useState(0);
  const [showAboutDialog, setShowAboutDialog] = useState(false);
  const [showResourcesDialog, setShowResourcesDialog] = useState(false);
  const [showCareersDialog, setShowCareersDialog] = useState(false);
  const [showPrivacyDialog, setShowPrivacyDialog] = useState(false);
  const [showTermsDialog, setShowTermsDialog] = useState(false);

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
      iconComponent: Compass,
      title: "Find My Interest",
      description: "Explore your passions through an interactive, judgment-free discovery process that adapts to your unique journey.",
      color: "from-chart-1 to-chart-5",
      stats: "4-phase exploration",
    },
    {
      iconComponent: GraduationCap,
      title: "Acquire Skills",
      description: "Build expertise with personalized learning paths spanning technical, creative, and interpersonal skills tailored to your goals.",
      color: "from-chart-2 to-chart-4",
      stats: "40+ curated courses",
    },
    {
      iconComponent: Trophy,
      title: "Find Positions",
      description: "Discover opportunities perfectly matched to your interests and skills, with detailed insights to help you make confident decisions.",
      color: "from-chart-3 to-chart-1",
      stats: "Smart matching algorithm",
    },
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
              Curio AI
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
              { icon: Users, label: "Accessibility to all", value: "Free of charge" },
              { icon: Award, label: "Confidential & Private", value: "Your Data, Your Control" },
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
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                <feature.iconComponent className="w-8 h-8 text-white" />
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

      <Dialog open={showAboutDialog} onOpenChange={setShowAboutDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-chart-5 bg-clip-text text-transparent flex items-center gap-2">
              <Sparkles className="h-7 w-7 text-primary" />
              Our Mission
            </DialogTitle>
            <DialogDescription className="text-base leading-relaxed pt-4 space-y-4">
              <p className="text-foreground font-medium text-lg">
                At Curio AI, we believe everyone deserves access to meaningful career guidance, regardless of their background or resources.
              </p>
              <p>
                Our mission is to democratize career discovery by providing free, personalized, and judgment-free guidance powered by artificial intelligence. We're committed to helping individuals explore their passions, develop valuable skills, and find opportunities that align with their unique strengths and aspirations.
              </p>
              <p>
                We prioritize your privacy and confidentiality—your data belongs to you, and we're here simply to support your journey toward a fulfilling career path.
              </p>
              <div className="pt-4 border-t">
                <p className="font-semibold text-primary">Core Values:</p>
                <ul className="list-disc list-inside space-y-2 mt-2 text-muted-foreground">
                  <li>Accessibility for all - completely free, forever</li>
                  <li>Privacy and confidentiality - your data, your control</li>
                  <li>Personalized guidance tailored to your unique journey</li>
                  <li>Empowerment through knowledge and self-discovery</li>
                </ul>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <Dialog open={showResourcesDialog} onOpenChange={setShowResourcesDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-chart-5 bg-clip-text text-transparent flex items-center gap-2">
              <BookOpen className="h-7 w-7 text-primary" />
              Career Resources
            </DialogTitle>
            <DialogDescription className="text-base leading-relaxed pt-4 space-y-4">
              <p className="text-foreground font-medium text-lg">
                Explore helpful guides and resources to support your career journey with Curio AI.
              </p>
              
              <div className="space-y-4">
                <div className="bg-card rounded-lg p-4 border hover:border-primary transition-colors">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Target className="h-5 w-5 text-chart-1" />
                    Getting Started Guide
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Learn how to make the most of your CareerPath AI experience with our step-by-step guide.
                  </p>
                </div>

                <div className="bg-card rounded-lg p-4 border hover:border-primary transition-colors">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-chart-2" />
                    Career Exploration Tips
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Discover strategies for exploring careers, identifying your strengths, and finding your passion.
                  </p>
                </div>

                <div className="bg-card rounded-lg p-4 border hover:border-primary transition-colors">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-chart-3" />
                    Skill Development Resources
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Access curated learning paths and free resources to build in-demand skills.
                  </p>
                </div>

                <div className="bg-card rounded-lg p-4 border hover:border-primary transition-colors">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Users className="h-5 w-5 text-chart-4" />
                    Career Change Support
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Guidance for navigating career transitions and exploring new opportunities.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t text-center">
                <Button 
                  onClick={() => {
                    setShowResourcesDialog(false);
                    onStart();
                  }}
                  className="bg-gradient-to-r from-primary to-chart-5"
                >
                  Start Your Journey
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <Dialog open={showCareersDialog} onOpenChange={setShowCareersDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-chart-5 bg-clip-text text-transparent flex items-center gap-2">
              <Briefcase className="h-7 w-7 text-primary" />
              Discover Your Career Matches
            </DialogTitle>
            <DialogDescription className="text-base leading-relaxed pt-4 space-y-4">
              <div className="bg-gradient-to-br from-primary/10 to-chart-5/10 rounded-lg p-6 border-2 border-primary/20">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-chart-5 flex items-center justify-center">
                      <Target className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-lg mb-2">
                      Get Personalized Career Recommendations
                    </h4>
                    <p className="text-muted-foreground mb-4">
                      Take our quick 3-step journey to discover career paths perfectly matched to your interests, skills, and aspirations. 
                      You'll receive personalized recommendations based on your unique profile.
                    </p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Award className="h-4 w-4 text-chart-3" />
                      <span>High-match positions tailored to you</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                      <Zap className="h-4 w-4 text-chart-5" />
                      <span>Takes just 15 minutes on average</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">What You'll Discover:</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>Career paths that align with your passions and values</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>Skill recommendations to help you succeed</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>Detailed insights about each career opportunity</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>Confidence to make informed career decisions</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t text-center">
                <Button 
                  size="lg"
                  onClick={() => {
                    setShowCareersDialog(false);
                    onStart();
                  }}
                  className="bg-gradient-to-r from-primary to-chart-5 text-lg px-8 py-6"
                >
                  Start Career Discovery
                  <Sparkles className="ml-2 h-5 w-5" />
                </Button>
                <p className="text-xs text-muted-foreground mt-3">
                  Free • No account required • Your data stays private
                </p>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <Dialog open={showPrivacyDialog} onOpenChange={setShowPrivacyDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Privacy Policy</DialogTitle>
            <DialogDescription className="text-base leading-relaxed pt-4 space-y-4">
              <div className="text-foreground space-y-3">
                <p className="font-medium">Last Updated: January 2025</p>
                
                <h4 className="font-semibold text-lg pt-2">Our Commitment</h4>
                <p>
                  At Curio AI, we respect your privacy. We don't sell, rent, or share your personal information with third parties. Your data belongs to you.
                </p>

                <h4 className="font-semibold text-lg pt-2">What We Collect</h4>
                <p>
                  When you use Curio AI, we may collect:
                </p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Responses to career interest questions</li>
                  <li>Skills and learning preferences you select</li>
                  <li>Career positions you save or show interest in</li>
                  <li>Basic usage analytics (pages visited, features used)</li>
                </ul>

                <h4 className="font-semibold text-lg pt-2">How We Use Your Data</h4>
                <p>
                  We use your information solely to:
                </p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Provide personalized career recommendations</li>
                  <li>Improve our AI algorithms and user experience</li>
                  <li>Maintain and troubleshoot our service</li>
                </ul>

                <h4 className="font-semibold text-lg pt-2">Data Security</h4>
                <p>
                  We implement reasonable security measures to protect your data. However, no internet transmission is 100% secure.
                </p>

                <h4 className="font-semibold text-lg pt-2">Your Rights</h4>
                <p>
                  You can request to view, update, or delete your data at any time by contacting us.
                </p>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <Dialog open={showTermsDialog} onOpenChange={setShowTermsDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Terms of Service</DialogTitle>
            <DialogDescription className="text-base leading-relaxed pt-4 space-y-4">
              <div className="text-foreground space-y-3">
                <p className="font-medium">Last Updated: January 2025</p>

                <h4 className="font-semibold text-lg pt-2">Acceptance of Terms</h4>
                <p>
                  By using Curio AI, you agree to these terms. If you don't agree, please don't use our service.
                </p>

                <h4 className="font-semibold text-lg pt-2">What Curio AI Provides</h4>
                <p>
                  Curio AI is a career exploration and guidance tool powered by AI. We provide personalized recommendations based on your interests and goals.
                </p>

                <h4 className="font-semibold text-lg pt-2">Important Disclaimer</h4>
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                  <p className="font-semibold text-yellow-900 dark:text-yellow-100">
                    ⚠️ For Guidance Only
                  </p>
                  <p className="text-sm mt-2 text-yellow-800 dark:text-yellow-200">
                    Curio AI provides suggestions and guidance, but should NOT be taken as complete or definitive life advice. 
                    Career decisions are personal and should be made after consulting with qualified professionals, considering your unique circumstances, 
                    and doing your own research. We are here to inspire and guide, not to make decisions for you.
                  </p>
                </div>

                <h4 className="font-semibold text-lg pt-2">User Responsibilities</h4>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Provide honest and accurate information</li>
                  <li>Use the service for lawful purposes only</li>
                  <li>Respect the intellectual property of Curio AI</li>
                  <li>Make informed decisions based on multiple sources</li>
                </ul>

                <h4 className="font-semibold text-lg pt-2">Limitations of Liability</h4>
                <p>
                  Curio AI is provided "as is" without warranties. We are not liable for any career decisions, outcomes, or consequences 
                  resulting from using our service.
                </p>

                <h4 className="font-semibold text-lg pt-2">Changes to Terms</h4>
                <p>
                  We may update these terms. Continued use of Curio AI means you accept any changes.
                </p>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <footer className="border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-chart-5 flex items-center justify-center">
                  <Sparkles className="h-4 w-4 text-white" />
                </div>
                <span className="font-semibold">Curio AI</span>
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
                <li><button onClick={() => setShowAboutDialog(true)} className="hover:text-foreground transition-colors">About Us</button></li>
                <li><button onClick={() => setShowResourcesDialog(true)} className="hover:text-foreground transition-colors">Resources</button></li>
                <li><button onClick={() => setShowCareersDialog(true)} className="hover:text-foreground transition-colors">Career Matches</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button onClick={() => setShowPrivacyDialog(true)} className="hover:text-foreground transition-colors">Privacy Policy</button></li>
                <li><button onClick={() => setShowTermsDialog(true)} className="hover:text-foreground transition-colors">Terms of Service</button></li>
                <li><a href="https://github.com/PseudoPranav" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>&copy; 2025 Curio AI. All rights reserved.</p>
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
