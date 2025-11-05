import { useEffect } from "react";

const ScrollToTopAdmin = () => {
  useEffect(() => {
    window.scrollTo({ top: 100, behavior: "smooth" });
  }, []);

  return null;
};

export default ScrollToTopAdmin;