import StepTwo from "../StepTwo";
import { ThemeProvider } from "../../components/ThemeProvider";

export default function StepTwoExample() {
  return (
    <ThemeProvider>
      <StepTwo
        onNext={(skills) => console.log("Skills selected:", skills)}
        onBack={() => console.log("Back clicked")}
      />
    </ThemeProvider>
  );
}
