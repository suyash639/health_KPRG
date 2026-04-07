import Dashboard from "./pages/Dashboard";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__logo">
          <span className="app-header__icon">💓</span>
          <h1>Swasthya Tracker</h1>
        </div>
        <p className="app-header__subtitle">
          Real-time IoT Health Monitoring Dashboard
        </p>
      </header>
      <main>
        <Dashboard />
      </main>
    </div>
  );
}

export default App;
