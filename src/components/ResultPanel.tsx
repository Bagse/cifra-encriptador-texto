import type { CipherDefinition } from '../lib/ciphers';
import type { Mode } from '../hooks/useEncryptor';
import { ActionButton } from './ActionButton';
import { Mascot } from '../components/Mascot';
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  LockIcon,
  TrashIcon,
} from './icons';

interface ResultPanelProps {
  cipher: CipherDefinition;
  result: string;
  mode: Mode | null;
  error: string | null;
  copied: boolean;
  onCopy: () => void;
  onUseAsInput: () => void;
  onClearResult: () => void;
}

function getStampLabel(cipher: CipherDefinition, mode: Mode | null): string {
  if (!mode) return '';
  if (cipher.selfInverse) return 'Transformado';
  if (cipher.group === 'Codificación') {
    return mode === 'encode' ? 'Codificado' : 'Decodificado';
  }
  return mode === 'encode' ? 'Cifrado' : 'Descifrado';
}

export function ResultPanel({
  cipher,
  result,
  mode,
  error,
  copied,
  onCopy,
  onUseAsInput,
  onClearResult,
}: ResultPanelProps) {
  const hasResult = result.length > 0;
  const stamp = getStampLabel(cipher, mode);

  return (
    <section
      className="panel relative flex flex-col p-5 sm:p-6"
      aria-labelledby="resultado-title"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="eyebrow">02 · Resultado</p>
          <h2
            id="resultado-title"
            className="mt-1 font-display text-2xl font-semibold tracking-tight text-ink sm:text-[1.7rem]"
          >
            Salida
          </h2>
        </div>
        {hasResult && stamp && <span className="stamp">{stamp}</span>}
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        {hasResult ? (
          <>
            <label htmlFor="result-text" className="sr-only">
              Texto resultante
            </label>
            <textarea
              id="result-text"
              value={result}
              readOnly
              rows={7}
              className="result-box"
              aria-describedby="result-help"
              spellCheck={false}
            />
            <p id="result-help" className="mt-2 text-xs leading-relaxed text-muted">
              Puedes copiarlo o usarlo como entrada para encadenar otra transformación.
            </p>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <ActionButton
                onClick={onCopy}
                icon={
                  copied ? (
                    <CheckIcon className="h-4.5 w-4.5" />
                  ) : (
                    <CopyIcon className="h-4.5 w-4.5" />
                  )
                }
              >
                {copied ? 'Copiado' : 'Copiar'}
              </ActionButton>
              <ActionButton
                onClick={onUseAsInput}
                variant="secondary"
                icon={<ArrowRightIcon className="h-4.5 w-4.5" />}
              >
                Usar como entrada
              </ActionButton>
            </div>

            <ActionButton
              onClick={onClearResult}
              variant="ghost"
              className="mt-2 w-full text-danger hover:bg-danger/10 hover:text-danger"
              icon={<TrashIcon className="h-4 w-4" />}
            >
              Limpiar resultado
            </ActionButton>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center px-2 py-8 text-center">
            <Mascot
              variant={error ? 'error' : 'empty'}
              className="w-full max-w-[18rem] animate-float-soft sm:max-w-[20rem]"
            />
            <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-ink">
              {error ? 'Algo no cuadra' : 'Ningún mensaje todavía'}
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
              {error
                ? 'Revisa el mensaje de la izquierda y vuelve a intentarlo.'
                : 'Escribe algo a la izquierda y pulsa el botón principal. El resultado aparecerá aquí.'}
            </p>
          </div>
        )}
      </div>

      <p className="mt-5 flex items-center gap-2 border-t border-border pt-3 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">
        <LockIcon className="h-3.5 w-3.5" />
        Todo ocurre en tu navegador
      </p>

      <div className="sr-only" role="status" aria-live="polite">
        {hasResult
          ? `${stamp}. Resultado de ${result.length} caracteres listo.`
          : ''}
      </div>
    </section>
  );
}
