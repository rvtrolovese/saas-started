import { CircleCheckIcon, CircleDashedIcon, CircleIcon } from "lucide-react"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const tasks = [
  { title: "Finalize launch checklist", due: "Mon", status: "done" },
  { title: "Review onboarding copy", due: "Tue", status: "done" },
  { title: "Connect billing", due: "Wed", status: "active" },
  { title: "Invite beta customers", due: "Thu", status: "todo" },
  { title: "Publish release notes", due: "Fri", status: "todo" },
]

const statusIcons = {
  done: CircleCheckIcon,
  active: CircleDashedIcon,
  todo: CircleIcon,
}

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
      <div className="flex flex-col items-start gap-6">
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          Create your own AI videos for social media
        </h1>
        <p className="max-w-md text-lg text-pretty text-muted-foreground">
          Acme gives your team one shared list of what&apos;s happening, who has
          it, and when it&apos;s due.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/signup"
            className={cn(buttonVariants({ size: "lg" }), "h-11 px-5")}
          >
            Get started free
          </Link>
          <Link
            href="/#pricing"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 px-5"
            )}
          >
            See pricing
          </Link>
        </div>
      </div>

      <div
        role="img"
        aria-label="An Acme project showing five launch tasks, two of them done"
        className="rounded-3xl bg-muted p-6 sm:p-10"
      >
        <div className="overflow-hidden rounded-xl border bg-card shadow-xl">
          <div className="flex items-baseline justify-between border-b px-5 py-4">
            <span className="font-medium">Spring launch</span>
            <span className="text-sm text-muted-foreground">2 of 5 done</span>
          </div>
          <ul className="divide-y">
            {tasks.map((task) => {
              const Icon = statusIcons[task.status as keyof typeof statusIcons]
              return (
                <li
                  key={task.title}
                  className={cn(
                    "flex items-center gap-3 px-5 py-3.5 text-sm",
                    task.status === "active" && "bg-muted/60 font-medium",
                    task.status === "done" && "text-muted-foreground"
                  )}
                >
                  <Icon className="size-4 shrink-0" />
                  <span className="flex-1">{task.title}</span>
                  <span className="text-muted-foreground">{task.due}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
