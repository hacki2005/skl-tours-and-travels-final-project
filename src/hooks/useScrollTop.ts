import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function useScrollTop() {
  const { pathname } = useLocation();
  // Braces matter: an effect must not return what scrollTo returns (a Promise in newer Chrome).
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
}
