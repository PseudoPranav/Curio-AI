import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AIMessage } from "@/components/AIMessage";
import { ProgressStepper, type Step } from "@/components/ProgressStepper";
import { ArrowRight, ArrowLeft, Loader2, Lightbulb, Sparkles, MessageCircle, Target, ChevronDown, ChevronUp, Users, TrendingUp, Zap } from "lucide-react";
import { Slider } from "@/components/ui/slider";

type StepOneProps = {
  onNext: (data: { categories: string[], freeform: string, preferences: Record<string, number> }) => void;
  onBack: () => void;
};

const INTEREST_CATEGORIES = [
  { 
    id: "creative", 
    label: "Creative & Artistic", 
    icon: "🎨", 
    description: "Design, writing, music, visual arts",
    examples: "Graphic design, content creation, UX/UI design, illustration, photography, videography"
  },
  { 
    id: "analytical", 
    label: "Analytical & Problem Solving", 
    icon: "🧩", 
    description: "Logic, data, systems thinking",
    examples: "Data analysis, research, strategic planning, troubleshooting, optimization, pattern recognition"
  },
  { 
    id: "mathematics", 
    label: "Mathematics & Logic", 
    icon: "🔢", 
    description: "Numbers, equations, logical reasoning",
    examples: "Statistical analysis, mathematical modeling, algorithm design, quantitative research, financial modeling"
  },
  { 
    id: "people", 
    label: "Working with People", 
    icon: "👥", 
    description: "Teaching, helping, collaborating",
    examples: "Training, mentoring, team leadership, customer service, counseling, community building"
  },
  { 
    id: "technology", 
    label: "Technology & Innovation", 
    icon: "💻", 
    description: "Building, coding, emerging tech",
    examples: "Software development, web development, AI/ML, cybersecurity, IT support, blockchain"
  },
  { 
    id: "business", 
    label: "Business & Strategy", 
    icon: "📊", 
    description: "Leadership, entrepreneurship, planning",
    examples: "Project management, business development, consulting, operations, startups, product management"
  },
  { 
    id: "finance", 
    label: "Finance & Economics", 
    icon: "💰", 
    description: "Money management, markets, investments",
    examples: "Financial planning, investment analysis, accounting, economic research, fintech, trading"
  },
  { 
    id: "hands-on", 
    label: "Hands-On & Practical", 
    icon: "🔧", 
    description: "Building, crafting, physical work",
    examples: "Product design, prototyping, manufacturing, video production, hands-on engineering, construction"
  },
  { 
    id: "science", 
    label: "Science & Research", 
    icon: "🔬", 
    description: "Discovery, experimentation, analysis",
    examples: "Lab research, data science, biotechnology, clinical studies, scientific writing, chemistry"
  },
  { 
    id: "communication", 
    label: "Communication & Media", 
    icon: "📱", 
    description: "Storytelling, marketing, content",
    examples: "Social media, copywriting, public relations, journalism, brand strategy, podcasting"
  },
  { 
    id: "helping", 
    label: "Healthcare & Wellness", 
    icon: "❤️", 
    description: "Caring, healing, supporting others",
    examples: "Patient care, wellness coaching, mental health support, nutrition, therapy, nursing"
  },
  { 
    id: "nature", 
    label: "Environment & Nature", 
    icon: "🌿", 
    description: "Sustainability, outdoors, conservation",
    examples: "Environmental science, conservation, sustainable agriculture, climate action, wildlife management"
  },
  { 
    id: "education", 
    label: "Education & Training", 
    icon: "📚", 
    description: "Teaching, curriculum design, learning",
    examples: "Teaching, instructional design, educational technology, tutoring, academic research, course development"
  },
  { 
    id: "arts", 
    label: "Performing Arts & Entertainment", 
    icon: "🎭", 
    description: "Performance, music, theater, entertainment",
    examples: "Acting, music performance, theater production, dance, event planning, entertainment industry"
  },
  { 
    id: "law", 
    label: "Law & Policy", 
    icon: "⚖️", 
    description: "Legal systems, governance, advocacy",
    examples: "Legal research, policy analysis, compliance, advocacy, paralegal work, legal writing"
  },
  { 
    id: "engineering", 
    label: "Engineering & Design", 
    icon: "⚙️", 
    description: "Systems, structures, mechanical work",
    examples: "Mechanical engineering, civil engineering, electrical systems, CAD design, industrial design"
  },
];

const WORK_PREFERENCES = [
  { 
    id: "teamwork", 
    label: "Solo vs. Collaborative", 
    leftLabel: "Work independently", 
    rightLabel: "Team collaboration",
    icon: Users,
    description: "Do you prefer working alone or with others?"
  },
  { 
    id: "structure", 
    label: "Flexible vs. Structured", 
    leftLabel: "Flexible schedule", 
    rightLabel: "Clear structure",
    icon: Target,
    description: "How much structure do you need in your day?"
  },
  { 
    id: "risk", 
    label: "Stability vs. Innovation", 
    leftLabel: "Stable & proven", 
    rightLabel: "New & experimental",
    icon: TrendingUp,
    description: "Are you drawn to established paths or new ventures?"
  },
  { 
    id: "impact", 
    label: "Immediate vs. Long-term", 
    leftLabel: "Quick results", 
    rightLabel: "Long-term impact",
    icon: Sparkles,
    description: "Do you prefer seeing immediate outcomes or building for the future?"
  },
  { 
    id: "pace", 
    label: "Fast-paced vs. Thoughtful", 
    leftLabel: "Quick decisions", 
    rightLabel: "Careful reflection",
    icon: Zap,
    description: "How do you approach decision-making and work tempo?"
  },
  { 
    id: "variety", 
    label: "Specialized vs. Diverse", 
    leftLabel: "Deep focus", 
    rightLabel: "Varied tasks",
    icon: Lightbulb,
    description: "Do you prefer mastering one area or exploring many?"
  },
];

export default function StepOne({ onNext, onBack }: StepOneProps) {
  const [phase, setPhase] = useState<"welcome" | "explore" | "preferences" | "refine">("welcome");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [preferences, setPreferences] = useState<Record<string, number>>({
    teamwork: 50,
    structure: 50,
    risk: 50,
    impact: 50,
    pace: 50,
    variety: 50,
  });
  const [thoughts, setThoughts] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const steps: Step[] = [
    { id: 1, title: "Find My Interest", description: "Discover your passions" },
    { id: 2, title: "Acquire Skills", description: "Build your expertise" },
    { id: 3, title: "Find Positions", description: "Match with opportunities" },
  ];

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleContinue = () => {
    if (phase === "welcome") {
      setPhase("explore");
    } else if (phase === "explore") {
      setPhase("preferences");
    } else if (phase === "preferences") {
      setPhase("refine");
    } else {
      setIsProcessing(true);
      setTimeout(() => {
        onNext({ categories: selectedCategories, freeform: thoughts, preferences });
      }, 1500);
    }
  };

  const canProceed = phase === "welcome" || 
    (phase === "explore" && selectedCategories.length > 0) ||
    phase === "preferences" ||
    (phase === "refine" && thoughts.trim().length > 30);

  return (
    <div className="min-h-screen bg-background">
      <ProgressStepper steps={steps} currentStep={1} />

      <div className="max-w-4xl mx-auto px-4 pb-24 pt-8">
        {phase === "welcome" && (
          <div className="animate-fadeInUp">
            <Card className="p-8 sm:p-12 bg-gradient-to-br from-accent/20 to-primary/5 border-2">
              <div className="text-center max-w-2xl mx-auto">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-chart-5 flex items-center justify-center mx-auto mb-6 animate-float shadow-lg">
                  <Lightbulb className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-chart-5 bg-clip-text text-transparent">
                  Let's Discover What Excites You
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  There's no right or wrong answer here. Many people feel unsure about their career path, 
                  and that's completely natural. We'll explore together at your own pace.
                </p>
                <div className="bg-card rounded-xl p-6 mb-8 border-2 border-primary/20 shadow-sm">
                  <div className="flex items-start gap-3">
                    <Sparkles className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <div className="text-left">
                      <p className="font-semibold mb-2">Not sure where to start?</p>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        Think about activities that make you lose track of time, subjects you enjoy 
                        reading about, or skills friends ask you for help with. Even small clues matter!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {phase === "explore" && (
          <div className="space-y-6 animate-fadeInUp">
            <Card className="p-8 bg-gradient-to-br from-primary/5 to-chart-5/5 border-2">
              <AIMessage message="What kinds of activities or fields spark your curiosity? Click any category to see examples, and select the ones that resonate with you. Don't worry about being 'right' - just follow what feels interesting!" />
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {INTEREST_CATEGORIES.map((category, idx) => (
                <Card
                  key={category.id}
                  className={`overflow-hidden transition-all duration-300 hover-elevate ${
                    selectedCategories.includes(category.id)
                      ? "border-primary border-2 bg-primary/5"
                      : ""
                  }`}
                  style={{ animationDelay: `${idx * 50}ms` }}
                  data-testid={`card-category-${category.id}`}
                >
                  <div 
                    className="p-6 cursor-pointer"
                    onClick={() => toggleCategory(category.id)}
                  >
                    <div className="flex items-start gap-4">
                      <div className="text-4xl flex-shrink-0 transition-transform hover:scale-110">
                        {category.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1 text-lg">{category.label}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{category.description}</p>
                      </div>
                      {selectedCategories.includes(category.id) && (
                        <div className="flex-shrink-0">
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-chart-5 flex items-center justify-center shadow-md">
                            <span className="text-white text-sm">✓</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-6 pb-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedCategory(expandedCategory === category.id ? null : category.id);
                      }}
                      className="w-full text-xs"
                    >
                      {expandedCategory === category.id ? (
                        <>
                          Hide examples <ChevronUp className="h-3 w-3 ml-1" />
                        </>
                      ) : (
                        <>
                          Show examples <ChevronDown className="h-3 w-3 ml-1" />
                        </>
                      )}
                    </Button>

                    {expandedCategory === category.id && (
                      <div className="mt-3 p-3 bg-muted/50 rounded-lg animate-fadeInUp">
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          <strong>Examples:</strong> {category.examples}
                        </p>
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>

            {selectedCategories.length > 0 && (
              <Card className="p-6 bg-gradient-to-br from-chart-3/10 to-chart-4/10 border-2 border-chart-3/30 animate-scaleIn shadow-md">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="h-5 w-5 text-chart-3" />
                  <h3 className="font-semibold">You're drawn to {selectedCategories.length} area{selectedCategories.length !== 1 ? 's' : ''}:</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedCategories.map((catId) => {
                    const cat = INTEREST_CATEGORIES.find((c) => c.id === catId);
                    return cat ? (
                      <Badge key={catId} variant="secondary" className="text-sm px-3 py-1">
                        {cat.icon} {cat.label}
                      </Badge>
                    ) : null;
                  })}
                </div>
              </Card>
            )}
          </div>
        )}

        {phase === "preferences" && (
          <div className="space-y-6 animate-fadeInUp">
            <Card className="p-8 bg-gradient-to-br from-primary/5 to-chart-2/5 border-2">
              <div className="flex items-start gap-3 mb-6">
                <Target className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-2">Tell Us About Your Work Style</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    These preferences help us understand what kind of work environment would make you thrive. 
                    Move the sliders to reflect what feels right for you.
                  </p>
                </div>
              </div>

              <div className="space-y-8">
                {WORK_PREFERENCES.map((pref, idx) => (
                  <div key={pref.id} className="space-y-3" style={{ animationDelay: `${idx * 100}ms` }}>
                    <div className="flex items-center justify-between">
                      <label className="font-semibold text-sm">{pref.label}</label>
                      <Badge variant="secondary" className="bg-primary/10">{preferences[pref.id]}%</Badge>
                    </div>
                    <Slider
                      value={[preferences[pref.id]]}
                      onValueChange={(value) => 
                        setPreferences(prev => ({ ...prev, [pref.id]: value[0] }))
                      }
                      max={100}
                      step={1}
                      className="w-full"
                      data-testid={`slider-${pref.id}`}
                    />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        {pref.leftLabel}
                      </span>
                      <span className="flex items-center gap-1">
                        {pref.rightLabel}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {phase === "refine" && (
          <div className="space-y-6 animate-fadeInUp">
            <Card className="p-8 bg-gradient-to-br from-chart-5/5 to-chart-4/5 border-2">
              <div className="flex items-start gap-3 mb-4">
                <MessageCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <AIMessage message="Now, let's go deeper. Tell me about your career aspirations, what matters most to you, or any concerns you have. This is your space to share freely - the more you tell me, the better I can help guide you. You can also share any specific courses, books, or resources you've found helpful or are interested in." />
              </div>
            </Card>

            <Card className="p-6 border-2">
              <textarea
                className="w-full min-h-56 p-5 bg-background border-2 border-border rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                placeholder="For example:&#10;&#10;'I love solving puzzles and helping people understand complex things. I want to work in a collaborative environment where I can learn constantly. I'm drawn to technology but also enjoy creative work - maybe there's a way to combine both?&#10;&#10;I'm worried about job security but also don't want to feel stuck. Work-life balance is important to me, and I'd love to make a meaningful impact...&#10;&#10;I'm interested in online courses related to AI ethics and have found the book 'Deep Work' by Cal Newport very insightful for focus.'&#10;&#10;Share as much as you'd like - there's no wrong answer here."
                value={thoughts}
                onChange={(e) => setThoughts(e.target.value)}
                data-testid="textarea-thoughts"
              />
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full transition-colors ${thoughts.length >= 30 ? 'bg-chart-3' : 'bg-muted-foreground/30'}`} />
                  <p className="text-xs text-muted-foreground">
                    {thoughts.length} characters {thoughts.length < 30 && `(${30 - thoughts.length} more for best results)`}
                  </p>
                </div>
                {thoughts.length >= 100 && (
                  <Badge variant="secondary" className="bg-chart-3/20 text-chart-3">
                    Great detail! ✨
                  </Badge>
                )}
              </div>
            </Card>
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur border-t p-4 shadow-lg">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <Button
            variant="outline"
            onClick={() => {
              if (phase === "explore") setPhase("welcome");
              else if (phase === "preferences") setPhase("explore");
              else if (phase === "refine") setPhase("preferences");
              else onBack();
            }}
            data-testid="button-back"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>

          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full transition-all ${phase === "welcome" || phase === "explore" || phase === "preferences" || phase === "refine" ? 'bg-primary scale-125' : 'bg-muted'}`} />
            <div className={`w-2 h-2 rounded-full transition-all ${phase === "explore" || phase === "preferences" || phase === "refine" ? 'bg-primary scale-125' : 'bg-muted'}`} />
            <div className={`w-2 h-2 rounded-full transition-all ${phase === "preferences" || phase === "refine" ? 'bg-primary scale-125' : 'bg-muted'}`} />
            <div className={`w-2 h-2 rounded-full transition-all ${phase === "refine" ? 'bg-primary scale-125' : 'bg-muted'}`} />
          </div>

          <Button
            onClick={handleContinue}
            disabled={!canProceed || isProcessing}
            data-testid="button-continue"
            className="bg-gradient-to-r from-primary to-chart-5 hover:shadow-lg transition-all"
          >
            {isProcessing ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : phase === "refine" ? (
              <>
                Continue to Skills
                <ArrowRight className="h-4 w-4 ml-2" />
              </>
            ) : (
              <>
                Continue
                <ArrowRight className="h-4 w-4 ml-2" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}