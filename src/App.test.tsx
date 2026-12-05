import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('encripta con Alura por defecto', async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByLabelText('Texto a encriptar o desencriptar');
    await user.type(input, 'hola');
    await user.click(screen.getByRole('button', { name: 'Encriptar' }));

    expect(screen.getByLabelText('Texto resultante')).toHaveValue('hoberlai');
  });

  it('limpia la entrada y el resultado', async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByLabelText('Texto a encriptar o desencriptar');
    await user.type(input, 'hola');
    await user.click(screen.getByRole('button', { name: 'Encriptar' }));

    await user.click(screen.getByRole('button', { name: 'Limpiar el texto de entrada' }));

    expect(input).toHaveValue('');
    expect(screen.queryByLabelText('Texto resultante')).not.toBeInTheDocument();
  });

  it('permite cambiar a César y encriptar', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.selectOptions(screen.getByLabelText('Tipo de cifrado'), 'caesar');
    const input = screen.getByLabelText('Texto a encriptar o desencriptar');
    await user.type(input, 'hola');
    await user.click(screen.getByRole('button', { name: 'Encriptar' }));

    expect(screen.getByLabelText('Texto resultante')).toHaveValue('krod');
  });

  it('muestra un error si se intenta encriptar vacío', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Encriptar' }));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Escribe un mensaje antes de continuar.',
    );
  });
});
