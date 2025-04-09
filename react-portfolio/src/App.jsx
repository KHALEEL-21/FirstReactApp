import './App.scss';
import { ThemeProvider } from './context/ThemeContext';
import { ColorProvider } from './context/ColorContext';
import ThemeToggle from './components/ThemeToggle';
import ColorPicker from './components/ColorPicker';
import Home from './pages/Home';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider>
      <ColorProvider>
        <div className="app">
          <header className="app-header">
            <div className="branding">
              <h1 className="name">Khaleelullah Sheriff</h1>
              <p className="role">React Developer • 1.5 Years Experience</p>
            </div>
            <div className="theme-controls">
              <ThemeToggle />
              <ColorPicker />
            </div>
          </header>

          <main>
            <Home />
          </main>

          <Footer />
        </div>
      </ColorProvider>
    </ThemeProvider>
  );
}


export default App;
