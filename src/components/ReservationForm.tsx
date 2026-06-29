'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { CalendarCheck, CheckCircle2 } from 'lucide-react';
import { branches } from '@/data/branches';
import { inputClass, labelClass } from '@/lib/ui';

export default function ReservationForm() {
  const t = useTranslations('reservation');
  const tf = useTranslations('form');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget; // capture before awaiting (event is pooled)
    setStatus('sending');
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch('/api/reservation', {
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
        <div>
          <label className={labelClass}>
            {t('fullName')} <span className="text-gold-dark">*</span>
          </label>
          <input name="fullName" required className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>
            {t('phone')} <span className="text-gold-dark">*</span>
          </label>
          <input name="phone" type="tel" required className={inputClass} />
        </div>
      </div>

      <div>
        <label className={labelClass}>
          {t('branch')} <span className="text-gold-dark">*</span>
        </label>
        <select name="branch" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            {t('branchPlaceholder')}
          </option>
          {branches.map((b) => (
            <option key={b.id} value={b.name}>
              {b.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label className={labelClass}>
            {t('date')} <span className="text-gold-dark">*</span>
          </label>
          <input name="date" type="date" required className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>
            {t('time')} <span className="text-gold-dark">*</span>
          </label>
          <input name="time" type="time" required className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>
            {t('guests')} <span className="text-gold-dark">*</span>
          </label>
          <input name="guests" type="number" min={1} max={50} defaultValue={2} required className={inputClass} />
        </div>
      </div>

      <div>
        <label className={labelClass}>{t('request')}</label>
        <textarea name="request" rows={3} placeholder={t('requestPlaceholder')} className={inputClass} />
      </div>

      {status === 'error' && <p className="text-sm text-red-700">{t('error')}</p>}

      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full sm:w-auto">
        <CalendarCheck className="h-4 w-4" />
        {status === 'sending' ? tf('sending') : t('submit')}
      </button>
    </form>
  );
}
