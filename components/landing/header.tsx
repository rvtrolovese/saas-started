import Link from "next/link"

import { Logo } from "@/components/landing/logo"
import { MobileNav } from "@/components/landing/mobile-nav"
import { UserMenu } from "@/components/landing/user-menu"
import { buttonVariants } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/server"

const links = [
  { href: "/#features", label: "Features" },
  { href: "/#pricing", label: "Pricing" },
]

export async function Header() {
  const supabase = await createClient()
  // getUser() checks with the auth server, so a session revoked by /logout
  // shows as logged out even while its cookie is still in the browser.
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-6">
        <Link href="/" className="justify-self-start">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="col-start-3 flex items-center gap-2 justify-self-end">
          {user ? (
            <UserMenu email={user.email ?? ""} />
          ) : (
            <Link href="/login" className={buttonVariants()}>
              Login
            </Link>
          )}
          <MobileNav links={links} />
        </div>
      </div>
    </header>
  )
}
