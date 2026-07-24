import Link from 'next/link';
import type { SpotType } from '@/lib/content';

const options: { value: SpotType | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'food', label: 'Food' },
  { value: 'attraction', label: 'Attractions' },
];

export default function SpotTypeFilter({
  basePath,
  activeType,
}: {
  basePath: string;
  activeType: SpotType | 'all';
}) {
  return (
    <nav style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
      {options.map((option) => {
        const href = option.value === 'all' ? basePath : `${basePath}?type=${option.value}`;
        const isActive = option.value === activeType;

        return (
          <Link
            key={option.value}
            href={href}
            style={{
              padding: '6px 12px',
              borderRadius: 999,
              border: '1px solid var(--color-border)',
              background: isActive ? 'var(--color-text)' : 'transparent',
              color: isActive ? 'var(--color-bg)' : 'inherit',
              fontSize: 14,
            }}
          >
            {option.label}
          </Link>
        );
      })}
    </nav>
  );
}
