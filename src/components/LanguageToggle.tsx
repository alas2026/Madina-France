import { useLanguage, type Lang } from '../i18n/LanguageContext';

function EnglishFlagIcon() {
  return (
    <svg
      viewBox="0 0 24 16"
      className="w-4 h-[11px] shrink-0 rounded-[1px] ring-1 ring-black/15"
      aria-hidden="true"
    >
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.6" />
      <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="5.2" />
      <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="3" />
    </svg>
  );
}

function FrenchFlagIcon() {
  return (
    <svg
      viewBox="0 0 24 16"
      className="w-4 h-[11px] shrink-0 rounded-[1px] ring-1 ring-black/15"
      aria-hidden="true"
    >
      <rect width="8" height="16" x="0" fill="#002395" />
      <rect width="8" height="16" x="8" fill="#FFFFFF" />
      <rect width="8" height="16" x="16" fill="#ED2939" />
    </svg>
  );
}

interface LanguageToggleProps {
  compact?: boolean;
}

export function LanguageToggle({ compact = false }: LanguageToggleProps) {
  const { lang, setLang } = useLanguage();

  const options: Array<{ code: Lang; label: string; aria: string; icon: React.ReactNode }> = [
    {
      code: 'en',
      label: 'EN',
      aria: 'Switch language to English',
      icon: <EnglishFlagIcon />,
    },
    {
      code: 'fr',
      label: 'FR',
      aria: 'Passer la langue en français',
      icon: <FrenchFlagIcon />,
    },
  ];

  return (
    <div
      role="group"
      aria-label={lang === 'fr' ? 'Choisir la langue' : 'Select language'}
      className={`inline-flex items-center border border-[#D7CFC0] bg-white/80 shrink-0 ${
        compact ? 'text-[11px]' : 'text-xs'
      }`}
    >
      {options.map((opt) => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLang(opt.code)}
            aria-label={opt.aria}
            aria-pressed={active}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap ${
              active
                ? 'bg-[#143326] text-[#F8F5EE]'
                : 'text-[#4A524C] hover:bg-[#EFEAE0] hover:text-[#143326]'
            }`}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
