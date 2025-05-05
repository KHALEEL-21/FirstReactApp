import './LanguagePicker.scss';
import { FaLanguage } from "react-icons/fa6";
import { useState } from "react";

const LanguagePicker = () => {
  const [open, setOpen] = useState(false); // toggle dropdown open/close
  const [selectedLanguage, setSelectedLanguage] = useState('English'); // store selected language

  const languages = ['English', 'Español', 'Français', 'Deutsch'];

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language);
    setOpen(false); // close dropdown after selecting
    console.log("Selected language:", language);
  };

  return (
    <div className='language-picker-wrapper'>
      <button 
        className="language-icon-button" 
        title="Choose Language"
        onClick={() => setOpen(!open)}
      >
        <FaLanguage size={22} color='rgb(31, 30, 30)' className='icon-button' />
      </button>

      {open && (
        <div className="language-options">
          {languages.map((lang) => (
            <div 
              key={lang}
              className={`language-option ${selectedLanguage === lang ? 'active' : ''}`}
              onClick={() => handleLanguageSelect(lang)}
            >
              {lang}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguagePicker;