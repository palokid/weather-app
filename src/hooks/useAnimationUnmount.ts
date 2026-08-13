import { useState } from "react";

export default function useAnimationUnmount(callback: () => void) {
  const [isClosing, setIsClosing] = useState(false);

  const onClosing = () => setIsClosing(true);

  function handleAnimationEnd() {
    if (isClosing) callback();
  }

  return {
    isClosing,
    onClosing,
    handleAnimationEnd,
  };
}
