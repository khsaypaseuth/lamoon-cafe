'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Send, CheckCircle2 } from 'lucide-react';

export default function ContactForm() {
  const t = useTranslations('contact');
  const tf = useTranslations('form');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus('success');
      e.currentTarget.reset();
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
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t('name')} name="name" required />
        <Field label={t('phone')} name="phone" type="tel" required />
      </div>
      <Field label={t('email')} name="email" type="email" />
      <div>
        <label className="mb-1.5 block text-sm font-medium text-brand-700">
          {t('message')}
        </label>
        <textarea
          name="message"
          required
          rows={5}
          placeholder={t('messagePlaceholder')}
          className="w-full rounded-xl border border-brand-200 bg-cream-100 px-4 py-3 text-brand-700 outline-none transition-colors placeholder:text-brand-400 focus:border-gold"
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
      <label className="mb-1.5 block text-sm font-medium text-brand-700">
        {label} {required && <span className="text-gold-dark">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-xl border border-brand-200 bg-cream-100 px-4 py-3 text-brand-700 outline-none transition-colors placeholder:text-brand-400 focus:border-gold"
      />
    </div>
  );
}
