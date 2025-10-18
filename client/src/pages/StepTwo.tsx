import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SkillCard, type SkillResource } from "@/components/SkillCard";
import { ProgressStepper, type Step } from "@/components/ProgressStepper";
import { ArrowRight, ArrowLeft, BookMarked, Sparkles, TrendingUp, Award } from "lucide-react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

type StepTwoProps = {
  onNext: (skills: string[]) => void;
  onBack: () => void;
  interests?: { categories: string[], freeform: string, preferences: Record<string, number> };
};

//todo: remove mock functionality
const SKILL_LIBRARY: Record<string, SkillResource[]> = {
  creative: [
    { id: "c1", title: "Digital Illustration Fundamentals", platform: "Skillshare", duration: "4 weeks", difficulty: "Beginner", category: "Design" },
    { id: "c2", title: "Content Writing & Storytelling", platform: "Coursera", duration: "6 weeks", difficulty: "Beginner", category: "Writing" },
    { id: "c3", title: "UI/UX Design Principles", platform: "Interaction Design Foundation", duration: "8 weeks", difficulty: "Intermediate", category: "Design" },
    { id: "c4", title: "Brand Identity Design", platform: "Domestika", duration: "5 weeks", difficulty: "Intermediate", category: "Design" },
    { id: "c5", title: "The Design of Everyday Things", platform: "Book by Don Norman", duration: "Self-paced", difficulty: "Beginner", category: "Design Theory" },
    { id: "c6", title: "Typography Essentials", platform: "LinkedIn Learning", duration: "3 weeks", difficulty: "Beginner", category: "Design" },
  ],
  analytical: [
    { id: "a1", title: "Critical Thinking & Problem Solving", platform: "edX", duration: "5 weeks", difficulty: "Beginner", category: "Soft Skills" },
    { id: "a2", title: "Data Analysis with Excel", platform: "Coursera", duration: "6 weeks", difficulty: "Beginner", category: "Analytics" },
    { id: "a3", title: "SQL for Data Analysis", platform: "Udacity", duration: "8 weeks", difficulty: "Intermediate", category: "Analytics" },
    { id: "a4", title: "Business Intelligence Fundamentals", platform: "LinkedIn Learning", duration: "7 weeks", difficulty: "Intermediate", category: "Analytics" },
    { id: "a5", title: "Thinking, Fast and Slow", platform: "Book by Daniel Kahneman", duration: "Self-paced", difficulty: "Intermediate", category: "Psychology" },
    { id: "a6", title: "Statistics & Probability Basics", platform: "Khan Academy", duration: "Free, self-paced", difficulty: "Beginner", category: "Mathematics" },
  ],
  people: [
    { id: "p1", title: "Effective Communication Skills", platform: "LinkedIn Learning", duration: "3 weeks", difficulty: "Beginner", category: "Soft Skills" },
    { id: "p2", title: "Teaching & Presentation Skills", platform: "Coursera", duration: "5 weeks", difficulty: "Beginner", category: "Education" },
    { id: "p3", title: "Leadership Fundamentals", platform: "edX", duration: "6 weeks", difficulty: "Intermediate", category: "Management" },
    { id: "p4", title: "Conflict Resolution & Mediation", platform: "Udemy", duration: "4 weeks", difficulty: "Intermediate", category: "Soft Skills" },
    { id: "p5", title: "How to Win Friends & Influence People", platform: "Book by Dale Carnegie", duration: "Self-paced", difficulty: "Beginner", category: "Communication" },
    { id: "p6", title: "Emotional Intelligence at Work", platform: "Coursera", duration: "4 weeks", difficulty: "Beginner", category: "Soft Skills" },
  ],
  technology: [
    { id: "t1", title: "Introduction to Programming (Python)", platform: "Codecademy", duration: "6 weeks", difficulty: "Beginner", category: "Programming" },
    { id: "t2", title: "Web Development Basics (HTML/CSS/JS)", platform: "freeCodeCamp", duration: "10 weeks", difficulty: "Beginner", category: "Web Development" },
    { id: "t3", title: "Cloud Computing Fundamentals (AWS)", platform: "AWS Training", duration: "4 weeks", difficulty: "Intermediate", category: "Cloud" },
    { id: "t4", title: "Mobile App Development Intro", platform: "Udacity", duration: "8 weeks", difficulty: "Intermediate", category: "Mobile Dev" },
    { id: "t5", title: "Clean Code", platform: "Book by Robert C. Martin", duration: "Self-paced", difficulty: "Intermediate", category: "Programming" },
    { id: "t6", title: "Introduction to Cybersecurity", platform: "edX", duration: "6 weeks", difficulty: "Beginner", category: "Security" },
  ],
  business: [
    { id: "b1", title: "Business Strategy Essentials", platform: "Coursera", duration: "6 weeks", difficulty: "Beginner", category: "Strategy" },
    { id: "b2", title: "Project Management Basics (PMP Prep)", platform: "Google Career Certificates", duration: "8 weeks", difficulty: "Beginner", category: "Management" },
    { id: "b3", title: "Digital Marketing & Brand Strategy", platform: "HubSpot Academy", duration: "5 weeks", difficulty: "Intermediate", category: "Marketing" },
    { id: "b4", title: "Financial Analysis for Managers", platform: "LinkedIn Learning", duration: "6 weeks", difficulty: "Intermediate", category: "Finance" },
    { id: "b5", title: "The Lean Startup", platform: "Book by Eric Ries", duration: "Self-paced", difficulty: "Beginner", category: "Entrepreneurship" },
    { id: "b6", title: "Negotiation & Persuasion Skills", platform: "Coursera", duration: "5 weeks", difficulty: "Intermediate", category: "Soft Skills" },
  ],
  "hands-on": [
    { id: "h1", title: "Product Design & Prototyping", platform: "Skillshare", duration: "6 weeks", difficulty: "Beginner", category: "Design" },
    { id: "h2", title: "Electronics & Arduino Basics", platform: "Udemy", duration: "8 weeks", difficulty: "Beginner", category: "Engineering" },
    { id: "h3", title: "Video Production Fundamentals", platform: "LinkedIn Learning", duration: "5 weeks", difficulty: "Intermediate", category: "Media" },
    { id: "h4", title: "3D Modeling & Printing", platform: "Skillshare", duration: "7 weeks", difficulty: "Intermediate", category: "Manufacturing" },
    { id: "h5", title: "Make: Electronics", platform: "Book by Charles Platt", duration: "Self-paced", difficulty: "Beginner", category: "Engineering" },
    { id: "h6", title: "Photography Essentials", platform: "Udemy", duration: "4 weeks", difficulty: "Beginner", category: "Media" },
  ],
  science: [
    { id: "s1", title: "Research Methods & Analysis", platform: "Coursera", duration: "7 weeks", difficulty: "Intermediate", category: "Research" },
    { id: "s2", title: "Data Science Foundations", platform: "DataCamp", duration: "10 weeks", difficulty: "Beginner", category: "Data Science" },
    { id: "s3", title: "Introduction to Biotechnology", platform: "edX", duration: "8 weeks", difficulty: "Intermediate", category: "Biology" },
    { id: "s4", title: "Environmental Data Analysis", platform: "Coursera", duration: "6 weeks", difficulty: "Intermediate", category: "Environment" },
    { id: "s5", title: "A Short History of Nearly Everything", platform: "Book by Bill Bryson", duration: "Self-paced", difficulty: "Beginner", category: "Science" },
    { id: "s6", title: "Laboratory Techniques & Safety", platform: "edX", duration: "5 weeks", difficulty: "Beginner", category: "Lab Skills" },
  ],
  communication: [
    { id: "cm1", title: "Social Media Marketing Mastery", platform: "HubSpot Academy", duration: "4 weeks", difficulty: "Beginner", category: "Marketing" },
    { id: "cm2", title: "Copywriting & Persuasion", platform: "Skillshare", duration: "5 weeks", difficulty: "Beginner", category: "Writing" },
    { id: "cm3", title: "Public Speaking & Storytelling", platform: "Udemy", duration: "6 weeks", difficulty: "Intermediate", category: "Communication" },
    { id: "cm4", title: "Content Strategy & SEO", platform: "Moz Academy", duration: "7 weeks", difficulty: "Intermediate", category: "Marketing" },
    { id: "cm5", title: "Everybody Writes", platform: "Book by Ann Handley", duration: "Self-paced", difficulty: "Beginner", category: "Writing" },
    { id: "cm6", title: "Podcast Production Basics", platform: "Skillshare", duration: "3 weeks", difficulty: "Beginner", category: "Media" },
  ],
  helping: [
    { id: "hl1", title: "Mental Health First Aid", platform: "Coursera", duration: "4 weeks", difficulty: "Beginner", category: "Healthcare" },
    { id: "hl2", title: "Nutrition & Wellness Coaching", platform: "Precision Nutrition", duration: "12 weeks", difficulty: "Beginner", category: "Wellness" },
    { id: "hl3", title: "Patient Care Fundamentals", platform: "edX", duration: "8 weeks", difficulty: "Intermediate", category: "Healthcare" },
    { id: "hl4", title: "Health Psychology & Behavior Change", platform: "Coursera", duration: "6 weeks", difficulty: "Intermediate", category: "Psychology" },
    { id: "hl5", title: "Being Mortal", platform: "Book by Atul Gawande", duration: "Self-paced", difficulty: "Beginner", category: "Healthcare" },
    { id: "hl6", title: "Compassionate Caregiving", platform: "Udemy", duration: "4 weeks", difficulty: "Beginner", category: "Soft Skills" },
  ],
  nature: [
    { id: "n1", title: "Environmental Science Basics", platform: "Coursera", duration: "6 weeks", difficulty: "Beginner", category: "Environment" },
    { id: "n2", title: "Sustainable Agriculture Practices", platform: "edX", duration: "8 weeks", difficulty: "Intermediate", category: "Agriculture" },
    { id: "n3", title: "Conservation Biology & Wildlife", platform: "FutureLearn", duration: "10 weeks", difficulty: "Intermediate", category: "Biology" },
    { id: "n4", title: "Climate Change & Sustainability", platform: "UN CC:Learn", duration: "5 weeks", difficulty: "Beginner", category: "Environment" },
    { id: "n5", title: "Silent Spring", platform: "Book by Rachel Carson", duration: "Self-paced", difficulty: "Beginner", category: "Environment" },
    { id: "n6", title: "Renewable Energy Fundamentals", platform: "Coursera", duration: "6 weeks", difficulty: "Intermediate", category: "Energy" },
  ],
};

const SKILL_CATEGORIES = {
  technical: ["Programming", "Web Development", "Cloud", "Mobile Dev", "Data Science", "Analytics"],
  creative: ["Design", "Writing", "Media"],
  business: ["Strategy", "Management", "Marketing", "Finance"],
  interpersonal: ["Soft Skills", "Communication", "Education", "Leadership"],
  specialized: ["Healthcare", "Research", "Engineering", "Environment", "Biology", "Agriculture"],
};

export default function StepTwo({ onNext, onBack, interests }: StepTwoProps) {
  const recommendedResources = useMemo(() => {
    if (!interests?.categories || interests.categories.length === 0) {
      return Object.values(SKILL_LIBRARY).flat().slice(0, 12);
    }
    
    const matched = interests.categories.flatMap(cat => SKILL_LIBRARY[cat] || []);
    const remaining = Object.values(SKILL_LIBRARY).flat()
      .filter(r => !matched.find(m => m.id === r.id))
      .slice(0, Math.max(0, 16 - matched.length));
    
    return [...matched, ...remaining];
  }, [interests]);

  const [resources, setResources] = useState<SkillResource[]>(
    recommendedResources.map((r) => ({ ...r, isAdded: false }))
  );

  const [activeTab, setActiveTab] = useState("all");

  const steps: Step[] = [
    { id: 1, title: "Find My Interest", description: "Discover your passions" },
    { id: 2, title: "Acquire Skills", description: "Build your expertise" },
    { id: 3, title: "Find Positions", description: "Match with opportunities" },
  ];

  const handleToggleResource = (id: string) => {
    setResources((prev) =>
      prev.map((r) => (r.id === id ? { ...r, isAdded: !r.isAdded } : r))
    );
  };

  const addedCount = resources.filter((r) => r.isAdded).length;

  const handleContinue = () => {
    const selectedIds = resources.filter((r) => r.isAdded).map((r) => r.id);
    onNext(selectedIds);
  };

  const filteredResources = activeTab === "all" 
    ? resources 
    : resources.filter(r => {
        const categoryList = SKILL_CATEGORIES[activeTab as keyof typeof SKILL_CATEGORIES] || [];
        return categoryList.includes(r.category);
      });

  const interestSummary = interests?.categories
    ?.map(cat => {
      const labels: Record<string, string> = {
        creative: "Creative & Artistic",
        analytical: "Analytical & Problem Solving",
        mathematics: "Mathematics & Logic",
        people: "Working with People",
        technology: "Technology",
        business: "Business",
        finance: "Finance & Economics",
        "hands-on": "Hands-On",
        science: "Science",
        communication: "Communication",
        helping: "Healthcare",
        nature: "Environment",
        education: "Education & Training",
        arts: "Performing Arts",
        law: "Law & Policy",
        engineering: "Engineering & Design",
      };
      return labels[cat];
    })
    .filter(Boolean) || [];

  return (
    <div className="min-h-screen bg-background">
      <ProgressStepper steps={steps} currentStep={2} />

      <div className="max-w-7xl mx-auto px-4 pb-24">
        <div className="animate-fadeInUp">
          <Card className="p-8 mb-8 bg-gradient-to-br from-primary/5 via-chart-2/5 to-chart-4/5">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-chart-5 flex items-center justify-center">
                  <BookMarked className="h-7 w-7 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-3 bg-gradient-to-r from-primary to-chart-5 bg-clip-text text-transparent">
                  Your Personalized Learning Journey
                </h2>
                {interestSummary.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <Sparkles className="h-4 w-4" />
                      Tailored to your interests:
                    </span>
                    {interestSummary.map((interest, idx) => (
                      <Badge key={idx} variant="secondary" className="bg-primary/10">{interest}</Badge>
                    ))}
                  </div>
                )}
                <p className="text-muted-foreground leading-relaxed text-lg">
                  We've curated a diverse mix of skills across technical, creative, business, and interpersonal domains. 
                  Select courses that excite you and align with your career vision.
                </p>
              </div>
            </div>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 gap-2 h-auto p-2 bg-muted">
            <TabsTrigger value="all" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              All Skills
            </TabsTrigger>
            <TabsTrigger value="technical" className="data-[state=active]:bg-chart-2 data-[state=active]:text-white">
              Technical
            </TabsTrigger>
            <TabsTrigger value="creative" className="data-[state=active]:bg-chart-5 data-[state=active]:text-white">
              Creative
            </TabsTrigger>
            <TabsTrigger value="business" className="data-[state=active]:bg-chart-4 data-[state=active]:text-white">
              Business
            </TabsTrigger>
            <TabsTrigger value="interpersonal" className="data-[state=active]:bg-chart-3 data-[state=active]:text-white">
              People Skills
            </TabsTrigger>
            <TabsTrigger value="specialized" className="data-[state=active]:bg-chart-1 data-[state=active]:text-white">
              Specialized
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="animate-fadeInUp">
            {addedCount > 0 && (
              <Card className="p-5 mb-6 bg-gradient-to-r from-chart-3/10 to-chart-4/10 border-2 border-chart-3/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-chart-3" />
                    <span className="font-semibold">Building your learning path...</span>
                  </div>
                  <Badge variant="secondary" className="bg-chart-3/20 text-chart-3">
                    {addedCount} course{addedCount !== 1 ? 's' : ''} selected
                  </Badge>
                </div>
              </Card>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource, idx) => (
                <div key={resource.id} style={{ animationDelay: `${idx * 30}ms` }} className="animate-fadeInUp">
                  <SkillCard
                    resource={resource}
                    onToggle={handleToggleResource}
                  />
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur border-t p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <Button
            variant="outline"
            onClick={onBack}
            data-testid="button-back"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>

          <div className="flex items-center gap-2">
            {addedCount > 0 && (
              <Badge variant="secondary" data-testid="badge-added-count" className="hidden sm:flex">
                {addedCount} skill{addedCount !== 1 ? 's' : ''} selected
              </Badge>
            )}
          </div>

          <Button 
            onClick={handleContinue} 
            data-testid="button-continue"
            className="bg-gradient-to-r from-primary to-chart-5"
          >
            Find Matching Positions
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
