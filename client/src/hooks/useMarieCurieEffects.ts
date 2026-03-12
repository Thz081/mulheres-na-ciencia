import { useEffect, useState } from 'react';

export const useMarieCurieEffects = () => {
  const [showLaboratoryEffect, setShowLaboratoryEffect] = useState(true);

  useEffect(() => {
    // Show the laboratory effect for 3 seconds on mount
    const timer = setTimeout(() => {
      setShowLaboratoryEffect(false);
    }, 3000);

    // Add custom cursor to document
    document.documentElement.style.cursor = `
      url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="8" fill="none" stroke="%2300BFFF" stroke-width="2"/><circle cx="16" cy="16" r="12" fill="none" stroke="%2300BFFF" stroke-width="1" opacity="0.5"/><circle cx="16" cy="16" r="3" fill="%2300BFFF"/></svg>') 16 16, auto
    `;

    return () => {
      clearTimeout(timer);
      document.documentElement.style.cursor = 'auto';
    };
  }, []);

  return { showLaboratoryEffect };
};
