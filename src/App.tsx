import { CipherDial } from './components/CipherDial';
import { CipherInfo } from './components/CipherInfo';
import { Mascot } from './components/Mascot';
import { EncryptorForm } from './components/EncryptorForm';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ResultPanel } from './components/ResultPanel';
import { Toast } from './components/Toast';
import { MAX_CHARS, useEncryptor } from './hooks/useEncryptor';
import { ThemeProvider } from './hooks/useTheme';
import { useToast } from './hooks/useToast';

function AppShell() {
  const { toast, showToast, dismissToast } = useToast();
  const encryptor = useEncryptor({ onNotify: showToast });

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>

      <Header />

      <main
        id="contenido"
        tabIndex={-1}
        className="mx-auto w-full max-w-6xl flex-1 px-4 pb-12 pt-6 focus:outline-none sm:px-6 sm:pt-10"
      >
        <section className="relative grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Cifrado por sustitución
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.4rem,5.6vw,4.3rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-ink">
              Mensajes que solo <span className="italic text-primary">tú</span> puedes leer.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Elige un cifrado, escribe tu mensaje y compártelo. Todo se procesa en tu navegador,
              sin servidores ni tracking.
            </p>
          </div>
          <div className="relative hidden items-center justify-center lg:flex">
            <CipherDial className="absolute h-86 w-86 text-primary/10" />
            <Mascot variant="empty" className="relative w-[22rem] max-w-full -rotate-1" />
          </div>
        </section>

        <div className="mt-7 grid items-stretch gap-4 sm:mt-8 lg:grid-cols-[1.08fr_0.92fr]">
          <EncryptorForm
            cipher={encryptor.cipher}
            cipherId={encryptor.cipherId}
            onCipherChange={encryptor.setCipherId}
            input={encryptor.input}
            onInputChange={encryptor.setInput}
            onEncrypt={encryptor.encrypt}
            onDecrypt={encryptor.decrypt}
            onClear={encryptor.clearInput}
            shift={encryptor.shift}
            onShiftChange={encryptor.setShift}
            keyValue={encryptor.keyValue}
            onKeyChange={encryptor.setKeyValue}
            error={encryptor.error}
            maxChars={MAX_CHARS}
            inputRef={encryptor.inputRef}
            keyRef={encryptor.keyRef}
          />

          <ResultPanel
            cipher={encryptor.cipher}
            result={encryptor.result}
            mode={encryptor.mode}
            error={encryptor.error}
            copied={encryptor.copied}
            onCopy={encryptor.copyResult}
            onUseAsInput={encryptor.useResultAsInput}
            onClearResult={encryptor.clearResult}
          />
        </div>

        <CipherInfo
          cipher={encryptor.cipher}
          shift={encryptor.shift}
          keyValue={encryptor.keyValue}
        />
      </main>

      <Footer />
      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppShell />
    </ThemeProvider>
  );
}
