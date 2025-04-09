import { useTheme } from '../context/ThemeContext';
import "./ThemeToggle.scss";

function ThemeToggle() {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <button onClick={() => setDarkMode(!darkMode)} className='themeButtonStyles'>
      {darkMode ?  <span className='sun-icon'>🌞</span> : 
      <span className='moon-icon'>🌙</span>
      }
    </button>
  );
}

export default ThemeToggle;
