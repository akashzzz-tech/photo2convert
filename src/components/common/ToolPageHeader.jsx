import PrivacyBanner from './PrivacyBanner';

export default function ToolPageHeader({
  badge,
  title,
  subtitle,
  icon: Icon,
  gradient = 'from-blue-600 to-purple-600',
}) {
  return (
    <div className="mx-auto max-w-4xl text-center mb-8">
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
        {badge && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-600/20 dark:bg-blue-950/60 dark:text-blue-300 dark:ring-blue-400/20">
            {Icon && <Icon className="h-3.5 w-3.5" />}
            {badge}
          </span>
        )}
        <PrivacyBanner compact />
      </div>
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
        <span className={`bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
          {title}
        </span>
      </h1>
      {subtitle && (
        <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600 sm:text-lg dark:text-slate-300">
          {subtitle}
        </p>
      )}
    </div>
  );
}
