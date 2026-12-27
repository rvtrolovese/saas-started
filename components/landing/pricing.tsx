import { CheckIcon } from "lucide-react"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "For trying Acme with a small team.",
    features: ["Up to 3 members", "2 active projects", "Shared task lists"],
    cta: "Start free",
    href: "/signup",
    recommended: false,
  },
  {
    name: "Pro",
    price: "$12",
    period: "per member / month",
    description: "For teams running several projects.",
    features: [
      "Unlimited members",
      "Unlimited projects",
      "Timeline view and reports",
      "All integrations",
    ],
    cta: "Get Pro",
    href: "/signup",
    recommended: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "billed yearly",
    description: "For companies with security requirements.",
    features: [
      "Everything in Pro",
      "Single sign-on",
      "Audit log",
      "Priority support",
    ],
    cta: "Contact sales",
    href: "mailto:sales@example.com",
    recommended: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-16 border-t">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <h2 className="text-3xl font-semibold tracking-tight">Pricing</h2>
        <p className="mt-3 text-muted-foreground">
          Start free and upgrade when your team outgrows it.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              className={cn(
                "[--card-spacing:--spacing(6)]",
                tier.recommended && "shadow-lg ring-2 ring-primary"
              )}
            >
              <CardHeader>
                <CardTitle>
                  <h3>{tier.name}</h3>
                </CardTitle>
                <CardDescription>{tier.description}</CardDescription>
                {tier.recommended && (
                  <CardAction className="rounded-full bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">
                    Recommended
                  </CardAction>
                )}
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-6">
                <p className="flex flex-wrap items-baseline gap-x-2">
                  <span className="text-4xl font-semibold tracking-tight">
                    {tier.price}
                  </span>
                  <span className="text-muted-foreground">{tier.period}</span>
                </p>
                <ul className="grid gap-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <CheckIcon className="size-4 shrink-0" aria-hidden />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href={tier.href}
                  className={cn(
                    buttonVariants({
                      variant: tier.recommended ? "default" : "outline",
                      size: "lg",
                    }),
                    "mt-auto"
                  )}
                >
                  {tier.cta}
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
