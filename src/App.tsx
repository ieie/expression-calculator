import { Calculator } from './components/Calculator';

export function App() {
  return (
    <main className="app-shell">
      <header className="app-header">
        <h1 className="app-title">Expression Calculator</h1>
      </header>
      <Calculator />
    </main>
  );
}

export default App;
