"use client";
import { useEffect, useState } from "react";

/**
 * Custom hook to listen to media query changes.
 * @param query The media query string to match.
 * @returns A boolean indicating if the query matches.
 */
const useMediaQuery = (query: string): boolean => {
  const [matches, setMatches] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const mediaQueryList = window.matchMedia(query);

    const listener = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    // Initial check
    setMatches(mediaQueryList.matches);

    // Add listener
    mediaQueryList.addEventListener("change", listener);

    // Cleanup
    return () => mediaQueryList.removeEventListener("change", listener);
  }, [query]);

  return matches;
};

export default useMediaQuery;
