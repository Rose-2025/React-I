import Header from "./components/Header";
import ProfileCard from "./components/ProfileCard";
import Counter from "./components/Counter";


import BrightHoly from "./assets/BrightHoly.png";
import GloriaSmith from "./assets/GloriaSmith.png";
import JohnSam from "./assets/JohnSam.png";

function App() {
  return (
    <div>
      <Header />

      <div style={{ display: "flex", gap: "20px" }}>
        <ProfileCard
          name="Bright Holy"
          age={25}
          image={BrightHoly}
        />

        <ProfileCard
          name="Gloria Smith"
          age={22}
          image={GloriaSmith}
        />

        <ProfileCard
          name="John Sam"
          age={28}
          image={JohnSam}
        />
      </div>

      <Counter />
    </div>
  );
}

export default App;
