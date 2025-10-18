import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, MapPin, Briefcase, ChevronDown, ChevronUp, ExternalLink, Check } from "lucide-react";

export type Position = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  matchPercentage: number;
  requirements: string[];
  isSaved?: boolean;
};

type PositionCardProps = {
  position: Position;
  onToggleSave: (id: string) => void;
};

export function PositionCard({ position, onToggleSave }: PositionCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const matchColor =
    position.matchPercentage >= 85
      ? "text-chart-3"
      : position.matchPercentage >= 70
      ? "text-chart-4"
      : "text-chart-2";

  const matchBgColor =
    position.matchPercentage >= 85
      ? "bg-chart-3/10 border-chart-3/30"
      : position.matchPercentage >= 70
      ? "bg-chart-4/10 border-chart-4/30"
      : "bg-chart-2/10 border-chart-2/30";

  // Mock job board links
  const jobBoardLinks = [
    "https://www.linkedin.com/jobs",
    "https://www.indeed.com",
    "https://www.glassdoor.com/Job",
    "https://www.dice.com",
  ];
  const randomLink = jobBoardLinks[Math.floor(Math.random() * jobBoardLinks.length)];

  const benefits = [
    "Competitive salary & equity",
    "Health, dental & vision insurance",
    "Flexible remote work",
    "Professional development budget",
    "Generous PTO policy",
  ];

  return (
    <Card 
      className={`overflow-hidden transition-all duration-300 hover-elevate ${
        position.isSaved ? "border-2 border-chart-5 bg-chart-5/5" : ""
      }`}
      data-testid={`card-position-${position.id}`}
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="font-semibold text-xl" data-testid={`text-position-title-${position.id}`}>
                {position.title}
              </h3>
              <Badge className={`border ${matchBgColor} ${matchColor}`}>
                {position.matchPercentage}% match
              </Badge>
            </div>
            <p className="text-base text-muted-foreground mb-3 font-medium">{position.company}</p>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                <span>{position.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Briefcase className="h-4 w-4" />
                <span>{position.type}</span>
              </div>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onToggleSave(position.id)}
            className={position.isSaved ? "text-chart-5" : ""}
            data-testid={`button-save-position-${position.id}`}
          >
            <Heart
              className={`h-6 w-6 ${
                position.isSaved ? "fill-chart-5" : ""
              }`}
            />
          </Button>
        </div>
        
        <div className="space-y-1.5 mb-4">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Key Requirements</p>
          {position.requirements.slice(0, isExpanded ? undefined : 3).map((req, idx) => (
            <div key={idx} className="flex items-start gap-2 text-sm">
              <Check className="h-4 w-4 text-chart-3 flex-shrink-0 mt-0.5" />
              <span>{req}</span>
            </div>
          ))}
          {!isExpanded && position.requirements.length > 3 && (
            <p className="text-xs text-muted-foreground pl-6">
              +{position.requirements.length - 3} more requirements
            </p>
          )}
        </div>

        {isExpanded && (
          <div className="mb-4 pt-4 border-t animate-fadeInUp">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Benefits & Perks</p>
            <div className="grid grid-cols-1 gap-1.5">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-2 text-sm">
                  <Sparkles className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        
        <div className="flex gap-2">
          <Button
            variant="default"
            size="sm"
            className="flex-1 bg-gradient-to-r from-primary to-chart-5"
            asChild
          >
            <a
              href={randomLink}
              target="_blank"
              rel="noopener noreferrer"
              data-testid={`link-apply-${position.id}`}
            >
              View on Job Board
              <ExternalLink className="h-4 w-4 ml-2" />
            </a>
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            data-testid={`button-expand-${position.id}`}
          >
            {isExpanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
}

function Sparkles({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
      />
    </svg>
  );
}
