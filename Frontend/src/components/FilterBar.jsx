import { useStatesAndFunctions } from "../contexts/StatesAndFunctions";

export default function FilterBar() {
  const { selectedRegion, setSelectedRegion } = useStatesAndFunctions();
  return (
    <div>
      <button>
        <span>
          {selectedRegion === "All" ? "Filter by Region" : selectedRegion}
        </span>
      </button>
    </div>
  );
}
