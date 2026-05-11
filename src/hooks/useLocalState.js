import { useEffect, useState } from "react";
import { readLocalValue, writeLocalValue } from "../utils/storage.js";

export function useLocalState(key, defaultValue) {
  const [storageKey, setStorageKey] = useState(key);
  const [value, setValue] = useState(() => readLocalValue(key, defaultValue));

  useEffect(() => {
    if (storageKey !== key) {
      setStorageKey(key);
      setValue(readLocalValue(key, defaultValue));
    }
  }, [defaultValue, key, storageKey]);

  useEffect(() => {
    writeLocalValue(storageKey, value);
  }, [storageKey, value]);

  return [value, setValue];
}
