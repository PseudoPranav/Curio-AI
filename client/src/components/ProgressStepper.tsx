import { Check } from "lucide-react";

export type Step = {
  id: number;
  title: string;
  description: string;
};

type ProgressStepperProps = {
  steps: Step[];
  currentStep: number;
};

export function ProgressStepper({ steps, currentStep }: ProgressStepperProps) {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between relative">
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.id;
          const isCurrent = currentStep === step.id;
          const isUpcoming = currentStep < step.id;

          return (
            <div key={step.id} className="flex flex-col items-center flex-1 relative">
              {index < steps.length - 1 && (
                <div
                  className={`absolute top-6 left-1/2 w-full h-0.5 -z-10 transition-colors duration-300 ${
                    isCompleted ? "bg-chart-3" : "bg-border"
                  }`}
                  style={{ width: "calc(100% - 3rem)" }}
                />
              )}
              
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  isCompleted
                    ? "bg-chart-3 border-chart-3"
                    : isCurrent
                    ? "bg-primary border-primary"
                    : "bg-background border-border"
                }`}
                data-testid={`step-circle-${step.id}`}
              >
                {isCompleted ? (
                  <Check className="h-6 w-6 text-white" />
                ) : (
                  <span
                    className={`text-sm font-semibold ${
                      isCurrent ? "text-primary-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {step.id}
                  </span>
                )}
              </div>
              
              <div className="mt-3 text-center">
                <p
                  className={`text-sm font-semibold ${
                    isCurrent ? "text-foreground" : "text-muted-foreground"
                  }`}
                  data-testid={`step-title-${step.id}`}
                >
                  {step.title}
                </p>
                <p className="text-xs text-muted-foreground mt-1 hidden sm:block">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
