import { StatesAndFunctionsProvider } from "./contexts/StatesAndFunctions";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <StatesAndFunctionsProvider>
      <main className="min-h-screen w-full bg-custom-grey-50">
        <Navbar />
      </main>
    </StatesAndFunctionsProvider>
  );
}
