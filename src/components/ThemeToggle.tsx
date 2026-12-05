import { useTheme, type ThemePreference } from '../hooks/useTheme';
import { MonitorIcon, MoonIcon, SunIcon } from './icons';

const OPTIONS: Array<{
  value: ThemePreference;
  label: string;
  Icon: typeof SunIcon;
}> = [
  { value: 'system', label: 'Sistema', Icon: MonitorIcon },
  { value: 'light', label: 'Claro', Icon: SunIcon },
  { value: 'dark', label: 'Oscuro', Icon: MoonIcon },
];

export function ThemeToggle() {
  const { preference, setPreference } = useTheme();

  return (
    <div
      role="group"
      aria-label="Tema de la interfaz"
      className="flex items-center gap-1 rounded-full border border-border bg-surface p-1"
    >
      {OPTIONS.map(({ value, label, Icon }) => {
        const active = preference === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => setPreference(value)}
            aria-pressed={active}
            aria-label={`Tema ${label.toLowerCase()}`}
            title={label}
            className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-150 ${
              active
                ? 'bg-primary text-on-primary shadow-sm'
                : 'text-muted hover:bg-surface-2 hover:text-ink'
            }`}
          >
            <Icon className="h-4 w-4" />
          </button>
        );
      })}
    </div>
  );
}
