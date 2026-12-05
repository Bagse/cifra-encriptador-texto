# Cifra — Encriptador de texto
<img width="1796" height="901" alt="image" src="https://github.com/user-attachments/assets/4c9cf162-ea68-408a-ba10-d9afce044aa6" />

Aplicación web para encriptar, codificar y transformar texto con distintos cifrados. Todo se procesa en el navegador, sin servidores.

**Demo:** https://cifra-encriptador-texto.vercel.app/

## Cifrados

- **Alura** — cada vocal se convierte en una sílaba.
- **César** — desplaza el alfabeto un número configurable de posiciones.
- **Atbash** — espeja el alfabeto (`a ↔ z`).
- **Vigenère** — usa una palabra clave para mover cada letra.
- **Invertir** — da vuelta el texto completo.
- **Binario** — convierte texto UTF-8 a grupos de 8 bits.
- **Morse** — traduce letras, números y signos a puntos y rayas.
- **Base64** — codifica y decodifica texto UTF-8.

## Características

- Tema claro, oscuro y automático según el sistema.
- Diseño responsive y accesible con navegación por teclado.
- Validación tolerante: ajusta mayúsculas, acentos y símbolos cuando el cifrado lo requiere.
- Copiar resultado, limpiar entrada y encadenar transformaciones.
- Atajos: `Ctrl/Cmd + Enter` transforma y `Ctrl/Cmd + Shift + Enter` desencripta.

## Stack

Vite + React + TypeScript + Tailwind CSS v4. Tipografías self-hosted con Fontsource. Tests con Vitest y Testing Library.

## Desarrollo

El proyecto usa **pnpm**.

```bash
pnpm install
pnpm dev
pnpm test
pnpm build
```

## Licencia

MIT.
