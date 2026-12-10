import React from 'react';
import { CheckCircle2, CircleDashed, Clock3 } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

const STATUS_CONFIG = {
  not_started: {
    classes: 'bg-ivory-warm text-muted-slate border-emerald-border',
    Icon: CircleDashed,
  },
  in_progress: {
    classes: 'bg-gold-soft text-gold-text border-gold-brand/40',
    Icon: Clock3,
  },
  completed: {
    classes: 'bg-emerald-tint text-emerald-brand border-emerald-brand/35',
    Icon: CheckCircle2,
  },
};

export function StatusBadge({ status = 'not_started' }) {
  const { t } = useLanguage();
  const normalized = STATUS_CONFIG[status] ? status : 'not_started';
  const { classes, Icon } = STATUS_CONFIG[normalized];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${classes}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{t(`projects.status.${normalized}`)}</span>
    </span>
  );
}
