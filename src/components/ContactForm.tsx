'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Send, CheckCircle2 } from 'lucide-react';
import { inputClass, labelClass } from '@/lib/ui';

export default function ContactForm() {
  const t = useTranslations('contact');
  const tf = useTranslations('form');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget; // capture before awaiting (event is pooled)
    setStatus('sending');
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl bg-cream-50 p-10 text-center shadow-card">
        <CheckCircle2 className="h-12 w-12 text-gold-dark" />
        <p className="text-brand-700">{t('success')}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-2xl bg-cream-50 p-7 shadow-card sm:p-9">
      {/* Honeypot — hidden from humans, bots fill it and get dropped */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t('name')} name="name" required />
        <Field label={t('phone')} name="phone" type="tel" required />
      </div>
      <Field label={t('email')} name="email" type="email" />
      <div>
        <label className={labelClass}>{t('message')}</label>
        <textarea
          name="message"
          required
          rows={5}
          placeholder={t('messagePlaceholder')}
          className={inputClass}
        />
      </div>
      {status === 'error' && <p className="text-sm text-red-700">{t('error')}</p>}
      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full sm:w-auto">
        <Send className="h-4 w-4" />
        {status === 'sending' ? tf('sending') : t('submit')}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className={labelClass}>
        {label} {required && <span className="text-gold-dark">*</span>}
      </label>
      <input type={type} name={name} required={required} className={inputClass} />
    </div>
  );
}
