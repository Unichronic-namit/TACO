import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const S2DFMEA = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to the DFMEA List page
    navigate('/section2/dfmea', { replace: true });
  }, [navigate]);

  return null;
};

export default S2DFMEA;
