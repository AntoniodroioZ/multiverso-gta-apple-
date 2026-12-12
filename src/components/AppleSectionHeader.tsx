interface AppleSectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  theme?: 'dark' | 'light';
  align?: 'left' | 'center';
}

export function AppleSectionHeader({
  eyebrow,
  title,
  subtitle,
  theme = 'dark',
  align = 'left',
}: AppleSectionHeaderProps) {
  const isLight = theme === 'light';
  const centered = align === 'center';

  return (
    <div className={`${centered ? 'text-center mx-auto' : 'text-left'} max-w-4xl mb-14 md:mb-20`}>
      <p
        className={`apple-eyebrow mb-4 ${
          isLight ? 'text-[#0066CC]' : 'text-[#2997FF]'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`apple-section-title ${
          isLight ? 'text-[#1D1D1F]' : 'text-[#F5F5F7]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`apple-lead mt-5 ${centered ? 'mx-auto' : ''} max-w-2xl ${
            isLight ? 'text-[#515154]' : 'text-[#A1A1A6]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
