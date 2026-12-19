import { useCallback, useEffect, useRef, useState, type ChangeEvent, type RefObject } from "react";

/**
 * The portrait must always be Haresh's real photograph — never a stand-in.
 *
 * Priority:
 *   1. A photo the owner has placed at /images/haresh-katodiya.(jpg|jpeg|png)
 *   2. A locally chosen copy of that same photo (kept in localStorage as a preview,
 *      so the real image can be dropped in without a rebuild).
 * If neither exists we show a designed monogram card rather than an invented face.
 */
const CANDIDATES = [
  "/images/haresh-katodiya.jpg",
  "/images/haresh-katodiya.jpeg",
  "/images/haresh-katodiya.png",
];

const STORAGE_KEY = "hk-portrait-v1";
const MAX_BYTES = 4 * 1024 * 1024;

type PortraitState = {
  src: string | null;
  failed: boolean;
  notice: string;
  choosePhoto: () => void;
  onFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
  inputRef: RefObject<HTMLInputElement | null>;
  handleImageError: () => void;
  clearCustom: () => void;
};

export function usePortraitSource(): PortraitState {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState(false);
  const [custom, setCustom] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && saved.startsWith("data:image/")) setCustom(saved);
    } catch {
      /* storage can be unavailable — the bundled file is the primary source */
    }
  }, []);

  const choosePhoto = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const onFileChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setNotice("That file isn't an image.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setNotice("Please use an image under 4 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result ?? "");
      if (!result.startsWith("data:image/")) {
        setNotice("That image couldn't be read.");
        return;
      }
      setCustom(result);
      setFailed(false);
      setNotice("");
      try {
        window.localStorage.setItem(STORAGE_KEY, result);
      } catch {
        setNotice("Loaded for this visit — the image is too large to remember.");
      }
    };
    reader.onerror = () => setNotice("That image couldn't be read.");
    reader.readAsDataURL(file);
  }, []);

  const clearCustom = useCallback(() => {
    setCustom(null);
    setFailed(false);
    setIndex(0);
    setNotice("");
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* noop */
    }
  }, []);

  const handleImageError = useCallback(() => {
    if (custom) {
      // The locally stored copy is unreadable — fall back to the bundled file.
      setCustom(null);
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        /* noop */
      }
      return;
    }
    if (index < CANDIDATES.length - 1) {
      setIndex((current) => current + 1);
      return;
    }
    setFailed(true);
  }, [custom, index]);

  return {
    src: failed ? null : (custom ?? CANDIDATES[index]),
    failed,
    notice,
    choosePhoto,
    onFileChange,
    inputRef,
    handleImageError,
    clearCustom,
  };
}
