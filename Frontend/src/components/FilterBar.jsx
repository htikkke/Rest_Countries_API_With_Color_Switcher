import { useStatesAndFunctions } from "../contexts/StatesAndFunctions";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";

const REGIONS = ["Africa", "Americas", "Asia", "Europe", "Oceania"];

export default function FilterBar() {
  const { selectedRegion, setSelectedRegion } = useStatesAndFunctions();
  return (
    <div>
      <button>
        <span>
          {selectedRegion === "All" ? "Filter by Region" : selectedRegion}
        </span>
        <FontAwesomeIcon icon={faChevronDown} />
      </button>
    </div>
  );
}
