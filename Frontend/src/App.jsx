import { StatesAndFunctionsProvider } from "./contexts/StatesAndFunctions";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";

export default function App() {
  return (
    <StatesAndFunctionsProvider>
      <main className="min-h-screen w-full flex flex-col bg-custom-grey-50">
        <Navbar />
        <HomePage />
      </main>
    </StatesAndFunctionsProvider>
  );
}
