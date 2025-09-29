import type { RefObject } from "react";
import { useEffect } from "react";

/* eslint-disable-next-line  @typescript-eslint/no-explicit-any */
export const useClickOutside = (ref: RefObject<any>, onClick: () => void) => {
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target)) {
        onClick();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [ref, onClick]);
};
