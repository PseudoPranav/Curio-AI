import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, TrendingUp, ExternalLink, Check, Plus, ChevronDown, ChevronUp, BookOpen } from "lucide-react";

export type SkillResource = {
  id: string;
  title: string;
  platform: string;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  category: string;
  isAdded?: boolean;
};

type SkillCardProps = {
  resource: SkillResource;
  onToggle: (id: string) => void;
};

export function SkillCard({ resource, onToggle }: SkillCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const difficultyColor = {
    Beginner: "bg-chart-3/10 text-chart-3 border-chart-3/30",
    Intermediate: "bg-chart-4/10 text-chart-4 border-chart-4/30",
    Advanced: "bg-chart-5/10 text-chart-5 border-chart-5/30",
  };

  const platformLinks: Record<string, string> = {
    "Skillshare": "https://www.skillshare.com",
    "Coursera": "https://www.coursera.org",
    "edX": "https://www.edx.org",
    "Udacity": "https://www.udacity.com",
    "LinkedIn Learning": "https://www.linkedin.com/learning",
    "Codecademy": "https://www.codecademy.com",
    "freeCodeCamp": "https://www.freecodecamp.org",
    "DataCamp": "https://www.datacamp.com",
    "Udemy": "https://www.udemy.com",
    "HubSpot Academy": "https://academy.hubspot.com",
    "Google Career Certificates": "https://grow.google/certificates",
    "AWS Training": "https://aws.amazon.com/training",
    "Interaction Design Foundation": "https://www.interaction-design.org",
    "Domestika": "https://www.domestika.org",
    "Precision Nutrition": "https://www.precisionnutrition.com",
    "FutureLearn": "https://www.futurelearn.com",
    "Moz Academy": "https://academy.moz.com",
    "UN CC:Learn": "https://www.uncclearn.org",
  };

  const mockDescriptions: Record<string, { description: string; outcomes: string[] }> = {
    "Programming": {
      description: "Master fundamental programming concepts and build real-world projects that showcase your skills.",
      outcomes: ["Write clean, efficient code", "Debug complex problems", "Build functional applications"]
    },
    "Web Development": {
      description: "Create responsive, modern websites and web applications from scratch.",
      outcomes: ["Build complete websites", "Master HTML/CSS/JavaScript", "Deploy live projects"]
    },
    "Design": {
      description: "Learn visual design principles and create stunning user experiences that delight users.",
      outcomes: ["Create professional designs", "Understand color theory & typography", "Master design tools"]
    },
    "Analytics": {
      description: "Analyze data to drive business decisions and uncover valuable insights.",
      outcomes: ["Work with large datasets", "Create compelling visualizations", "Draw actionable conclusions"]
    },
    "Soft Skills": {
      description: "Develop essential interpersonal and professional competencies for career success.",
      outcomes: ["Communicate effectively", "Lead with confidence", "Collaborate seamlessly"]
    },
    "Management": {
      description: "Learn to lead teams, manage projects, and drive organizational success.",
      outcomes: ["Lead high-performing teams", "Manage complex projects", "Make strategic decisions"]
    },
    "Marketing": {
      description: "Master modern marketing strategies to reach and engage your target audience.",
      outcomes: ["Create effective campaigns", "Understand customer psychology", "Measure marketing ROI"]
    },
    "default": {
      description: "Gain practical skills through hands-on learning and expert instruction.",
      outcomes: ["Apply knowledge immediately", "Build portfolio projects", "Advance your career"]
    }
  };

  const categoryInfo = mockDescriptions[resource.category] || mockDescriptions["default"];

  return (
    <Card
      className={`overflow-hidden transition-all duration-300 hover-elevate ${
        resource.isAdded ? "border-2 border-primary bg-primary/5" : ""
      }`}
      data-testid={`card-skill-${resource.id}`}
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <Badge variant="outline" className="text-xs">
            {resource.category}
          </Badge>
          <Badge className={`text-xs border ${difficultyColor[resource.difficulty]}`}>
            {resource.difficulty}
          </Badge>
        </div>

        <h3 className="font-semibold text-lg mb-3 leading-tight" data-testid={`text-skill-title-${resource.id}`}>
          {resource.title}
        </h3>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <TrendingUp className="h-4 w-4 flex-shrink-0" />
            <span>{resource.platform}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4 flex-shrink-0" />
            <span>{resource.duration}</span>
          </div>
        </div>

        {isExpanded && (
          <div className="mb-4 pt-4 border-t animate-fadeInUp">
            <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
              {categoryInfo.description}
            </p>
            <div className="space-y-1">
              <p className="text-xs font-semibold text-muted-foreground mb-2">You'll learn to:</p>
              {categoryInfo.outcomes.map((outcome, idx) => (
                <div key={idx} className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-chart-3 flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{outcome}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-2">
          <Button
            variant={resource.isAdded ? "default" : "outline"}
            size="sm"
            onClick={() => onToggle(resource.id)}
            className="flex-1"
            data-testid={`button-toggle-skill-${resource.id}`}
          >
            {resource.isAdded ? (
              <>
                <Check className="h-4 w-4 mr-2" />
                Added
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 mr-2" />
                Add to Path
              </>
            )}
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            data-testid={`button-expand-${resource.id}`}
          >
            {isExpanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            asChild
          >
            <a
              href={platformLinks[resource.platform] || "#"}
              target="_blank"
              rel="noopener noreferrer"
              data-testid={`link-platform-${resource.id}`}
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </Card>
  );
}
