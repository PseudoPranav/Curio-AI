import { useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import Landing from "@/pages/Landing";
import StepOne from "@/pages/StepOne";
import StepTwo from "@/pages/StepTwo";
import StepThree from "@/pages/StepThree";

type AppStep = "landing" | "step1" | "step2" | "step3";

function App() {
  const [currentStep, setCurrentStep] = useState<AppStep>("landing");
  const [stepOneData, setStepOneData] = useState<{ categories: string[], freeform: string, preferences: Record<string, number> }>({ 
    categories: [], 
    freeform: "",
    preferences: {}
  });
  const [stepTwoData, setStepTwoData] = useState<string[]>([]);

  const handleStartJourney = () => {
    setCurrentStep("step1");
  };

  const handleStepOneComplete = (data: { categories: string[], freeform: string, preferences: Record<string, number> }) => {
    setStepOneData(data);
    setCurrentStep("step2");
  };

  const handleStepTwoComplete = (skills: string[]) => {
    setStepTwoData(skills);
    setCurrentStep("step3");
  };

  const handleComplete = () => {
    console.log("Journey completed!", { stepOneData, stepTwoData });
    setCurrentStep("landing");
    setStepOneData({ categories: [], freeform: "", preferences: {} });
    setStepTwoData([]);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          {currentStep === "landing" && <Landing onStart={handleStartJourney} />}
          {currentStep === "step1" && (
            <StepOne
              onNext={handleStepOneComplete}
              onBack={() => setCurrentStep("landing")}
            />
          )}
          {currentStep === "step2" && (
            <StepTwo
              onNext={handleStepTwoComplete}
              onBack={() => setCurrentStep("step1")}
              interests={stepOneData}
            />
          )}
          {currentStep === "step3" && (
            <StepThree
              onBack={() => setCurrentStep("step2")}
              onComplete={handleComplete}
              interests={stepOneData}
              skills={stepTwoData}
            />
          )}
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
