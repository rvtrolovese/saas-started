import {
  BellIcon,
  CalendarIcon,
  ChartColumnIcon,
  ListChecksIcon,
  PlugIcon,
  UsersIcon,
} from "lucide-react"

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const features = [
  {
    icon: ListChecksIcon,
    title: "Shared task lists",
    description: "Every task has an owner, a due date, and a clear status.",
  },
  {
    icon: CalendarIcon,
    title: "Timeline view",
    description: "Lay the same tasks out by date to spot clashes early.",
  },
  {
    icon: UsersIcon,
    title: "Team spaces",
    description: "Give each team its own space and choose who can see it.",
  },
  {
    icon: BellIcon,
    title: "Focused notifications",
    description: "Hear about the work assigned to you and mute the rest.",
  },
  {
    icon: ChartColumnIcon,
    title: "Progress reports",
    description: "See what was finished this week and what slipped.",
  },
  {
    icon: PlugIcon,
    title: "Integrations",
    description: "Link tasks to the chat, code, and file tools you use.",
  },
]

export function Features() {
  return (
    <section id="features" className="scroll-mt-16 border-t bg-muted/40">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <h2 className="max-w-xl text-3xl font-semibold tracking-tight text-balance">
          Everything a project needs, in one place
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title} className="[--card-spacing:--spacing(6)]">
              <CardHeader>
                <Icon className="mb-3 size-5" aria-hidden />
                <CardTitle>
                  <h3>{title}</h3>
                </CardTitle>
                <CardDescription>{description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
