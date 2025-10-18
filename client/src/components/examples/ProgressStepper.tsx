import { ProgressStepper } from "../ProgressStepper";

export default function ProgressStepperExample() {
  const steps = [
    { id: 1, title: "Find My Interest", description: "Discover your passions" },
    { id: 2, title: "Acquire Skills", description: "Build your expertise" },
    { id: 3, title: "Find Positions", description: "Match with opportunities" },
  ];

  return <ProgressStepper steps={steps} currentStep={2} />;
}
