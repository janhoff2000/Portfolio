import { useState } from 'react'
import { flushSync } from 'react-dom'
import { timeline, type Entry, type Kind } from '../data/timeline'
import { useLang, type Lang } from '../i18n'
import { Grid, HStack, VStack } from '@/components/ui/layout'
import { Text } from '@/components/ui/text'
import { Chips } from './Chips'

const ui = {
  en: { all: 'All', work: 'Work', project: 'Projects', edu: 'Education', today: 'today', ongoing: 'ongoing', beta: 'Beta', now: 'Current', more: 'Show details', less: 'Hide details', filter: 'Filter', kinds: { work: 'Work', project: 'Project', edu: 'Education' } },
  de: { all: 'Alles', work: 'Arbeit', project: 'Projekte', edu: 'Ausbildung', today: 'heute', ongoing: 'laufend', beta: 'Beta', now: 'Aktuell', more: 'Details zeigen', less: 'Details ausblenden', filter: 'Filter', kinds: { work: 'Arbeit', project: 'Projekt', edu: 'Ausbildung' } },
}
const months = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  de: ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sep.', 'Okt.', 'Nov.', 'Dez.'],
}

const fmt = (d: string, l: Lang) => {
  const [y, m] = d.split('-')
  return m ? `${months[l][Number(m) - 1]} ${y}` : y
}
const range = (e: Entry, l: Lang) => {
  const u = ui[l]
  if (!e.from) return u.ongoing
  if (!e.to && e.kind === 'project') return `${fmt(e.from, l)}, ${u.ongoing}`
  return `${fmt(e.from, l)} – ${e.to ? fmt(e.to, l) : u.today}`
}
const yearOf = (e: Entry) => (e.from ? e.from.slice(0, 4) : '2026')

type Filter = 'all' | Kind

export function Timeline() {
  const { lang } = useLang()
  const u = ui[lang]
  const [filter, setFilter] = useState<Filter>('all')
  const [open, setOpen] = useState<Set<number>>(new Set())

  // Switching filters morphs the pill and lets entries fade out or glide into place (View Transitions).
  // Browsers without them, and reduced motion, switch instantly.
  const choose = (f: Filter) => {
    if (f === filter) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !document.startViewTransition) {
      setFilter(f)
      return
    }
    document.startViewTransition(() => flushSync(() => setFilter(f)))
  }

  const toggle = (i: number) => setOpen((s) => {
    const n = new Set(s)
    if (n.has(i)) n.delete(i)
    else n.add(i)
    return n
  })

  return (
    <VStack gap="lg" fill>
      <HStack wrap gap="xs" role="group" aria-label={u.filter}>
        {(['all', 'work', 'edu'] as Filter[]).map((f) => (
          <button key={f} type="button" className="tl-chip" aria-pressed={filter === f} onClick={() => choose(f)} style={{ viewTransitionName: `tl-chip-${f}` }}>
            {/* oxlint-disable-next-line layout-kit/no-raw-elements -- the pill drawn behind the active label; it morphs between chips with a view transition */}
            {filter === f && <span className="tl-chip-pill" aria-hidden="true" />}
            <Text as="span" variant="subheadline" weight="semibold" className="tl-chip-label">{u[f]}</Text>
          </button>
        ))}
      </HStack>
      <VStack as="ol">
        {timeline.map((e, i) => ({ e, i })).filter(({ e }) => filter === 'all' || e.kind === filter).map(({ e, i }, k, shown) => {
          const c = e[lang]
          const y = yearOf(e)
          const showYear = k === 0 || yearOf(shown[k - 1].e) !== y
          const many = c.points.length > 0
          const isOpen = open.has(i)
          const detailId = `tl-detail-${i}`
          return (
            <HStack as="li" key={i} gap="md" align="start" className={`tl-item k-${e.kind}`} style={{ viewTransitionName: `tl-item-${i}` }}>
              <VStack hideBelow="sm" paddingY="sm" className="w-14 shrink-0" aria-hidden={!showYear}>
                <Text variant="subheadline" weight="bold" align="end" className="tabular-nums">{showYear ? y : ''}</Text>
              </VStack>
              <VStack align="center" className="w-6 shrink-0">
                {/* oxlint-disable-next-line layout-kit/no-raw-elements -- the dot on the timeline rail, drawn by .tl-node */}
                <div className="tl-node" aria-hidden="true" />
              </VStack>
              <VStack as="article" gap="xs" align="start" paddingY="sm" fill>
                <HStack wrap gap="sm">
                  <Text as="span" variant="footnote" weight="semibold" className="tl-kind">{u.kinds[e.kind]}</Text>
                  <Text as="span" variant="footnote" tone="secondary">{range(e, lang)}</Text>
                  {e.current && <HStack paddingX="sm" className="tl-badge rounded-full"><Text as="span" variant="footnote" weight="semibold">{u.now}</Text></HStack>}
                  {e.beta && <HStack paddingX="sm" className="tl-badge beta rounded-full"><Text as="span" variant="footnote" weight="semibold">{u.beta}</Text></HStack>}
                </HStack>
                <Text variant={e.kind === 'edu' ? 'headline' : 'title3'} as="h3" className="tl-title">
                  {e.link ? <a href={e.link} {...(e.external ? { target: '_blank', rel: 'noopener' } : {})}>{c.title}</a> : c.title}
                </Text>
                <Text variant="subheadline" tone="secondary">{c.org}</Text>
                {many && (
                  <Grid columns={1} className="tl-detail" id={detailId} data-open={isOpen} inert={!isOpen} aria-hidden={!isOpen}>
                    <VStack as="ul" gap="xs" className="tl-points">
                      {c.points.map((p) => <li key={p}><Text variant="subheadline">{p}</Text></li>)}
                    </VStack>
                  </Grid>
                )}
                {many && (
                  <button type="button" className="tl-more" aria-expanded={isOpen} aria-controls={detailId} onClick={() => toggle(i)}>
                    <Text as="span" variant="subheadline" weight="semibold">{isOpen ? u.less : u.more}</Text>
                  </button>
                )}
                {e.tags && <Chips items={e.tags} label="Tags" />}
              </VStack>
            </HStack>
          )
        })}
      </VStack>
    </VStack>
  )
}
