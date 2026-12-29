import { useStatesAndFunctions } from "../contexts/StatesAndFunctions";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";

export default function HomePage() {
  const { mode } = useStatesAndFunctions();

  return (
    // Home-Page
    <section
      className={`flex-1 w-full ${mode === "Dark" ? "bg-custom-blue-950" : "bg-custom-grey-50"} relative p-10`}
    >
      {/* Search bar and filter section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <SearchBar />
        <FilterBar />
      </div>
    </section>
  );
}
