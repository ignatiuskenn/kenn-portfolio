// Shared accessibility hook for modals and drawers: locks body scroll, closes on Escape, restores focus
import { useEffect } from 'react';

export function useModalA11y({ isOpen, onClose, initialFocusRef, returnFocusRef }) {
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    const returnTarget = returnFocusRef?.current;
    document.body.style.overflow = 'hidden';
    initialFocusRef?.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      returnTarget?.focus?.();
    };
  }, [isOpen, onClose, initialFocusRef, returnFocusRef]);
}
