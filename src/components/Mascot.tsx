import mascotImage from '../assets/camaleon.webp';
import { AlertIcon, CheckIcon } from './icons';

export type MascotVariant = 'empty' | 'success' | 'error';

const LABELS: Record<MascotVariant, string> = {
  empty: 'Camaleón detective buscando un mensaje',
  success: 'Camaleón detective con un mensaje listo',
  error: 'Camaleón detective confundido',
};

export function Mascot({
  variant,
  className = '',
}: {
  variant: MascotVariant;
  className?: string;
}) {
  const isError = variant === 'error';
  const isSuccess = variant === 'success';

  return (
    <div className={`mascot ${className}`}>
      <img
        src={mascotImage}
        alt={LABELS[variant]}
        className="mascot__image"
        draggable={false}
      />

      {(isSuccess || isError) && (
        <span
          className={`mascot__badge ${
            isError ? 'mascot__badge--error' : 'mascot__badge--success'
          }`}
          aria-hidden="true"
        >
          {isSuccess ? <CheckIcon className="h-4 w-4" /> : <AlertIcon className="h-4 w-4" />}
        </span>
      )}
    </div>
  );
}
