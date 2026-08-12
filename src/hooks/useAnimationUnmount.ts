import { useState } from "react";

interface useAnimationUnmountProps {
  callback: () => void;
}

interface useAnimationUnmountReturn {
  isClosing: boolean;
  onClosing: () => void;
  handleAnimationEnd: () => void;
}

export default function useAnimationUnmount({
  callback,
}: useAnimationUnmountProps): useAnimationUnmountReturn {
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
