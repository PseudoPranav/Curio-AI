import Landing from "../Landing";
import { ThemeProvider } from "../../components/ThemeProvider";

export default function LandingExample() {
  return (
    <ThemeProvider>
      <Landing onStart={() => console.log("Start journey clicked")} />
    </ThemeProvider>
  );
}
