import { GitHubIcon, LinkedInIcon } from './icons';

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-display text-lg font-semibold tracking-tight text-ink">Cifra</p>
          <p className="mt-1 text-sm text-muted">
            Un experimento de cifrado por sustitución. Sin servidores, sin tracking.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/Bagse/cifra-encriptador-texto"
            target="_blank"
            rel="noreferrer"
            aria-label="Repositorio de Cifra en GitHub"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-surface px-3.5 text-sm font-medium text-muted transition-colors hover:border-primary/40 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/brian-ar%C3%B3n-g%C3%B3mez-sequeiros/"
            target="_blank"
            rel="noreferrer"
            aria-label="Perfil de LinkedIn de Brian Gómez"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-surface px-3.5 text-sm font-medium text-muted transition-colors hover:border-primary/40 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <LinkedInIcon className="h-4 w-4" />
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
