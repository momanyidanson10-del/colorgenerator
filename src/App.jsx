

import ColorList from './colorList';
import Form from './form';
import Values from 'values.js';
import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';

const App = () => {
  const [colors, setColors] = useState(new Values('#f15025').all(10));

  const addColor = (color) => {
    try {
      const newColors = new Values(color).all(10);
      setColors(newColors);
    } catch (error) {
      toast.error(error.message);
    }
  };
  
  return (
    <main>
      <div className='app-header'>
        <h1>Color Palette Generator</h1>
        <p className='app-description'>
          Select a color or enter a hex code to generate a beautiful color palette with various shades and tints. Click on any color to copy its hex value to your clipboard.
        </p>
      </div>
      <Form addColor={addColor} />
      <ColorList colors={colors} />
      <ToastContainer position='top-center' />
    </main>
  );
};
export default App;
