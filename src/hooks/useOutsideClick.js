import { useEffect, useRef } from "react";

export function useOutsideClick(handler, listenCapture = true) {
  // Refs 🔖
  const windowRef = useRef(null);

  // Effects 🌀
  useEffect(
    function () {
      // Target
      const windowEl = windowRef.current;

      // Handlers 🖱️
      function handleClose(e) {
        if (windowEl && !windowEl.contains(e.target)) {
          handler();
        }
      }

      // Events 🧲
      document.documentElement.addEventListener(
        "click",
        handleClose,
        listenCapture,
      ); // Note: The second argument which is set to `true` by default is the capturing phase!

      // Cleanup 🧹
      return function () {
        document.documentElement.removeEventListener(
          "click",
          handleClose,
          true, // Note:
        );
      };
    },
    [handler],
  );

  return { windowRef };
}
