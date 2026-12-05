import { describe, expect, it } from 'vitest';
import { CIPHER_MAP, CipherError, type CipherOptions } from './ciphers';

const options: CipherOptions = { shift: 3, key: '' };

describe('cifrado Alura', () => {
  const cipher = CIPHER_MAP.alura;

  it('encripta y desencripta el ejemplo del challenge', () => {
    expect(cipher.encode('gato', options)).toBe('gaitober');
    expect(cipher.decode('gaitober', options)).toBe('gato');
  });

  it('hace round-trip con una frase completa', () => {
    const text = 'el veloz murcielago hindu comia feliz cardillo y kiwi';
    expect(cipher.decode(cipher.encode(text, options), options)).toBe(text);
  });

  it('mantiene espacios y signos', () => {
    expect(cipher.encode('hola, mundo!', options)).toBe('hoberlai, mufatndober!');
  });
});

describe('cifrado César', () => {
  const cipher = CIPHER_MAP.caesar;

  it('desplaza y recupera', () => {
    expect(cipher.encode('hola', options)).toBe('krod');
    expect(cipher.decode('krod', options)).toBe('hola');
  });

  it('usa el desplazamiento indicado', () => {
    expect(cipher.encode('abc', { shift: 1, key: '' })).toBe('bcd');
    expect(cipher.decode('bcd', { shift: 1, key: '' })).toBe('abc');
  });
});

describe('cifrado Atbash', () => {
  const cipher = CIPHER_MAP.atbash;

  it('espeja el alfabeto y es su propio inverso', () => {
    expect(cipher.encode('hola', options)).toBe('sloz');
    expect(cipher.decode('sloz', options)).toBe('hola');
  });
});

describe('cifrado Vigenère', () => {
  const cipher = CIPHER_MAP.vigenere;

  it('encripta y desencripta con clave', () => {
    const vigenereOptions: CipherOptions = { shift: 3, key: 'cifra' };
    expect(cipher.encode('hola', vigenereOptions)).toBe('jwqr');
    expect(cipher.decode('jwqr', vigenereOptions)).toBe('hola');
  });

  it('exige una clave', () => {
    expect(() => cipher.encode('hola', { shift: 3, key: '' })).toThrow(CipherError);
  });
});

describe('inversión de texto', () => {
  const cipher = CIPHER_MAP.reverse;

  it('invierte y vuelve a invertir', () => {
    expect(cipher.encode('cifra', options)).toBe('arfic');
    expect(cipher.decode('arfic', options)).toBe('cifra');
  });
});

describe('binario', () => {
  const cipher = CIPHER_MAP.binary;

  it('codifica y decodifica UTF-8', () => {
    expect(cipher.encode('hi', options)).toBe('01101000 01101001');
    expect(cipher.decode('01101000 01101001', options)).toBe('hi');
  });

  it('rechaza longitudes que no son múltiplos de 8', () => {
    expect(() => cipher.decode('0101', options)).toThrow(CipherError);
  });
});

describe('Base64', () => {
  const cipher = CIPHER_MAP.base64;

  it('codifica y decodifica', () => {
    expect(cipher.encode('cifra', options)).toBe('Y2lmcmE=');
    expect(cipher.decode('Y2lmcmE=', options)).toBe('cifra');
  });

  it('rechaza Base64 inválido', () => {
    expect(() => cipher.decode('@@@', options)).toThrow(CipherError);
  });
});

describe('Morse', () => {
  const cipher = CIPHER_MAP.morse;

  it('codifica y decodifica', () => {
    expect(cipher.encode('sos', options)).toBe('... --- ...');
    expect(cipher.decode('... --- ...', options)).toBe('sos');
  });

  it('separa palabras con barra', () => {
    expect(cipher.encode('hola mundo', options)).toBe('.... --- .-.. .- / -- ..- -. -.. ---');
    expect(cipher.decode('.... --- .-.. .- / -- ..- -. -.. ---', options)).toBe('hola mundo');
  });

  it('rechaza códigos desconocidos', () => {
    expect(() => cipher.decode('... --- .......', options)).toThrow(CipherError);
  });

  it('rechaza caracteres sin equivalente', () => {
    expect(() => cipher.encode('ñ', options)).toThrow(CipherError);
  });
});
