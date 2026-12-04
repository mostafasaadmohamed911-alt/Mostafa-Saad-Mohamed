
import ProfileCard from "./ProfileCard";
import "./App.css";

function App() {
  return (
    <main className="app">
      <h1>My Profile</h1>

      <ProfileCard
        name="Mostafa Saad Mohamed"
        role="Frontend Developer"
      />
    </main>
  );
}

export default App;
