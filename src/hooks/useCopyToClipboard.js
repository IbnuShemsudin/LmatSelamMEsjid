import { useCallback, useRef, useState } from 'react';

export function useCopyToClipboard(resetDelay = 2200) {
  const [status, setStatus] = useState('idle'); // 'idle' | 'copied' | 'error'
  const timerRef = useRef(null);

  const copy = useCallback(
    async (text) => {
      if (!text) return false;
      if (timerRef.current) clearTimeout(timerRef.current);

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(String(text));
        } else {
          const textarea = document.createElement('textarea');
          textarea.value = String(text);
          textarea.setAttribute('readonly', '');
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
        }
        setStatus('copied');
      } catch {
        setStatus('error');
      }

      timerRef.current = setTimeout(() => setStatus('idle'), resetDelay);
      return true;
    },
    [resetDelay]
  );

  return { status, copy };
}
