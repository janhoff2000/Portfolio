import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { LangContext, initialLang, strings, useLang, type Lang } from './i18n'
import { Button } from '@/components/ui/button'
import { Grid, HStack, Spacer, Stack, VStack } from '@/components/ui/layout'
import { Text } from '@/components/ui/text'
import { cn } from '@/lib/utils'
import { Icon, type IconName } from './components/icons'
import { Chips } from './components/Chips'
import { PageWidth, StickyHeader } from './components/PageShell'
import { Phone } from './components/Phone'
import { ReviewRadarPanel } from './components/ReviewRadarPanel'
import { Timeline } from './components/Timeline'
import { Legal } from './components/Legal'
import { LEGAL_PATHS, legalPageFor, type LegalPage } from './lib/legal'
import { CONTACT } from './data/contact'

const EMAIL = CONTACT.email
const LINKEDIN = CONTACT.linkedin

function NavLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-muted-foreground no-underline hover:text-foreground">
      <Text as="span" variant="subheadline">{children}</Text>
    </a>
  )
}

function Nav() {
  const { t, lang, setLang } = useLang()
  return (
    <StickyHeader>
      <PageWidth>
        <HStack gap="lg" className="h-(--nav-height)">
          <a className="no-underline" href="/#top">
            <Text as="span" variant="subheadline" weight="semibold">Jan Hoffmann</Text>
          </a>
          <Spacer />
          <HStack as="nav" gap="lg" hideBelow="md" aria-label="Sections">
            <NavLink href="/#myrecipal">{t.navMrp}</NavLink>
            <NavLink href="/#reviewradar">{t.navRr}</NavLink>
            <NavLink href="/#web">{t.navWeb}</NavLink>
            <NavLink href="/#experience">{t.navExp}</NavLink>
            <NavLink href="/#contact">{t.navContact}</NavLink>
          </HStack>
          <HStack gap="xs" role="group" aria-label={t.langLabel}>
            {(['en', 'de'] as Lang[]).map((l) => (
              <Button key={l} size="sm" variant="ghost" aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</Button>
            ))}
          </HStack>
        </HStack>
      </PageWidth>
    </StickyHeader>
  )
}

function Actions({ github }: { github?: boolean }) {
  const { t } = useLang()
  return (
    <HStack wrap gap="sm">
      <Button asChild size="lg"><a href={`mailto:${EMAIL}`}>{t.mail}</a></Button>
      <Button asChild size="lg" variant="outline"><a href={LINKEDIN}>{t.linkedin}</a></Button>
      {github && <Button asChild size="lg" variant="outline"><a href={CONTACT.github}>{t.github}</a></Button>}
    </HStack>
  )
}

function Hero() {
  const { t } = useLang()
  return (
    <PageWidth>
      {/* .hero runs the entrance animation on these four children, one after another. */}
      <VStack as="section" id="top" aria-labelledby="hero-title" align="center" justify="center" gap="lg" paddingY="2xl" className="hero min-h-[calc(100svh-53px)]">
        <VStack className="size-28 rounded-full bg-muted" data-slot="portrait" data-alt="Head-and-shoulders photo of Jan, facing the camera">
          <img src="/images/portrait/jan.webp" width={270} height={270} alt={t.portraitAlt} />
        </VStack>
        <Text variant="display" id="hero-title" align="center">{t.heroTitle}</Text>
        <Text variant="title3" as="p" weight="regular" tone="secondary" align="center" className="max-w-[34ch] text-balance">{t.heroSentence}</Text>
        <Actions />
      </VStack>
    </PageWidth>
  )
}

function AppId({ icon, name, status }: { icon: string; name: string; status: string }) {
  return (
    <HStack gap="md">
      <img className="size-15" src={icon} width={240} height={240} alt="" />
      <VStack>
        <Text variant="headline">{name}</Text>
        <Text variant="subheadline" tone="secondary">{status}</Text>
      </VStack>
    </HStack>
  )
}

function SectionHeading({ id, title, lede, className }: { id: string; title: string; lede: string; className?: string }) {
  return (
    <VStack gap="md">
      <Text variant="title1" id={id} className={className ?? 'max-w-[15ch]'}>{title}</Text>
      <Text tone="secondary" className="max-w-[40ch]">{lede}</Text>
    </VStack>
  )
}

function Tiles({ items, icons }: { items: [string, string][]; icons: IconName[] }) {
  return (
    <Grid as="ul" columns={{ base: 1, sm: 2 }} gap="sm" className="max-w-[520px]">
      {items.map(([title, line], i) => (
        <VStack as="li" key={title} gap="xs" padding="md" className="rounded-(--radius-card) bg-card shadow-(--shadow-card)">
          <Icon name={icons[i]} className="size-[26px] text-(--tone)" />
          <Text variant="headline">{title}</Text>
          <Text variant="subheadline" tone="secondary">{line}</Text>
        </VStack>
      ))}
    </Grid>
  )
}

function Section({ id, alt, className, children }: { id: string; alt?: boolean; className?: string; children: ReactNode }) {
  return (
    <VStack as="section" id={id} aria-labelledby={`${id}-title`} paddingY="2xl" className={cn(alt && 'bg-muted', className)}>
      <PageWidth>{children}</PageWidth>
    </VStack>
  )
}

function Project({ id, tone, alt, head, children, aside }: { id: string; tone: 'mrp' | 'rr'; alt?: boolean; head: ReactNode; children: ReactNode; aside: ReactNode }) {
  return (
    <Section id={id} alt={alt} className={`tone-${tone}`}>
      <Stack axis={{ base: 'vertical', lg: 'horizontal' }} gap="2xl">
        <VStack gap="lg" fill>
          <VStack gap="lg">{head}</VStack>
          <VStack gap="lg" align="start">{children}</VStack>
        </VStack>
        <VStack align="center">{aside}</VStack>
      </Stack>
    </Section>
  )
}

function Footer() {
  const { t } = useLang()
  return (
    <VStack as="footer" paddingY="xl" className="border-t border-border">
      <PageWidth>
        <VStack gap="xs">
          <Text variant="footnote" tone="secondary">© 2026 Jan Hoffmann</Text>
          <Text variant="footnote" tone="secondary" data-credits className="max-w-[60ch]">{t.credits}</Text>
          <HStack wrap gap="md">
            <a className="text-muted-foreground hover:text-foreground" href={LEGAL_PATHS.impressum}><Text as="span" variant="footnote">{t.impressum}</Text></a>
            <a className="text-muted-foreground hover:text-foreground" href={LEGAL_PATHS.privacy}><Text as="span" variant="footnote">{t.privacy}</Text></a>
          </HStack>
        </VStack>
      </PageWidth>
    </VStack>
  )
}

function Page({ legal }: { legal: LegalPage | null }) {
  if (legal) {
    return (
      <>
        <Nav />
        <VStack as="main"><Legal page={legal} /></VStack>
        <Footer />
      </>
    )
  }
  return <Portfolio />
}

function Portfolio() {
  const { t } = useLang()
  return (
    <>
      <Nav />
      <VStack as="main">
        <Hero />

        <Project id="myrecipal" tone="mrp" alt aside={<Phone />} head={<>
          <AppId icon="/images/icons/myrecipal.webp" name="MyReciPal" status={t.mrpStatus} />
          <SectionHeading id="myrecipal-title" title={t.mrpTitle} lede={t.mrpLede} />
        </>}>
          <Tiles items={t.mrpTiles} icons={['offline', 'sync', 'spark', 'cloud', 'share']} />
          <Chips className="max-w-[520px]" items={['SwiftUI', 'SwiftData', 'Foundation Models', 'Laravel', 'PostgreSQL', 'Xcode Cloud', 'GitHub Actions', 'TestFlight']} />
          <Button asChild size="lg"><a href="https://testflight.apple.com/join/MbgnEzdk">{t.mrpBeta}</a></Button>
        </Project>

        <Project id="reviewradar" tone="rr" aside={<ReviewRadarPanel />} head={<>
          <AppId icon="/images/icons/reviewradar.webp" name="ReviewRadar" status={t.rrStatus} />
          <SectionHeading id="reviewradar-title" title={t.rrTitle} lede={t.rrLede} />
        </>}>
          <Tiles items={t.rrTiles} icons={['people', 'doc', 'bell']} />
          <Chips className="max-w-[520px]" items={['Swift', 'SwiftUI', 'Foundation Models', 'GitHub API', 'Bitbucket API', 'Jira API', 'Xcode Cloud', 'TestFlight']} />
          <Button asChild size="lg"><a href="https://testflight.apple.com/join/aDbNgHKU">{t.rrBeta}</a></Button>
        </Project>

        <Section id="web" alt>
          <Stack axis={{ base: 'vertical', md: 'horizontal' }} gap="2xl" align={{ base: 'stretch', md: 'center' }}>
            <VStack gap="lg" align="start" className="md:w-1/3 shrink-0">
              <VStack gap="sm">
                <Text variant="subheadline" tone="secondary">Café Piedra Lipe, {t.webStatus.toLowerCase()}</Text>
                <SectionHeading id="web-title" title={t.webTitle} lede={t.webLede} />
              </VStack>
              <Button asChild size="lg"><a href="https://cafepiedralipe.co" target="_blank" rel="noopener">{t.webVisit}</a></Button>
            </VStack>
            <HStack gap="md" align="end" justify="center" fill>
              <VStack fill hideBelow="sm">
                <img src="/images/piedralipe/macbook.webp" width={1600} height={981} alt={t.webAltDesktop} loading="lazy" />
              </VStack>
              <img className="w-[210px] shrink-0 sm:w-[18%]" src="/images/piedralipe/iphone.webp" width={600} height={1237} alt={t.webAltPhone} loading="lazy" />
            </HStack>
          </Stack>
        </Section>

        <Section id="experience">
          <Stack axis={{ base: 'vertical', md: 'horizontal' }} gap="2xl" align={{ base: 'stretch', md: 'start' }}>
            {/* oxlint-disable-next-line layout-kit/no-layout-classes -- the heading stays in view beside the long timeline; the kit has no sticky yet */}
            <VStack className="shrink-0 md:sticky md:top-[84px] md:w-1/3">
              <SectionHeading id="experience-title" title={t.expTitle} lede={t.expLede} className="max-w-[12ch]" />
            </VStack>
            <Timeline />
          </Stack>
        </Section>

        <Section id="contact" alt>
          <VStack gap="lg" align="start">
            <SectionHeading id="contact-title" title={t.contactTitle} lede={t.contactSentence} className="max-w-[16ch]" />
            <Chips items={t.contactSetup} label={t.contactSetupLabel} />
            <Actions github />
            <Text variant="subheadline" tone="secondary"><a href={`mailto:${EMAIL}`}>{EMAIL}</a></Text>
          </VStack>
        </Section>
      </VStack>
      <Footer />
    </>
  )
}

export default function App() {
  const [lang, setLangState] = useState<Lang>(initialLang)
  const legal = legalPageFor(location.pathname)
  const value = useMemo(() => ({
    lang,
    t: strings[lang],
    setLang: (l: Lang) => {
      setLangState(l)
      try { localStorage.setItem('lang', l) } catch { /* storage blocked */ }
    },
  }), [lang])

  useEffect(() => {
    document.documentElement.lang = lang
    const t = strings[lang]
    document.title = legal ? `${legal === 'impressum' ? t.impressum : t.privacy} · Jan Hoffmann` : t.metaTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', strings[lang].metaDescription)
  }, [lang, legal])

  // The page renders after the browser looks for #anchors, so jump to one once mounted.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    // Instant: the page-wide smooth scroll gets cancelled while the page is still loading.
    if (id) document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [])

  return (
    <LangContext.Provider value={value}>
      <Page legal={legal} />
    </LangContext.Provider>
  )
}
