'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, MenuIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { CommandFinder, type FinderItem } from './command-finder'
import { mainNav } from './nav'

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader({
  finderItems = [],
  offices = ['London', 'Bournemouth', 'Copenhagen'],
}: {
  finderItems?: FinderItem[]
  offices?: string[]
}) {
  const pathname = usePathname()
  const previousPathname = useRef(pathname)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useLayoutEffect(() => {
    if (previousPathname.current === pathname) return
    previousPathname.current = pathname

    const frame = window.requestAnimationFrame(() => {
      if (!window.location.hash) window.scrollTo({ top: 0, behavior: 'instant' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    const first = window.requestAnimationFrame(onScroll)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.cancelAnimationFrame(first)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <header
      data-scrolled={scrolled ? 'true' : 'false'}
      className="site-header sticky top-0 z-40 transition-[background-color,box-shadow,border-color,backdrop-filter] duration-300"
    >
      <div className="wrap flex h-[calc(var(--site-header-height)-1px)] items-center justify-between gap-4">
        <Link href="/" className="shrink-0" aria-label="BOOM! Healthcare Communications home">
          <Image
            src="/images/boom-logo.png"
            alt="BOOM! Healthcare Communications"
            width={640}
            height={338}
            priority
            className="site-header__logo-dark h-auto w-[114px] sm:w-[126px]"
          />
          <Image
            src="/images/boom-logo-reversed.png"
            alt="BOOM! Healthcare Communications"
            width={640}
            height={338}
            priority
            className="site-header__logo-light h-auto w-[114px] sm:w-[126px]"
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-[clamp(14px,1.8vw,28px)] text-[15px] font-semibold lg:flex">
          {mainNav.map((item) => {
            const active = isActive(pathname, item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'site-header__link relative whitespace-nowrap py-2 text-ink transition-colors hover:text-magenta-dark',
                  active && 'after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-magenta',
                )}
              >
                {item.label}
              </Link>
            )
          })}

          <CommandFinder items={finderItems} />

          <Button
            asChild
            variant="brand"
            size="lg"
            className="site-header__cta h-10 px-5 text-[14px] font-bold"
          >
            <Link href="/contact" aria-current={isActive(pathname, '/contact') ? 'page' : undefined}>
              Bring a brief
            </Link>
          </Button>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <CommandFinder items={finderItems} compact />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon-lg"
                className="site-header__menu-btn size-10 rounded-full"
                aria-label="Open navigation"
              >
                <MenuIcon />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              data-surface="night"
              className="surface-grain w-[min(90vw,390px)] overflow-y-auto overscroll-contain border-l border-white/12 bg-night p-0 text-white"
            >
              <SheetHeader className="border-b border-white/10 px-6 pt-6 pb-5">
                <SheetTitle className="sr-only">Navigation</SheetTitle>
                <Image
                  src="/images/boom-logo-reversed.png"
                  alt="BOOM! Healthcare Communications"
                  width={640}
                  height={338}
                  className="h-auto w-[116px]"
                />
                <p className="mt-2 font-mono text-[11px] tracking-[0.16em] text-magenta-soft uppercase">
                  Backstage Navigation
                </p>
              </SheetHeader>

              <nav aria-label="Mobile navigation" className="flex flex-1 flex-col justify-between px-6 py-6">
                <ul className="divide-y divide-white/10">
                  {mainNav.map((item, idx) => {
                    const active = isActive(pathname, item.href)
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? 'page' : undefined}
                          className={cn(
                            'group flex items-baseline gap-3.5 py-4 font-display text-2xl font-bold tracking-tight transition-colors',
                            active ? 'text-magenta-soft' : 'text-white hover:text-magenta-soft',
                          )}
                        >
                          <span className="font-mono text-xs font-semibold text-white/45 tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{item.label}</span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>

                <div className="mt-8 space-y-5 border-t border-white/10 pt-6">
                  <p className="font-mono text-xs tracking-[0.14em] text-white/60 uppercase">
                    {offices.join(' · ')}
                  </p>
                  <Button asChild variant="magenta" size="xl" className="w-full">
                    <Link href="/contact" onClick={() => setOpen(false)}>
                      Bring us a brief <ArrowRight aria-hidden />
                    </Link>
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
