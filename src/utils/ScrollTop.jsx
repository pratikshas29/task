import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      // scroll to specific section
      const element = document.getElementById(location.hash.replace("#", "")) || document.getElementById(location.hash.replace("-mobile", "")); // fallback
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    // fallback: scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);

  return null;
};

export default ScrollToTop;