import { SkillCard } from "../SkillCard";
import { useState } from "react";

export default function SkillCardExample() {
  const [resource, setResource] = useState({
    id: "1",
    title: "Introduction to Python Programming",
    platform: "Coursera",
    duration: "6 weeks",
    difficulty: "Beginner" as const,
    category: "Programming",
    isAdded: false,
  });

  const handleToggle = () => {
    setResource(prev => ({ ...prev, isAdded: !prev.isAdded }));
  };

  return (
    <div className="p-6 max-w-md">
      <SkillCard resource={resource} onToggle={handleToggle} />
    </div>
  );
}
