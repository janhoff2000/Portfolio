import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

// The page shell: the one place for page width, side gutters and the sticky header.
// Listed in the layout-kit lint override (.oxlintrc.json), so raw classes are allowed here.

/** Centers content at the page's max width, with side gutters that grow with the screen. */
export function PageWidth({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn('mx-auto w-full max-w-[1120px] px-(--lk-space-md) sm:px-(--lk-space-lg) lg:px-(--lk-space-2xl)', className)}>
      {children}
    </div>
  )
}

/** The header that stays at the top of the window while the page scrolls. */
export function StickyHeader({ children }: { children: ReactNode }) {
  return (
    <header className="sticky top-0 z-(--z-sticky-nav) border-b border-border bg-background">
      {children}
    </header>
  )
}
