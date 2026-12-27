import { useStatesAndFunctions } from "../contexts/StatesAndFunctions";
import moonIcon from "../assets/moon-regular.svg";

export default function Navbar() {
  const { mode, toggleMode } = useStatesAndFunctions();
  return (
    <header className="h-20 bg-white shadow-md font-sans">
      <div className="h-full max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
        <h1 className="font-bold text-base sm:text-xl text-custom-blue-900">
          Where in the world?
        </h1>
        <button
          type="button"
          onClick={toggleMode}
          className="flex items-center gap-2 font-semibold text-sm text-custom-grey-950 transition cursor-pointer"
        >
          <img src={moonIcon} alt="" className="w-4 h-4" />
          <span className="font-bold">
            {mode === "Light" ? "Light Mode" : "Dark Mode"}
          </span>
        </button>
      </div>
    </header>
  );
}
