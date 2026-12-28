import React, { useState } from 'react';
import { ArrowLeft, Check, AlertCircle, RefreshCw } from 'lucide-react';

interface NewsletterProps {
  title?: string;
  subtitle?: string;
  placeholder?: string;
  buttonLabel?: string;
  className?: string;
  onSuccess?: (email: string) => void;
}

export const Newsletter: React.FC<NewsletterProps> = ({
  title = 'خبرنامه ریون',
  subtitle = 'از رونمایی کالکشن‌های کپسولی محدود، همکاری‌های ویژه و تخفیف‌های فصلی پیش از دیگران مطلع شوید.',
  placeholder = 'نشانی ایمیل شما...',
  buttonLabel = 'عضویت',
  className = '',
  onSuccess,
}) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validate = (value: string): boolean => {
    const trimmed = value.trim();
    if (!trimmed) {
      setError('لطفاً نشانی ایمیل خود را وارد نمایید.');
      return false;
    }
    if (!emailRegex.test(trimmed)) {
      setError('نشانی ایمیل واردشده معتبر نیست (مثال: user@example.com).');
      return false;
    }
    setError(null);
    return true;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (error) {
      // Clear error as user types
      setError(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate(email)) {
      return;
    }

    setIsSubmitting(true);
    // Simulate brief network submission for authentic tactile feedback
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setSubmittedEmail(email.trim());
      onSuccess?.(email.trim());
      setEmail('');
    }, 400);
  };

  const handleReset = () => {
    setIsSuccess(false);
    setEmail('');
    setError(null);
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {title && (
        <h4 className="text-xs font-bold uppercase tracking-wider text-white">
          {title}
        </h4>
      )}

      {subtitle && !isSuccess && (
        <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
          {subtitle}
        </p>
      )}

      {isSuccess ? (
        <div className="p-4 bg-neutral-900 border border-neutral-700 text-xs text-white space-y-2 animate-in fade-in duration-300">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
            </span>
            <span className="font-bold text-white text-xs">
              عضویت شما با موفقیت تایید شد
            </span>
          </div>

          <p className="text-[11px] text-neutral-300 leading-relaxed pr-7">
            کد تخفیف ۱۰٪ اولین خرید (<span className="font-mono font-bold text-white">RAVEN10</span>) به نشانی{' '}
            <span className="font-mono text-neutral-200 underline" dir="ltr">
              {submittedEmail}
            </span>{' '}
            ارسال گردید.
          </p>

          <div className="pt-1.5 flex justify-end">
            <button
              type="button"
              onClick={handleReset}
              className="text-[10px] text-neutral-400 hover:text-white underline underline-offset-4 flex items-center gap-1 transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              <span>ثبت ایمیل دیگر</span>
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-2">
          <div className="flex relative">
            <input
              type="email"
              dir="ltr"
              value={email}
              onChange={handleInputChange}
              placeholder={placeholder}
              aria-label="نشانی ایمیل جهت عضویت در خبرنامه"
              aria-invalid={!!error}
              aria-describedby={error ? 'newsletter-error' : undefined}
              disabled={isSubmitting}
              className={`w-full bg-neutral-900 border text-xs text-white placeholder:text-neutral-500 px-3 py-2.5 text-right focus:outline-hidden transition-colors ${
                error
                  ? 'border-red-500 focus:border-red-400'
                  : 'border-neutral-700 focus:border-white'
              }`}
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 bg-white text-black text-xs font-semibold hover:bg-neutral-200 disabled:opacity-50 transition-colors flex items-center justify-center gap-1 shrink-0"
              aria-label={buttonLabel}
            >
              {isSubmitting ? (
                <span className="inline-block w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span className="hidden sm:inline text-xs">{buttonLabel}</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>

          {error && (
            <p
              id="newsletter-error"
              className="text-[11px] text-red-400 flex items-center gap-1 pt-0.5 animate-in fade-in duration-150"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{error}</span>
            </p>
          )}

          <p className="text-[10px] text-neutral-500">
            حریم خصوصی شما محفوظ است؛ بدون ارسال هرزنامه یا پیام‌های تبلیغاتی مکرر.
          </p>
        </form>
      )}
    </div>
  );
};
