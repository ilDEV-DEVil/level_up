import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Client-side route changes (via <Link>) non attivano lo scroll nativo del
// browser: va gestito manualmente, sia verso un hash dell'URL che, in sua
// assenza, riportando la pagina in cima.
export function useScrollOnNavigate() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash, pathname]);
}
