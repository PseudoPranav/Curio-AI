import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PositionCard, type Position } from "@/components/PositionCard";
import { ProgressStepper, type Step } from "@/components/ProgressStepper";
import { ArrowLeft, Heart, Download, Sparkles, TrendingUp, Target, Filter } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type StepThreeProps = {
  onBack: () => void;
  onComplete: () => void;
  interests?: { categories: string[], freeform: string, preferences: Record<string, number> };
  skills?: string[];
};

//todo: remove mock functionality
const POSITION_LIBRARY: Record<string, Position[]> = {
  creative: [
    { id: "cr1", title: "Junior Graphic Designer", company: "Creative Studio", location: "Remote", type: "Full-time", matchPercentage: 88, requirements: ["Adobe Creative Suite proficiency", "Portfolio showcasing design work", "Collaborative mindset & feedback receptiveness"] },
    { id: "cr2", title: "Content Creator & Strategist", company: "Media Company", location: "Hybrid - NYC", type: "Full-time", matchPercentage: 85, requirements: ["Writing and storytelling abilities", "Social media platform expertise", "Creative thinking & trend awareness"] },
    { id: "cr3", title: "UX/UI Design Intern", company: "Tech Startup", location: "San Francisco, CA", type: "Internship", matchPercentage: 82, requirements: ["Basic design principles knowledge", "Figma or Sketch experience", "User-centered design mindset"] },
  ],
  analytical: [
    { id: "an1", title: "Junior Data Analyst", company: "Tech Analytics Inc", location: "Remote", type: "Full-time", matchPercentage: 92, requirements: ["Excel and SQL proficiency", "Strong problem-solving skills", "Attention to detail & analytical thinking"] },
    { id: "an2", title: "Business Intelligence Analyst", company: "Consulting Group", location: "San Francisco, CA", type: "Full-time", matchPercentage: 87, requirements: ["Data visualization tools (Tableau/PowerBI)", "Business acumen & communication", "Statistical analysis fundamentals"] },
    { id: "an3", title: "Operations Analyst", company: "Logistics Corp", location: "Chicago, IL", type: "Full-time", matchPercentage: 84, requirements: ["Process optimization mindset", "Excel & data analysis skills", "Cross-functional collaboration"] },
  ],
  people: [
    { id: "pe1", title: "Learning & Development Coordinator", company: "EdTech Solutions", location: "Remote", type: "Full-time", matchPercentage: 90, requirements: ["Teaching or facilitation experience", "Strong interpersonal skills", "Curriculum design interest"] },
    { id: "pe2", title: "HR Generalist", company: "People First Corp", location: "Austin, TX", type: "Full-time", matchPercentage: 83, requirements: ["Empathy & active listening", "HR fundamentals knowledge", "Organizational abilities"] },
    { id: "pe3", title: "Community Manager", company: "Social Platform", location: "Remote", type: "Full-time", matchPercentage: 86, requirements: ["Community building experience", "Communication excellence", "Conflict resolution skills"] },
  ],
  technology: [
    { id: "te1", title: "Junior Software Developer", company: "TechStartup", location: "Remote", type: "Full-time", matchPercentage: 91, requirements: ["Programming fundamentals (Python/JavaScript)", "Problem-solving & debugging skills", "Continuous learning mindset"] },
    { id: "te2", title: "IT Support Specialist", company: "Enterprise Solutions", location: "Seattle, WA", type: "Full-time", matchPercentage: 86, requirements: ["Technical troubleshooting ability", "Customer service orientation", "Basic networking knowledge"] },
    { id: "te3", title: "Frontend Developer", company: "Design Agency", location: "Remote", type: "Full-time", matchPercentage: 89, requirements: ["HTML/CSS/JavaScript proficiency", "React or Vue.js experience", "Design sensibility"] },
  ],
  business: [
    { id: "bu1", title: "Project Coordinator", company: "Business Dynamics", location: "Hybrid - Boston", type: "Full-time", matchPercentage: 89, requirements: ["Organizational & time management", "Project management tools knowledge", "Team collaboration skills"] },
    { id: "bu2", title: "Marketing Coordinator", company: "Brand Solutions", location: "Remote", type: "Full-time", matchPercentage: 84, requirements: ["Digital marketing fundamentals", "Creative campaign thinking", "Analytics & reporting skills"] },
    { id: "bu3", title: "Strategy Analyst", company: "Consulting Firm", location: "New York, NY", type: "Full-time", matchPercentage: 87, requirements: ["Strategic thinking ability", "Business analysis skills", "Presentation & communication"] },
  ],
  "hands-on": [
    { id: "ha1", title: "Product Designer", company: "Innovation Lab", location: "San Francisco, CA", type: "Full-time", matchPercentage: 87, requirements: ["Prototyping & fabrication skills", "Design thinking methodology", "Hands-on building experience"] },
    { id: "ha2", title: "Video Production Specialist", company: "Media House", location: "Los Angeles, CA", type: "Full-time", matchPercentage: 85, requirements: ["Video editing software expertise", "Camera & lighting knowledge", "Creative storytelling vision"] },
    { id: "ha3", title: "Technical Designer", company: "Manufacturing Co", location: "Detroit, MI", type: "Full-time", matchPercentage: 83, requirements: ["CAD software proficiency", "Technical drawing skills", "Manufacturing process understanding"] },
  ],
  science: [
    { id: "sc1", title: "Research Assistant", company: "University Lab", location: "Cambridge, MA", type: "Full-time", matchPercentage: 90, requirements: ["Research methodology knowledge", "Data collection & analysis skills", "Scientific curiosity & rigor"] },
    { id: "sc2", title: "Lab Technician", company: "BioTech Solutions", location: "San Diego, CA", type: "Full-time", matchPercentage: 86, requirements: ["Laboratory techniques proficiency", "Attention to detail", "Safety protocols adherence"] },
    { id: "sc3", title: "Data Scientist (Entry)", company: "Research Institute", location: "Remote", type: "Full-time", matchPercentage: 88, requirements: ["Statistical analysis & programming", "Machine learning basics", "Scientific communication skills"] },
  ],
  communication: [
    { id: "co1", title: "Social Media Manager", company: "Digital Agency", location: "Remote", type: "Full-time", matchPercentage: 88, requirements: ["Platform expertise (Instagram, LinkedIn, TikTok)", "Content creation & scheduling", "Analytics & performance tracking"] },
    { id: "co2", title: "Communications Specialist", company: "NonProfit Org", location: "Washington, DC", type: "Full-time", matchPercentage: 84, requirements: ["Writing & editing excellence", "Public relations fundamentals", "Storytelling for impact"] },
    { id: "co3", title: "Brand Copywriter", company: "Creative Agency", location: "Remote", type: "Full-time", matchPercentage: 86, requirements: ["Persuasive writing skills", "Brand voice development", "Creative ideation ability"] },
  ],
  helping: [
    { id: "he1", title: "Wellness Coach", company: "Health & Wellness Center", location: "Remote", type: "Full-time", matchPercentage: 89, requirements: ["Coaching certification (or willingness to obtain)", "Empathy & active listening", "Health & nutrition knowledge"] },
    { id: "he2", title: "Patient Experience Coordinator", company: "Healthcare Network", location: "Chicago, IL", type: "Full-time", matchPercentage: 87, requirements: ["Compassionate patient interaction", "Healthcare systems knowledge", "Problem-solving & advocacy"] },
    { id: "he3", title: "Mental Health Support Specialist", company: "Counseling Center", location: "Hybrid - Portland", type: "Full-time", matchPercentage: 85, requirements: ["Crisis intervention training", "Emotional intelligence", "Resource coordination skills"] },
  ],
  nature: [
    { id: "na1", title: "Environmental Educator", company: "Conservation Society", location: "Portland, OR", type: "Full-time", matchPercentage: 88, requirements: ["Environmental science knowledge", "Public speaking & teaching ability", "Passion for conservation"] },
    { id: "na2", title: "Sustainability Coordinator", company: "Green Solutions", location: "Remote", type: "Full-time", matchPercentage: 85, requirements: ["Sustainability principles expertise", "Project management skills", "Stakeholder engagement"] },
    { id: "na3", title: "Field Research Assistant", company: "Wildlife Foundation", location: "Various (Field)", type: "Full-time", matchPercentage: 87, requirements: ["Outdoor field work readiness", "Data collection skills", "Species identification knowledge"] },
  ],
};

export default function StepThree({ onBack, onComplete, interests, skills }: StepThreeProps) {
  const [sortBy, setSortBy] = useState<"match" | "recent">("match");
  
  const matchedPositions = useMemo(() => {
    if (!interests?.categories || interests.categories.length === 0) {
      return Object.values(POSITION_LIBRARY).flat().slice(0, 8);
    }
    
    const positions = interests.categories.flatMap(cat => POSITION_LIBRARY[cat] || []);
    
    return positions.length > 0 ? positions : Object.values(POSITION_LIBRARY).flat().slice(0, 8);
  }, [interests]);

  const [positions, setPositions] = useState<Position[]>(
    matchedPositions.map((p) => ({ ...p, isSaved: false }))
  );

  const sortedPositions = useMemo(() => {
    if (sortBy === "match") {
      return [...positions].sort((a, b) => b.matchPercentage - a.matchPercentage);
    }
    return positions;
  }, [positions, sortBy]);

  const steps: Step[] = [
    { id: 1, title: "Find My Interest", description: "Discover your passions" },
    { id: 2, title: "Acquire Skills", description: "Build your expertise" },
    { id: 3, title: "Find Positions", description: "Match with opportunities" },
  ];

  const handleToggleSave = (id: string) => {
    setPositions((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isSaved: !p.isSaved } : p))
    );
  };

  const savedCount = positions.filter((p) => p.isSaved).length;
  const avgMatch = Math.round(positions.reduce((acc, p) => acc + p.matchPercentage, 0) / positions.length);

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
      <ProgressStepper steps={steps} currentStep={3} />

      <div className="max-w-6xl mx-auto px-4 pb-24">
        <div className="animate-fadeInUp">
          <Card className="p-8 mb-6 bg-gradient-to-br from-primary/10 via-chart-5/10 to-chart-4/10 border-2 border-primary/20">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-chart-5 flex items-center justify-center animate-float">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-3 bg-gradient-to-r from-primary to-chart-5 bg-clip-text text-transparent">
                  Your Personalized Career Matches
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                  <div className="bg-background/60 rounded-lg p-4 border border-primary/20">
                    <div className="flex items-center gap-2 mb-1">
                      <Target className="h-4 w-4 text-chart-3" />
                      <span className="text-xs font-semibold text-muted-foreground">Avg Match</span>
                    </div>
                    <p className="text-2xl font-bold text-chart-3">{avgMatch}%</p>
                  </div>
                  
                  <div className="bg-background/60 rounded-lg p-4 border border-primary/20">
                    <div className="flex items-center gap-2 mb-1">
                      <TrendingUp className="h-4 w-4 text-chart-4" />
                      <span className="text-xs font-semibold text-muted-foreground">Opportunities</span>
                    </div>
                    <p className="text-2xl font-bold text-chart-4">{positions.length}</p>
                  </div>
                  
                  <div className="bg-background/60 rounded-lg p-4 border border-primary/20">
                    <div className="flex items-center gap-2 mb-1">
                      <Heart className="h-4 w-4 text-chart-5" />
                      <span className="text-xs font-semibold text-muted-foreground">Saved</span>
                    </div>
                    <p className="text-2xl font-bold text-chart-5">{savedCount}</p>
                  </div>
                </div>

                {interestSummary.length > 0 && (
                  <div className="p-4 bg-background/50 rounded-lg border border-primary/20">
                    <p className="text-sm font-semibold mb-2 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-primary" />
                      Your journey so far:
                    </p>
                    <div className="space-y-2">
                      <div>
                        <span className="text-xs text-muted-foreground">Interests: </span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {interestSummary.map((interest, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs bg-primary/10">{interest}</Badge>
                          ))}
                        </div>
                      </div>
                      {skills && skills.length > 0 && (
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">Skills selected: </span>
                          <Badge variant="secondary" className="text-xs bg-chart-3/10">{skills.length} learning paths</Badge>
                        </div>
                      )}
                    </div>
                  </div>
                )}
                
                <p className="text-muted-foreground leading-relaxed mt-4">
                  These positions have been carefully matched based on your interests, work preferences, and chosen skills. 
                  Higher match percentages indicate stronger alignment with your profile.
                </p>
              </div>
            </div>
          </Card>
        </div>

        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold">Available Positions</h3>
          <Select value={sortBy} onValueChange={(val) => setSortBy(val as "match" | "recent")}>
            <SelectTrigger className="w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="match">Best Match First</SelectItem>
              <SelectItem value="recent">Recently Added</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-4">
          {sortedPositions.map((position, idx) => (
            <div key={position.id} style={{ animationDelay: `${idx * 50}ms` }} className="animate-fadeInUp">
              <PositionCard
                position={position}
                onToggleSave={handleToggleSave}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur border-t p-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <Button
            variant="outline"
            onClick={onBack}
            data-testid="button-back"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>

          <div className="flex items-center gap-3">
            {savedCount > 0 && (
              <Badge variant="secondary" data-testid="badge-saved-count" className="bg-chart-5/20 text-chart-5">
                <Heart className="h-3 w-3 mr-1 fill-current" />
                {savedCount} saved
              </Badge>
            )}
            <Button 
              onClick={onComplete} 
              data-testid="button-complete"
              className="bg-gradient-to-r from-primary to-chart-5"
            >
              <Download className="h-4 w-4 mr-2" />
              Complete Journey
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
