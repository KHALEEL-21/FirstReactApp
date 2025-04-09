import { useColor } from '../context/ColorContext';

function ColorPicker() {
  const { primaryColor, setPrimaryColor } = useColor();

  return (
    <input
      type="color"
      value={primaryColor}
      onChange={(e) => setPrimaryColor(e.target.value)}
      title="Pick Theme Color"
    />
  );
}

export default ColorPicker;
