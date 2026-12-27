import Link from "next/link"

import { Logo } from "@/components/landing/logo"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function AuthCard({
  title,
  description,
  footer,
  children,
}: {
  title: string
  description: string
  footer?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted/40 p-6">
      <Link href="/">
        <Logo />
      </Link>
      <Card className="w-full max-w-sm [--card-spacing:--spacing(6)]">
        <CardHeader>
          <CardTitle className="text-xl">
            <h1>{title}</h1>
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        {children && <CardContent>{children}</CardContent>}
      </Card>
      {footer && <p className="text-sm text-muted-foreground">{footer}</p>}
    </main>
  )
}

export function FormError({ children }: { children?: React.ReactNode }) {
  if (!children) return null

  return (
    <p role="alert" className="text-sm text-destructive">
      {children}
    </p>
  )
}
