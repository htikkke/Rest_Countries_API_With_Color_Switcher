import { useStatesAndFunctions } from "../contexts/StatesAndFunctions";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";

const REGIONS = ["Africa", "Americas", "Asia", "Europe", "Oceania"];

export default function FilterBar() {
  const { selectedRegion, isFilterOpen, setIsFilterOpen, handleSelectRegion } =
    useStatesAndFunctions();
  return (
    <div>
      <button
        type="button"
        onClick={() => setIsFilterOpen((prev) => !prev)}
        aria-expanded={isFilterOpen}
      >
        <span>
          {selectedRegion === "All" ? "Filter by Region" : selectedRegion}
        </span>
        <FontAwesomeIcon icon={faChevronDown} />
      </button>

      {isFilterOpen && (
        <ul role="listbox">
          <li>
            <button type="button" onClick={() => handleSelectRegion("All")}>
              All Regions
            </button>
          </li>
          {REGIONS.map((region) => (
            <li key={region}>
              <button type="button" onClick={() => handleSelectRegion(region)}>
                {region}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
