import { useState, useEffect } from "react";

// Custom hook: waits until the user stops typing for "delay" ms (500ms)
// before updating the returned value. This avoids filtering on every keystroke.
function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Start a timer to update the value after delay milliseconds
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup: if the user types again before 500ms, cancel the old timer
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;