import { ALURA_MAP, type CipherDefinition } from '../lib/ciphers';

function getSample(cipher: CipherDefinition, shift: number, key: string): string {
  const word = cipher.id === 'binary' ? 'hi' : 'cifra';
  try {
    return cipher.encode(word, { shift, key });
  } catch {
    return '—';
  }
}

export function CipherInfo({
  cipher,
  shift,
  keyValue,
}: {
  cipher: CipherDefinition;
  shift: number;
  keyValue: string;
}) {
  const sample = getSample(cipher, shift, keyValue);

  return (
    <section className="panel mt-6 p-5 sm:mt-8 sm:p-6" aria-labelledby="cipher-info-title">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-xl">
          <p className="eyebrow">La clave</p>
          <h2
            id="cipher-info-title"
            className="mt-1 font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl"
          >
            Cómo funciona {cipher.name}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">{cipher.description}</p>

          {cipher.keyKind === 'shift' && (
            <p className="mt-3 font-mono text-xs text-muted">
              desplazamiento actual: <span className="text-primary">{shift}</span>
            </p>
          )}
          {cipher.keyKind === 'text' && (
            <p className="mt-3 font-mono text-xs text-muted">
              clave actual: <span className="text-primary">{keyValue || 'sin definir'}</span>
            </p>
          )}
        </div>

        <div className="w-full shrink-0 rounded-xl border border-border bg-surface-2/60 p-3 sm:w-auto sm:min-w-[14rem]">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">muestra</p>
          <p className="mt-2 break-all font-mono text-xs leading-relaxed text-ink">
            {cipher.id === 'binary' ? 'hi' : 'cifra'} <span className="text-accent">→</span> {sample}
          </p>
        </div>
      </div>

      {cipher.id === 'alura' && (
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Equivalencias del cifrado Alura">
          {ALURA_MAP.map(([vowel, token]) => (
            <li
              key={vowel}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-2/60 px-3 py-1.5 font-mono text-xs text-ink"
            >
              <span className="text-muted">{vowel}</span>
              <span className="text-accent">→</span>
              <span>{token}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
