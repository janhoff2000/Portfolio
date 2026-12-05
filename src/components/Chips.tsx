import { HStack } from '@/components/ui/layout'
import { Text } from '@/components/ui/text'

/** Small gray labels in a wrapping row: tech stacks, tags. */
export function Chips({ items, label = 'Stack', className }: { items: string[]; label?: string; className?: string }) {
  return (
    <HStack as="ul" wrap gap="xs" aria-label={label} className={className}>
      {items.map((c) => (
        <HStack as="li" key={c} paddingX="sm" paddingY="xs" className="rounded-(--radius-chip) bg-(--color-wash)">
          <Text as="span" variant="footnote" tone="secondary">{c}</Text>
        </HStack>
      ))}
    </HStack>
  )
}
