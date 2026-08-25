interface BadgeProps {
  children: React.ReactNode;
  variant?: 'blue' | 'slate' | 'emerald' | 'purple' | 'amber';
  className?: string;
}

export function Badge({ children, variant = 'blue', className = '' }: BadgeProps) {
  const styles = {
    blue: 'bg-brand-50 text-brand-700 border-brand-200/60',
    slate: 'bg-slate-100 text-slate-700 border-slate-200/80',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200/60',
    purple: 'bg-purple-50 text-purple-700 border-purple-200/60',
    amber: 'bg-amber-50 text-amber-700 border-amber-200/60',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-bold rounded-full border ${styles[variant]} ${className}`}>
      {children}
    </span>
  );
}
