import { describe, expect, it } from 'vitest';
import { normalizeText } from './normalize';

describe('normalizeText', () => {
  it('pasa a minúsculas y conserva la puntuación permitida', () => {
    const result = normalizeText('Hola, Mundo!');
    expect(result.text).toBe('hola, mundo!');
    expect(result.changed).toBe(true);
  });

  it('quita acentos', () => {
    expect(normalizeText('ÁRBOL').text).toBe('arbol');
    expect(normalizeText('café').text).toBe('cafe');
  });

  it('conserva los signos de apertura del español', () => {
    expect(normalizeText('¿Qué tal?').text).toBe('¿que tal?');
  });

  it('elimina emojis y símbolos no admitidos', () => {
    const result = normalizeText('hola 😀');
    expect(result.text).toBe('hola ');
    expect(result.removed).toContain('😀');
  });

  it('no marca cambios cuando el texto ya es válido', () => {
    const result = normalizeText('hola mundo');
    expect(result.text).toBe('hola mundo');
    expect(result.changed).toBe(false);
  });
});
