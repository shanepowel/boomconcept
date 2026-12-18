'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Compass,
  FileText,
  Layers,
  SearchIcon,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command'
import { Kbd } from '@/components/ui/kbd'
import { cn } from '@/lib/utils'

export type FinderItem = {
  id: string
  label: string
  sublabel?: string
  href: string
  keywords?: string
  group: 'therapy' | 'work' | 'insights' | 'team'
}

const quickRoutes = [
  { label: 'Bring us a brief', sublabel: 'Start an enquiry with the team', href: '/contact', shortcut: 'Contact', icon: Sparkles },
  { label: 'Explore services & Veeva', sublabel: 'Insights, Strategy, Communications & PromoMats', href: '/services', shortcut: 'Services', icon: Layers },
  { label: 'Search 70+ therapy areas', sublabel: 'Interactive condition & specialism starburst', href: '/therapy-areas', shortcut: 'Directory', icon: Stethoscope },
  { label: 'Careers & The Rider', sublabel: '#23 UK Best Workplaces™ 2026', href: '/careers', shortcut: 'Careers', icon: Compass },
  { label: 'Press', sublabel: 'Boilerplate, key facts, logos, colours and media contact', href: '/press', shortcut: 'Press', icon: FileText },
]

export function CommandFinder({
  items,
  className,
  compact = false,
}: {
  items: FinderItem[]
  className?: string
  compact?: boolean
}) {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      // The header renders a compact and a full finder; only the one on screen answers the shortcut.
      if (!trigger.current?.checkVisibility()) return
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  function go(href: string) {
    setOpen(false)
    router.push(href)
  }

  const therapies = items.filter((i) => i.group === 'therapy')
  const work = items.filter((i) => i.group === 'work')
  const insights = items.filter((i) => i.group === 'insights')
  const people = items.filter((i) => i.group === 'team')

  return (
    <>
      {compact ? (
        <button
          ref={trigger}
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Search therapy areas, work, and people"
          className={cn(
            'site-header__menu-btn inline-flex size-10 items-center justify-center rounded-full border border-border bg-background/80 text-foreground transition-colors hover:bg-muted lg:hidden',
            className,
          )}
        >
          <SearchIcon className="size-4" aria-hidden />
        </button>
      ) : (
        <button
          ref={trigger}
          type="button"
          onClick={() => setOpen(true)}
          aria-keyshortcuts="Meta+K Control+K"
          className={cn(
            'site-header__finder inline-flex h-10 items-center gap-2.5 rounded-full border border-border bg-muted/65 pr-2.5 pl-3.5 text-xs font-medium text-muted-foreground transition-all hover:border-magenta/40 hover:bg-muted hover:text-foreground',
            className,
          )}
        >
          <SearchIcon className="size-3.5 shrink-0 opacity-80" aria-hidden />
          <span className="hidden xl:inline">Search therapy areas, work…</span>
          <span className="xl:hidden">Search</span>
          <Kbd className="ml-0.5" aria-hidden>⌘K</Kbd>
        </button>
      )}

      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        onCloseAutoFocus={(event) => {
          // Return focus to the button that opened the finder (it isn't a Radix trigger).
          if (trigger.current?.checkVisibility()) {
            event.preventDefault()
            trigger.current.focus()
          }
        }}
      >
        <CommandInput placeholder="Try oncology, AML, migraine, launch, Veeva, or a name…" />
        <CommandList>
          <CommandEmpty>
            <p className="font-semibold text-white">No direct match in the index.</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Try a broader therapy area or ask us directly for credentials.
            </p>
            <button
              type="button"
              onClick={() => go('/contact?topic=credentials#form')}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-magenta px-4 py-2 text-xs font-bold text-white hover:bg-magenta-dark"
            >
              Request credentials <ArrowRight className="size-3.5" aria-hidden />
            </button>
          </CommandEmpty>

          <CommandGroup heading="Quick Jump">
            {quickRoutes.map((route) => (
              <CommandItem
                key={route.href}
                value={`${route.label} ${route.sublabel}`}
                onSelect={() => go(route.href)}
              >
                <route.icon className="size-4 text-magenta-soft" aria-hidden />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-white">{route.label}</p>
                  <p className="truncate text-xs text-muted-foreground">{route.sublabel}</p>
                </div>
                <CommandShortcut>{route.shortcut}</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>

          {therapies.length > 0 && (
            <>
              <CommandSeparator />
              <CommandGroup heading="Therapy Areas & Conditions">
                {therapies.map((item) => (
                  <CommandItem
                    key={item.id}
                    value={`${item.label} ${item.sublabel ?? ''} ${item.keywords ?? ''}`}
                    onSelect={() => go(item.href)}
                  >
                    <Stethoscope className="size-4 text-cyan-soft" aria-hidden />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-white">{item.label}</p>
                      {item.sublabel && (
                        <p className="truncate text-xs text-muted-foreground">{item.sublabel}</p>
                      )}
                    </div>
                    <CommandShortcut>Therapy</CommandShortcut>
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          )}

          {work.length > 0 && (
            <>
              <CommandSeparator />
              <CommandGroup heading="Work & Example Briefs">
                {work.map((item) => (
                  <CommandItem
                    key={item.id}
                    value={`${item.label} ${item.sublabel ?? ''}`}
                    onSelect={() => go(item.href)}
                  >
                    <Briefcase className="size-4 text-magenta-soft" aria-hidden />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-white">{item.label}</p>
                      {item.sublabel && (
                        <p className="truncate text-xs text-muted-foreground">{item.sublabel}</p>
                      )}
                    </div>
                    <CommandShortcut>Work</CommandShortcut>
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          )}

          {insights.length > 0 && (
            <>
              <CommandSeparator />
              <CommandGroup heading="Insights">
                {insights.map((item) => (
                  <CommandItem
                    key={item.id}
                    value={`${item.label} ${item.sublabel ?? ''}`}
                    onSelect={() => go(item.href)}
                  >
                    <BookOpen className="size-4 text-violet-soft" aria-hidden />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-white">{item.label}</p>
                      {item.sublabel && (
                        <p className="truncate text-xs text-muted-foreground">{item.sublabel}</p>
                      )}
                    </div>
                    <CommandShortcut>Insight</CommandShortcut>
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          )}

          {people.length > 0 && (
            <>
              <CommandSeparator />
              <CommandGroup heading="The Band">
                {people.map((item) => (
                  <CommandItem
                    key={item.id}
                    value={`${item.label} ${item.sublabel ?? ''}`}
                    onSelect={() => go(item.href)}
                  >
                    <Users className="size-4 text-magenta-soft" aria-hidden />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-white">{item.label}</p>
                      {item.sublabel && (
                        <p className="truncate text-xs text-muted-foreground">{item.sublabel}</p>
                      )}
                    </div>
                    <CommandShortcut>Team</CommandShortcut>
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          )}
        </CommandList>
      </CommandDialog>
    </>
  )
}
