import { useEffect, useState } from 'react';
import Button from './Button';

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <Button
      aria-label="Return to top"
      title="Return to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="btn btn-warning rounded-circle shadow position-fixed bottom-0 end-0 m-4 z-3 p-0"
      style={{ width: '46px', height: '46px' }}
    >
      <i className="bi bi-arrow-up fs-5"></i>
    </Button>
  );
}

export default BackToTop;
