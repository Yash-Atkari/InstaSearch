import { useState, type FormEvent, type RefObject } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Info,
  Loader2,
  Lock,
  Mail,
  Sparkles,
  User,
} from 'lucide-react';
import {
  joinWaitlist,
  validateEmail,
  validateName,
  type WaitlistResult,
} from '../lib/waitlist';

interface WaitlistSectionProps {
  nameInputRef: RefObject<HTMLInputElement | null>;
}

export function WaitlistSection({ nameInputRef }: WaitlistSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; email?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<WaitlistResult | null>(null);

  const handleNameBlur = () => {
    if (!name) return;
    const err = validateName(name);
    setFieldErrors((prev) => ({ ...prev, name: err ?? undefined }));
  };

  const handleEmailBlur = () => {
    if (!email) return;
    const err = validateEmail(email);
    setFieldErrors((prev) => ({ ...prev, email: err ?? undefined }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nameErr = validateName(name);
    const emailErr = validateEmail(email);

    if (nameErr || emailErr) {
      setFieldErrors({
        name: nameErr ?? undefined,
        email: emailErr ?? undefined,
      });
      setResult(null);
      return;
    }

    setFieldErrors({});
    setResult(null);
    setIsSubmitting(true);

    const response = await joinWaitlist({ name, email });
    setIsSubmitting(false);
    setResult(response);

    if (response.status === 'validation_error') {
      setFieldErrors({ [response.field]: response.message });
    } else if (response.status === 'success') {
      setName('');
      setEmail('');
    }
  };

  return (
    <section id="waitlist" className="relative border-t border-white/[0.06] py-20 sm:py-28">
      {/* Subtle radial accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 flex -translate-y-1/2 justify-center blur-3xl"
      >
        <div className="h-72 w-[620px] rounded-full bg-gradient-to-r from-fuchsia-600/20 via-rose-500/15 to-amber-500/15 opacity-70" />
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-[#0e0e13] p-6 shadow-2xl shadow-black/70 sm:p-10 md:p-12">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-fuchsia-300">
              <Sparkles className="h-3 w-3" />
              Early Access Waitlist
            </span>

            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Be Among the First to Try It
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              We&apos;re inviting early testers ahead of our Chrome Web Store launch.
              Drop your details below to be notified when early access opens.
            </p>
          </div>

          {result?.status === 'success' ? (
            <div
              role="status"
              className="mt-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center animate-fade-in-up"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-white">
                You&apos;re on the early access list!
              </h3>
              <p className="mt-2 text-sm text-emerald-100/90">{result.message}</p>
              <button
                type="button"
                onClick={() => setResult(null)}
                className="mt-5 cursor-pointer text-xs font-medium text-emerald-300 underline-offset-4 hover:underline"
              >
                Register another email
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Name Field */}
                <div>
                  <label htmlFor="waitlist-name" className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Your Name
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                    <input
                      ref={nameInputRef}
                      id="waitlist-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      disabled={isSubmitting}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (fieldErrors.name) {
                          setFieldErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      onBlur={handleNameBlur}
                      placeholder="Alex Rivera"
                      aria-invalid={Boolean(fieldErrors.name)}
                      className={`w-full rounded-xl border bg-[#09090d] py-3 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition disabled:opacity-60 ${
                        fieldErrors.name
                          ? 'border-rose-500/70 focus:border-rose-400'
                          : 'border-white/10 focus:border-fuchsia-400/70'
                      }`}
                    />
                  </div>
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.name}</p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="waitlist-email" className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                    <input
                      id="waitlist-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      disabled={isSubmitting}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (fieldErrors.email) {
                          setFieldErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      onBlur={handleEmailBlur}
                      placeholder="alex@studio.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      className={`w-full rounded-xl border bg-[#09090d] py-3 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition disabled:opacity-60 ${
                        fieldErrors.email
                          ? 'border-rose-500/70 focus:border-rose-400'
                          : 'border-white/10 focus:border-fuchsia-400/70'
                      }`}
                    />
                  </div>
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              {/* Status banners (duplicate / error / config error) */}
              {result?.status === 'duplicate' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-200 sm:text-sm"
                >
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>{result.message}</span>
                </div>
              )}

              {(result?.status === 'error' || result?.status === 'config_error') && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs leading-relaxed text-rose-200 sm:text-sm"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{result.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-500 via-rose-500 to-amber-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/20 transition-all duration-200 hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving your spot...
                  </>
                ) : (
                  <>
                    Join the Waitlist
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </>
                )}
              </button>

              <p className="flex items-center justify-center gap-1.5 pt-1 text-center text-xs text-zinc-500">
                <Lock className="h-3 w-3 text-zinc-400" />
                We only collect your name and email for early access invites. No spam, ever.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
