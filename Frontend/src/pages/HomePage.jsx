import { useStatesAndFunctions } from "../contexts/StatesAndFunctions";

export default function HomePage() {
  const { mode } = useStatesAndFunctions();

  return (
    <section
      className={`flex-1 w-full ${mode === "Dark" ? "bg-custom-blue-950" : "bg-custom-grey-50"}`}
    ></section>
  );
}
