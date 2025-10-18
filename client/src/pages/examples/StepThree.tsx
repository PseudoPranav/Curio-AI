import StepThree from "../StepThree";
import { ThemeProvider } from "../../components/ThemeProvider";

export default function StepThreeExample() {
  return (
    <ThemeProvider>
      <StepThree
        onBack={() => console.log("Back clicked")}
        onComplete={() => console.log("Journey completed")}
      />
    </ThemeProvider>
  );
}
