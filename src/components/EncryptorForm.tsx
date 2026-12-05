import type { KeyboardEvent, RefObject } from 'react';
import type { CipherDefinition, CipherId } from '../lib/ciphers';
import { ActionButton } from './ActionButton';
import { CipherPicker } from './CipherPicker';
import {
  AlertIcon,
  KeyIcon,
  LockIcon,
  TrashIcon,
  UnlockIcon,
} from './icons';

interface EncryptorFormProps {
  cipher: CipherDefinition;
  cipherId: CipherId;
  onCipherChange: (id: CipherId) => void;
  input: string;
  onInputChange: (value: string) => void;
  onEncrypt: () => void;
  onDecrypt: () => void;
  onClear: () => void;
  shift: number;
  onShiftChange: (value: number) => void;
  keyValue: string;
  onKeyChange: (value: string) => void;
  error: string | null;
  maxChars: number;
  inputRef: RefObject<HTMLTextAreaElement | null>;
  keyRef: RefObject<HTMLInputElement | null>;
}

export function EncryptorForm({
  cipher,
  cipherId,
  onCipherChange,
  input,
  onInputChange,
  onEncrypt,
  onDecrypt,
  onClear,
  shift,
  onShiftChange,
  keyValue,
  onKeyChange,
  error,
  maxChars,
  inputRef,
  keyRef,
}: EncryptorFormProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      if (event.shiftKey && !cipher.selfInverse) {
        onDecrypt();
      } else {
        onEncrypt();
      }
    }
  };

  return (
    <section className="panel relative p-5 sm:p-6" aria-labelledby="entrada-title">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="eyebrow">01 · Entrada</p>
          <h2
            id="entrada-title"
            className="mt-1 font-display text-2xl font-semibold tracking-tight text-ink sm:text-[1.7rem]"
          >
            Tu mensaje
          </h2>
        </div>

        <button
          type="button"
          onClick={onClear}
          disabled={!input}
          aria-label="Limpiar el texto de entrada"
          className="inline-flex min-h-9 items-center gap-2 rounded-lg px-2.5 text-xs font-semibold text-muted transition-colors duration-150 hover:bg-surface-2 hover:text-danger disabled:cursor-not-allowed disabled:opacity-40"
        >
          <TrashIcon className="h-4 w-4" />
          <span className="hidden sm:inline">Limpiar</span>
        </button>
      </div>

      <div className="mt-4 rounded-xl border border-border bg-surface-2/60 p-3.5">
        <CipherPicker value={cipherId} onChange={onCipherChange} />
        <p id="cipher-description" className="mt-2 text-xs leading-relaxed text-muted">
          {cipher.description}
        </p>

        {cipher.keyKind === 'shift' && (
          <div className="mt-4">
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="caesar-shift"
                className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted"
              >
                Desplazamiento
              </label>
              <span className="font-mono text-sm font-semibold text-primary">{shift}</span>
            </div>
            <input
              id="caesar-shift"
              type="range"
              min={1}
              max={25}
              value={shift}
              onChange={(event) => onShiftChange(Number(event.target.value))}
              className="mt-2 w-full cursor-pointer"
              style={{ accentColor: 'var(--primary)' }}
              aria-describedby="shift-help"
            />
            <p id="shift-help" className="mt-1 text-xs text-muted">
              Cada letra avanza {shift} {shift === 1 ? 'posición' : 'posiciones'} en el alfabeto.
            </p>
          </div>
        )}

        {cipher.keyKind === 'text' && (
          <div className="mt-4">
            <label
              htmlFor="vigenere-key"
              className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted"
            >
              Clave
            </label>
            <input
              id="vigenere-key"
              ref={keyRef}
              type="text"
              value={keyValue}
              onChange={(event) => onKeyChange(event.target.value)}
              className="field mt-2 font-mono"
              placeholder="p. ej. cifra"
              maxLength={32}
              autoComplete="off"
              spellCheck={false}
              aria-describedby="key-help"
            />
            <p id="key-help" className="mt-1 text-xs text-muted">
              Solo letras. La clave se repite para cubrir todo el mensaje.
            </p>
          </div>
        )}
      </div>

      <div className="mt-4">
        <label htmlFor="input-text" className="sr-only">
          Texto a encriptar o desencriptar
        </label>
        <textarea
          id="input-text"
          ref={inputRef}
          value={input}
          onChange={(event) => onInputChange(event.target.value)}
          onKeyDown={handleKeyDown}
          maxLength={maxChars}
          rows={7}
          placeholder="Escribe aquí tu mensaje..."
          className="notebook"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'input-help input-error' : 'input-help'}
          spellCheck={false}
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
        />
      </div>

      <div className="mt-2 flex items-start justify-between gap-4">
        <p id="input-help" className="text-xs leading-relaxed text-muted">
          {cipher.normalize === 'text'
            ? 'Se ajusta a minúsculas, sin acentos ni símbolos no admitidos.'
            : 'Se procesa en tu navegador. Nada se envía a un servidor.'}
        </p>
        <span
          className={`shrink-0 font-mono text-xs ${
            input.length >= maxChars * 0.9 ? 'text-danger' : 'text-muted'
          }`}
        >
          {input.length.toLocaleString('es')}/{maxChars.toLocaleString('es')}
        </span>
      </div>

      {error && (
        <p
          id="input-error"
          role="alert"
          className="mt-3 flex items-start gap-2 text-sm font-medium text-danger"
        >
          <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </p>
      )}

      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        {cipher.selfInverse ? (
          <ActionButton
            onClick={onEncrypt}
            className="flex-1"
            icon={<KeyIcon className="h-4.5 w-4.5" />}
          >
            {cipher.encodeLabel}
          </ActionButton>
        ) : (
          <>
            <ActionButton
              onClick={onEncrypt}
              className="flex-1"
              icon={<LockIcon className="h-4.5 w-4.5" />}
            >
              {cipher.encodeLabel}
            </ActionButton>
            <ActionButton
              onClick={onDecrypt}
              variant="secondary"
              className="flex-1"
              icon={<UnlockIcon className="h-4.5 w-4.5" />}
            >
              {cipher.decodeLabel}
            </ActionButton>
          </>
        )}
      </div>

      <p className="mt-3 hidden items-center gap-1.5 text-[0.7rem] text-muted sm:flex">
        <kbd className="rounded border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-[0.65rem]">
          Ctrl
        </kbd>
        <span>+</span>
        <kbd className="rounded border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-[0.65rem]">
          Enter
        </kbd>
        <span>para transformar</span>
      </p>
    </section>
  );
}
