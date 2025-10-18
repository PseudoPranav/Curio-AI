import StepOne from "../StepOne";
import { ThemeProvider } from "../../components/ThemeProvider";

export default function StepOneExample() {
  return (
    <ThemeProvider>
      <StepOne
        onNext={(data) => console.log("Step 1 complete:", data)}
        onBack={() => console.log("Back clicked")}
      />
    </ThemeProvider>
  );
}
