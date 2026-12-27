import moonIcon from "../assets/moon-regular.svg";

export default function Navbar() {
  return (
    <section>
      <div>
        <h1>Where in the world?</h1>
      </div>
      <div>
        <img src={moonIcon} />
        <p>Dark Mode</p>
      </div>
    </section>
  );
}
