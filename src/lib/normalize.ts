export interface NormalizeResult {
  text: string;
  changed: boolean;
  removed: string[];
}

const DISALLOWED_CHAR = /[^a-z0-9\s.,;:!?¿¡'"()\-]/u;

/**
 * Normaliza el texto para los cifrados que trabajan solo con letras minúsculas.
 * Quita acentos, pasa a minúsculas y elimina símbolos que no aportan al cifrado.
 * Trabaja por code points para no partir emojis ni caracteres compuestos.
 */
export function normalizeText(input: string): NormalizeResult {
  const lowered = input.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const characters = Array.from(lowered);
  const removed = Array.from(
    new Set(characters.filter((char) => DISALLOWED_CHAR.test(char))),
  );
  const text = characters.filter((char) => !DISALLOWED_CHAR.test(char)).join('');

  return {
    text,
    changed: text !== input,
    removed,
  };
}
