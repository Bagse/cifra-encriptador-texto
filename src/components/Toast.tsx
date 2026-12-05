import type { ToastState } from '../hooks/useToast';
import { AlertIcon, CheckIcon, CloseIcon, InfoIcon } from './icons';

export function Toast({
  toast,
  onDismiss,
}: {
  toast: ToastState | null;
  onDismiss: () => void;
}) {
  if (!toast) return null;

  const isError = toast.tone === 'error';
  const Icon = isError ? AlertIcon : toast.tone === 'success' ? CheckIcon : InfoIcon;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 pb-[env(safe-area-inset-bottom)] sm:inset-x-auto sm:right-6 sm:justify-end">
      <div
        key={toast.id}
        role={isError ? 'alert' : 'status'}
        aria-live={isError ? 'assertive' : 'polite'}
        className="animate-toast-in pointer-events-auto flex w-full max-w-md items-start gap-3 rounded-xl border border-border bg-surface px-4 py-3 shadow-[0_18px_50px_-24px_rgba(0,0,0,.55)]"
      >
        <span
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
            isError
              ? 'bg-danger/10 text-danger'
              : toast.tone === 'success'
                ? 'bg-success/10 text-success'
                : 'bg-primary/10 text-primary'
          }`}
        >
          <Icon className="h-4 w-4" />
        </span>
        <p className="flex-1 text-sm leading-relaxed text-ink">{toast.message}</p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Cerrar aviso"
          className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-ink"
        >
          <CloseIcon className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
