import { PositionCard } from "../PositionCard";
import { useState } from "react";

export default function PositionCardExample() {
  const [position, setPosition] = useState({
    id: "1",
    title: "Junior Software Developer",
    company: "TechCorp Inc.",
    location: "Remote",
    type: "Full-time",
    matchPercentage: 85,
    requirements: [
      "1-2 years of programming experience",
      "Knowledge of Python or JavaScript",
      "Strong problem-solving skills",
    ],
    isSaved: false,
  });

  const handleToggle = () => {
    setPosition(prev => ({ ...prev, isSaved: !prev.isSaved }));
  };

  return (
    <div className="p-6 max-w-2xl">
      <PositionCard position={position} onToggleSave={handleToggle} />
    </div>
  );
}
