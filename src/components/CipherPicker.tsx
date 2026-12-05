import { CIPHER_GROUPS, CIPHERS, type CipherId } from '../lib/ciphers';
import { ChevronDownIcon } from './icons';

export function CipherPicker({
  value,
  onChange,
}: {
  value: CipherId;
  onChange: (id: CipherId) => void;
}) {
  return (
    <div>
      <label
        htmlFor="cipher"
        className="mb-2 block font-mono text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted"
      >
        Tipo de cifrado
      </label>
      <div className="relative">
        <select
          id="cipher"
          className="field"
          value={value}
          onChange={(event) => onChange(event.target.value as CipherId)}
          aria-describedby="cipher-description"
        >
          {CIPHER_GROUPS.map((group) => (
            <optgroup key={group} label={group}>
              {CIPHERS.filter((cipher) => cipher.group === group).map((cipher) => (
                <option key={cipher.id} value={cipher.id}>
                  {cipher.name} — {cipher.tagline}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
      </div>
    </div>
  );
}
