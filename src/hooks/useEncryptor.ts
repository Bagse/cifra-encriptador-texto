import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CIPHER_MAP,
  CipherError,
  DEFAULT_CIPHER,
  DEFAULT_SHIFT,
  type CipherId,
  type CipherOptions,
} from '../lib/ciphers';
import { copyText } from '../lib/clipboard';
import { normalizeText } from '../lib/normalize';
import type { ToastTone } from './useToast';

export const MAX_CHARS = 5000;

export type Mode = 'encode' | 'decode';

interface UseEncryptorOptions {
  onNotify: (message: string, tone?: ToastTone) => void;
}

export function useEncryptor({ onNotify }: UseEncryptorOptions) {
  const [cipherId, setCipherIdState] = useState<CipherId>(DEFAULT_CIPHER);
  const [input, setInputState] = useState('');
  const [result, setResult] = useState('');
  const [mode, setMode] = useState<Mode | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [shift, setShift] = useState(DEFAULT_SHIFT);
  const [keyValue, setKeyValue] = useState('');

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const keyRef = useRef<HTMLInputElement>(null);
  const copyTimer = useRef<number | null>(null);

  const cipher = CIPHER_MAP[cipherId];

  const setInput = useCallback((value: string) => {
    setInputState(value);
    setResult('');
    setMode(null);
    setError(null);
  }, []);

  const setCipherId = useCallback((next: CipherId) => {
    setCipherIdState(next);
    setResult('');
    setMode(null);
    setError(null);
  }, []);

  const setShiftValue = useCallback((value: number) => {
    setShift(Math.min(25, Math.max(1, value || 1)));
    setResult('');
    setMode(null);
    setError(null);
  }, []);

  const setKeyValueSafe = useCallback((value: string) => {
    setKeyValue(value);
    setResult('');
    setMode(null);
    setError(null);
  }, []);

  const clearInput = useCallback(() => {
    setInputState('');
    setResult('');
    setMode(null);
    setError(null);
    inputRef.current?.focus();
  }, []);

  const clearResult = useCallback(() => {
    setResult('');
    setMode(null);
  }, []);

  const useResultAsInput = useCallback(() => {
    if (!result) return;
    setInputState(result);
    setResult('');
    setMode(null);
    setError(null);
    inputRef.current?.focus();
  }, [result]);

  const run = useCallback(
    (nextMode: Mode) => {
      const raw = input.trim();

      if (!raw) {
        setError('Escribe un mensaje antes de continuar.');
        inputRef.current?.focus();
        return;
      }

      if (input.length > MAX_CHARS) {
        setError(`El mensaje supera el límite de ${MAX_CHARS.toLocaleString('es')} caracteres.`);
        inputRef.current?.focus();
        return;
      }

      if (cipher.keyKind === 'text' && !keyValue.trim()) {
        setError('Escribe una clave para usar este cifrado.');
        keyRef.current?.focus();
        return;
      }

      const options: CipherOptions = { shift, key: keyValue };
      let source = input;
      let normalizedChanged = false;

      if (cipher.normalize === 'text') {
        const normalized = normalizeText(input);
        source = normalized.text;
        normalizedChanged = normalized.changed;

        if (!source.trim()) {
          setError('El mensaje no contiene caracteres válidos para este cifrado.');
          inputRef.current?.focus();
          return;
        }

        if (normalizedChanged) {
          setInputState(source);
        }
      }

      try {
        const output =
          nextMode === 'encode' ? cipher.encode(source, options) : cipher.decode(source, options);

        setResult(output);
        setMode(nextMode);
        setError(null);

        if (normalizedChanged) {
          onNotify('Ajustamos el texto: minúsculas, sin acentos ni símbolos no admitidos.', 'info');
        } else {
          onNotify(
            nextMode === 'encode' ? 'Listo. Texto transformado.' : 'Listo. Texto recuperado.',
            'success',
          );
        }
      } catch (caught) {
        if (caught instanceof CipherError) {
          setError(caught.message);
        } else {
          setError('No pudimos procesar el texto. Revisa la entrada e inténtalo de nuevo.');
        }
        inputRef.current?.focus();
      }
    },
    [cipher, input, keyValue, onNotify, shift],
  );

  const encrypt = useCallback(() => run('encode'), [run]);
  const decrypt = useCallback(() => run('decode'), [run]);

  const copyResult = useCallback(async () => {
    if (!result) return;

    const copiedOk = await copyText(result);

    if (copiedOk) {
      setCopied(true);
      onNotify('Texto copiado al portapapeles.', 'success');
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2200);
    } else {
      onNotify('No se pudo copiar. Selecciona el texto y cópialo manualmente.', 'error');
    }
  }, [onNotify, result]);

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  return {
    cipher,
    cipherId,
    setCipherId,
    input,
    setInput,
    result,
    mode,
    error,
    copied,
    shift,
    setShift: setShiftValue,
    keyValue,
    setKeyValue: setKeyValueSafe,
    inputRef,
    keyRef,
    encrypt,
    decrypt,
    clearInput,
    clearResult,
    useResultAsInput,
    copyResult,
  };
}
