import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Client-side route changes (via <Link>) non attivano lo scroll nativo
// del browser verso l'hash dell'URL — va gestito manualmente.
export function useScrollToHash() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    document.querySelector(hash)?.scrollIntoView();
  }, [hash]);
}
