'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { CalendarCheck, CheckCircle2 } from 'lucide-react';
import { branches } from '@/data/branches';

export default function ReservationForm() {
  const t = useTranslations('reservation');
  const tf = useTranslations('form');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch('/api/reservation', {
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

  const inputCls =
    'w-full rounded-xl border border-brand-200 bg-cream-100 px-4 py-3 text-brand-700 outline-none transition-colors placeholder:text-brand-400 focus:border-gold';
  const labelCls = 'mb-1.5 block text-sm font-medium text-brand-700';

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-2xl bg-cream-50 p-7 shadow-card sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls}>
            {t('fullName')} <span className="text-gold-dark">*</span>
          </label>
          <input name="fullName" required className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>
            {t('phone')} <span className="text-gold-dark">*</span>
          </label>
          <input name="phone" type="tel" required className={inputCls} />
        </div>
      </div>

      <div>
        <label className={labelCls}>
          {t('branch')} <span className="text-gold-dark">*</span>
        </label>
        <select name="branch" required defaultValue="" className={inputCls}>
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
          <label className={labelCls}>
            {t('date')} <span className="text-gold-dark">*</span>
          </label>
          <input name="date" type="date" required className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>
            {t('time')} <span className="text-gold-dark">*</span>
          </label>
          <input name="time" type="time" required className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>
            {t('guests')} <span className="text-gold-dark">*</span>
          </label>
          <input name="guests" type="number" min={1} max={50} defaultValue={2} required className={inputCls} />
        </div>
      </div>

      <div>
        <label className={labelCls}>{t('request')}</label>
        <textarea
          name="request"
          rows={3}
          placeholder={t('requestPlaceholder')}
          className={inputCls}
        />
      </div>

      {status === 'error' && <p className="text-sm text-red-700">{t('error')}</p>}

      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full sm:w-auto">
        <CalendarCheck className="h-4 w-4" />
        {status === 'sending' ? tf('sending') : t('submit')}
      </button>
    </form>
  );
}
