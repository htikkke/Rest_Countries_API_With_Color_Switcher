import { useStatesAndFunctions } from "../contexts/StatesAndFunctions";

export default function SearchBar() {
  const { mode, setSearchItem, searchItem } = useStatesAndFunctions();

  return (
    <div className="relative w-full max-w-md font-sans">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`w-4 h-4 absolute left-6 top-1/2 -translate-y-1/2 pointer-events-none ${
          mode === "Dark" ? "text-slate-300" : "text-slate-400"
        }`}
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>

      <input
        type="text"
        value={searchItem}
        onChange={(e) => setSearchItem(e.target.value)}
        placeholder="Search for a country..."
        aria-label="Search for a country"
        className={`w-full h-14 pl-16 pr-6 rounded-md text-sm transition-colors focus:outline-none focus:ring-2 ${
          mode === "Dark"
            ? "bg-custom-grey-950 text-white placeholder:text-slate-400 shadow-[0_2px_10px_rgba(0,0,0,0.35)] focus:ring-slate-600"
            : "bg-white text-slate-900 placeholder:text-slate-400 shadow-[0_2px_12px_rgba(0,0,0,0.06)] focus:ring-slate-200"
        }`}
      />
    </div>
  );
}
