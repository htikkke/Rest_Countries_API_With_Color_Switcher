import { useStatesAndFunctions } from "../contexts/StatesAndFunctions";
import moonIcon from "../assets/moon-regular.svg";

export default function Navbar() {
  const { mode, toggleMode } = useStatesAndFunctions();
  return (
    <header
      className={`h-20 ${mode === "Light" ? "bg-white" : "bg-custom-grey-950"} shadow-md font-sans transition-all`}
    >
      <div className="h-full max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
        <h1
          className={`font-bold text-base sm:text-xl ${mode === "Light" ? "text-custom-blue-900" : "text-white"}`}
        >
          Where in the world?
        </h1>
        <button
          type="button"
          onClick={toggleMode}
          className={`flex items-center gap-2 font-semibold text-sm ${mode === "Light" ? "text-custom-grey-950" : "text-white"} transition cursor-pointer`}
        >
          <img
            src={moonIcon}
            alt=""
            className={`w-4 h-4 ${mode === "Dark" ? "brightness-0 invert" : ""}`}
          />
          <span className="font-bold">
            {mode === "Light" ? "Dark Mode" : "Light Mode"}
          </span>
        </button>
      </div>
    </header>
  );
}
