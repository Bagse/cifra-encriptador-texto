import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { GitHubIcon } from './icons';

export function Header() {
  return (
    <header id="inicio" className="border-b border-border">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <a
          href="#inicio"
          className="group flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          aria-label="Cifra, inicio"
        >
          <Logo className="h-10 w-10 text-primary transition-transform duration-200 group-hover:-rotate-3 sm:h-11 sm:w-11" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.65rem] font-semibold tracking-[-0.03em] text-ink">
              Cifra
            </span>
            <span className="mt-1 hidden font-mono text-[0.58rem] uppercase tracking-[0.24em] text-muted sm:block">
              encriptador de texto
            </span>
          </span>
        </a>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="https://github.com/Bagse/cifra-encriptador-texto"
            target="_blank"
            rel="noreferrer"
            aria-label="Ver el repositorio en GitHub"
            title="Repositorio en GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors duration-150 hover:border-primary/40 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <GitHubIcon className="h-4.5 w-4.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
