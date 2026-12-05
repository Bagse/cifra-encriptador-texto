export type CipherId =
  | 'alura'
  | 'caesar'
  | 'atbash'
  | 'vigenere'
  | 'reverse'
  | 'binary'
  | 'morse'
  | 'base64';

export type CipherGroup = 'Sustitución' | 'Transformación' | 'Codificación';
export type CipherKeyKind = 'shift' | 'text' | null;
export type CipherNormalization = 'text' | 'none';

export interface CipherOptions {
  shift: number;
  key: string;
}

export interface CipherDefinition {
  id: CipherId;
  name: string;
  group: CipherGroup;
  tagline: string;
  description: string;
  keyKind: CipherKeyKind;
  selfInverse?: boolean;
  normalize: CipherNormalization;
  encodeLabel: string;
  decodeLabel: string;
  encode: (text: string, options: CipherOptions) => string;
  decode: (text: string, options: CipherOptions) => string;
}

export class CipherError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CipherError';
  }
}

export const CIPHER_GROUPS: CipherGroup[] = ['Sustitución', 'Transformación', 'Codificación'];

export const ALURA_MAP = [
  ['a', 'ai'],
  ['e', 'enter'],
  ['i', 'imes'],
  ['o', 'ober'],
  ['u', 'ufat'],
] as const;

const ALURA_ENCODE: Record<string, string> = Object.fromEntries(ALURA_MAP);
const ALURA_DECODE: Record<string, string> = Object.fromEntries(
  ALURA_MAP.map(([vowel, token]) => [token, vowel]),
);

function encodeAlura(text: string): string {
  return text.replace(/[aeiou]/g, (char) => ALURA_ENCODE[char] ?? char);
}

function decodeAlura(text: string): string {
  return text.replace(/enter|imes|ai|ober|ufat/g, (token) => ALURA_DECODE[token] ?? token);
}

function shiftLetter(char: string, shift: number): string {
  const code = char.charCodeAt(0);
  if (code < 97 || code > 122) return char;
  return String.fromCharCode(((code - 97 + shift + 26) % 26) + 97);
}

function caesar(text: string, options: CipherOptions, direction: 1 | -1): string {
  const shift = ((Math.round(options.shift) % 26) + 26) % 26;
  return text.replace(/[a-z]/g, (char) => shiftLetter(char, direction * shift));
}

function atbash(text: string): string {
  return text.replace(/[a-z]/g, (char) => String.fromCharCode(219 - char.charCodeAt(0)));
}

function vigenere(text: string, key: string, direction: 1 | -1): string {
  const cleanKey = key
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z]/g, '');

  if (!cleanKey) {
    throw new CipherError('La clave de Vigenère necesita al menos una letra de la A a la Z.');
  }

  let keyIndex = 0;

  return Array.from(text)
    .map((char) => {
      const code = char.charCodeAt(0);
      if (code < 97 || code > 122) return char;

      const shift = cleanKey.charCodeAt(keyIndex % cleanKey.length) - 97;
      keyIndex += 1;
      return String.fromCharCode(((code - 97 + direction * shift + 26) % 26) + 97);
    })
    .join('');
}

const MORSE: Record<string, string> = {
  a: '.-',
  b: '-...',
  c: '-.-.',
  d: '-..',
  e: '.',
  f: '..-.',
  g: '--.',
  h: '....',
  i: '..',
  j: '.---',
  k: '-.-',
  l: '.-..',
  m: '--',
  n: '-.',
  o: '---',
  p: '.--.',
  q: '--.-',
  r: '.-.',
  s: '...',
  t: '-',
  u: '..-',
  v: '...-',
  w: '.--',
  x: '-..-',
  y: '-.--',
  z: '--..',
  '0': '-----',
  '1': '.----',
  '2': '..---',
  '3': '...--',
  '4': '....-',
  '5': '.....',
  '6': '-....',
  '7': '--...',
  '8': '---..',
  '9': '----.',
  '.': '.-.-.-',
  ',': '--..--',
  '?': '..--..',
  "'": '.----.',
  '!': '-.-.--',
  '/': '-..-.',
  '(': '-.--.',
  ')': '-.--.-',
  '&': '.-...',
  ':': '---...',
  ';': '-.-.-.',
  '=': '-...-',
  '+': '.-.-.',
  '-': '-....-',
  _: '..--.-',
  '"': '.-..-.',
  $: '...-..-',
  '@': '.--.-.',
};

const MORSE_REVERSE: Record<string, string> = Object.fromEntries(
  Object.entries(MORSE).map(([char, code]) => [code, char]),
);

function encodeMorse(text: string): string {
  return text
    .trim()
    .split(/\s+/)
    .map((word) =>
      Array.from(word.toLowerCase())
        .map((char) => {
          const code = MORSE[char];
          if (!code) {
            throw new CipherError(`El código Morse no admite el carácter "${char}".`);
          }
          return code;
        })
        .join(' '),
    )
    .join(' / ');
}

function decodeMorse(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) {
    throw new CipherError('Escribe código Morse para decodificar.');
  }

  return trimmed
    .split(/\s*\/\s*/)
    .map((word) =>
      word
        .trim()
        .split(/\s+/)
        .map((token) => {
          if (!token) return '';
          const char = MORSE_REVERSE[token];
          if (char === undefined) {
            throw new CipherError(`No reconozco el código Morse "${token}".`);
          }
          return char;
        })
        .join(''),
    )
    .join(' ');
}

function encodeBinary(text: string): string {
  const bytes = new TextEncoder().encode(text);
  return Array.from(bytes, (byte) => byte.toString(2).padStart(8, '0')).join(' ');
}

function decodeBinary(text: string): string {
  const clean = text.replace(/\s+/g, '');
  if (!clean) {
    throw new CipherError('Escribe grupos de 0 y 1 para decodificar.');
  }
  if (!/^[01]+$/.test(clean)) {
    throw new CipherError('El binario solo puede contener 0 y 1.');
  }
  if (clean.length % 8 !== 0) {
    throw new CipherError('Cada carácter necesita 8 bits. Revisa la longitud del binario.');
  }

  const bytes = new Uint8Array(
    clean.match(/.{8}/g)!.map((group) => Number.parseInt(group, 2)),
  );

  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    throw new CipherError('El binario no corresponde a texto UTF-8 válido.');
  }
}

function encodeBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function decodeBase64(text: string): string {
  const clean = text.replace(/\s+/g, '');
  if (!clean) {
    throw new CipherError('Escribe Base64 para decodificar.');
  }

  try {
    const binary = atob(clean);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    throw new CipherError('El texto no es Base64 válido.');
  }
}

function reverseText(text: string): string {
  return Array.from(text).reverse().join('');
}

export const CIPHERS: CipherDefinition[] = [
  {
    id: 'alura',
    name: 'Alura',
    group: 'Sustitución',
    tagline: 'vocales por sílabas',
    description:
      'La clave del challenge: cada vocal se convierte en una sílaba. Solo trabaja con minúsculas y sin acentos.',
    keyKind: null,
    normalize: 'text',
    encodeLabel: 'Encriptar',
    decodeLabel: 'Desencriptar',
    encode: (text) => encodeAlura(text),
    decode: (text) => decodeAlura(text),
  },
  {
    id: 'caesar',
    name: 'César',
    group: 'Sustitución',
    tagline: 'desplazamiento del alfabeto',
    description:
      'Cada letra avanza un número fijo de posiciones. Para descifrar, se retrocede la misma cantidad.',
    keyKind: 'shift',
    normalize: 'text',
    encodeLabel: 'Encriptar',
    decodeLabel: 'Desencriptar',
    encode: (text, options) => caesar(text, options, 1),
    decode: (text, options) => caesar(text, options, -1),
  },
  {
    id: 'atbash',
    name: 'Atbash',
    group: 'Sustitución',
    tagline: 'alfabeto espejado',
    description:
      'La A se convierte en Z, la B en Y, y así hasta el final. Es su propio inverso: aplicarlo dos veces devuelve el original.',
    keyKind: null,
    selfInverse: true,
    normalize: 'text',
    encodeLabel: 'Aplicar Atbash',
    decodeLabel: 'Aplicar Atbash',
    encode: (text) => atbash(text),
    decode: (text) => atbash(text),
  },
  {
    id: 'vigenere',
    name: 'Vigenère',
    group: 'Sustitución',
    tagline: 'clave por letra',
    description:
      'Usa una palabra clave para mover cada letra una cantidad distinta. La misma clave permite recuperar el mensaje.',
    keyKind: 'text',
    normalize: 'text',
    encodeLabel: 'Encriptar',
    decodeLabel: 'Desencriptar',
    encode: (text, options) => vigenere(text, options.key, 1),
    decode: (text, options) => vigenere(text, options.key, -1),
  },
  {
    id: 'reverse',
    name: 'Invertir',
    group: 'Transformación',
    tagline: 'de atrás hacia adelante',
    description:
      'Da vuelta el texto completo, carácter por carácter. No cambia letras: solo el orden.',
    keyKind: null,
    selfInverse: true,
    normalize: 'none',
    encodeLabel: 'Invertir texto',
    decodeLabel: 'Invertir texto',
    encode: (text) => reverseText(text),
    decode: (text) => reverseText(text),
  },
  {
    id: 'binary',
    name: 'Binario',
    group: 'Codificación',
    tagline: 'texto a bytes UTF-8',
    description:
      'Convierte cada carácter en su byte UTF-8 y lo muestra como grupos de 8 bits. También puede volver al texto original.',
    keyKind: null,
    normalize: 'none',
    encodeLabel: 'Codificar',
    decodeLabel: 'Decodificar',
    encode: (text) => encodeBinary(text),
    decode: (text) => decodeBinary(text),
  },
  {
    id: 'morse',
    name: 'Morse',
    group: 'Codificación',
    tagline: 'puntos y rayas',
    description:
      'Traduce letras, números y signos a código Morse. Las palabras se separan con una barra.',
    keyKind: null,
    normalize: 'none',
    encodeLabel: 'Codificar',
    decodeLabel: 'Decodificar',
    encode: (text) => encodeMorse(text),
    decode: (text) => decodeMorse(text),
  },
  {
    id: 'base64',
    name: 'Base64',
    group: 'Codificación',
    tagline: 'texto a Base64',
    description:
      'Codifica el texto en Base64 respetando UTF-8. Útil para transportar datos, no para guardar secretos.',
    keyKind: null,
    normalize: 'none',
    encodeLabel: 'Codificar',
    decodeLabel: 'Decodificar',
    encode: (text) => encodeBase64(text),
    decode: (text) => decodeBase64(text),
  },
];

export const CIPHER_MAP = Object.fromEntries(
  CIPHERS.map((cipher) => [cipher.id, cipher]),
) as Record<CipherId, CipherDefinition>;

export const DEFAULT_CIPHER: CipherId = 'alura';
export const DEFAULT_SHIFT = 3;
