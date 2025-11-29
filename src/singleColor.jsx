import { toast } from 'react-toastify';

const SingleColor = ({ color, index }) => {
  const { hex, weight } = color;
  
  const handleCopyColor = () => {
    navigator.clipboard.writeText(`#${hex}`);
    toast.success('color copied to clipboard');
  };
  
  return (
    <article
      className={index > 10 ? 'color color-light' : 'color'}
      style={{ backgroundColor: `#${hex}` }}
      onClick={handleCopyColor}
    >
      <p className='percent-value'>{weight}%</p>
      <p className='color-value'>#{hex}</p>
    </article>
  );
};

export default SingleColor;
