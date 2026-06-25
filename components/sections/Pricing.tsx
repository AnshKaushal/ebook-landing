import clsx from "clsx"

import { Button } from "@/components/ui/button"
import { CheckIcon } from "@/components/CheckIcon"
import { Container } from "@/components/Container"
import { GridPattern } from "@/components/GridPattern"
import { SectionHeading } from "@/components/SectionHeading"
import Link from "next/link"

function Plan({
  name,
  description,
  price,
  features,
  href,
  featured = false,
}: {
  name: string
  description: string
  price: string
  features: Array<string>
  href: string
  featured?: boolean
}) {
  return (
    <div
      className={clsx(
        "relative px-4 py-16 sm:rounded-[4rem] sm:px-10 md:py-12 lg:px-12",
        featured && "bg-blue-600 sm:shadow-lg"
      )}
    >
      {featured && (
        <div className="absolute inset-0 [mask-image:linear-gradient(white,transparent)] text-white/10">
          <GridPattern x="50%" y="50%" />
        </div>
      )}
      <div className="relative flex flex-col">
        <h3
          className={clsx(
            "mt-7 text-lg font-semibold tracking-tight",
            featured ? "text-white" : "text-foreground"
          )}
        >
          {name}
        </h3>
        <p
          className={clsx(
            "mt-2 text-lg tracking-tight",
            featured ? "text-white" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
        <p className="font-display order-first flex font-bold">
          <span
            className={clsx(
              "text-[1.75rem]/9",
              featured ? "text-blue-200" : "text-primary"
            )}
          >
            $
          </span>
          <span
            className={clsx(
              "mt-1 ml-1 text-7xl tracking-tight",
              featured ? "text-white" : "text-foreground"
            )}
          >
            {price}
          </span>
        </p>
        <div className="order-last mt-8">
          <ul
            role="list"
            className={clsx(
              "-my-2 divide-y text-base tracking-tight",
              featured
                ? "divide-foreground/20 text-white"
                : "divide-foreground/40 text-foreground"
            )}
          >
            {features.map((feature) => (
              <li key={feature} className="flex py-2">
                <CheckIcon
                  className={clsx(
                    "h-8 w-8 flex-none",
                    featured ? "fill-foreground" : "fill-muted-foreground"
                  )}
                />
                <span className="ml-4">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        <Button
          color={featured ? "white" : "slate"}
          className="mt-8"
          asChild
          aria-label={`Get started with the ${name} plan for $${price}`}
        >
          <Link href={href}>Get started</Link>
        </Button>
      </div>
    </div>
  )
}

export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="scroll-mt-14 pt-16 pb-8 sm:scroll-mt-32 sm:pt-20 sm:pb-10 lg:pt-32 lg:pb-16"
    >
      <Container>
        <SectionHeading number="4" id="pricing-title">
          Pricing
        </SectionHeading>
        <p className="font-display mt-8 text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl">
          Pick your package
        </p>
        <p className="mt-4 max-w-xl text-lg tracking-tight text-muted-foreground">
          “The Wealth & Wellness Code” is available in two different packages so
          you can pick the one that's right for you.
        </p>
      </Container>
      <div className="mx-auto mt-16 max-w-5xl lg:px-6">
        <div className="grid bg-secondary sm:px-6 sm:pb-16 md:grid-cols-2 md:rounded-[6rem] md:px-8 md:pt-16 lg:p-20">
          <Plan
            name="Essential"
            description="Everything you need to start building wealth and health."
            price="15"
            href="#"
            features={[
              "The 240-page ebook",
              "Budget & investment templates",
              "Community access",
            ]}
          />
          <Plan
            featured
            name="Complete"
            description="The all-in-one wealth and wellness resource."
            price="229"
            href="#"
            features={[
              "The 240-page ebook",
              "Budget & investment templates",
              "Over an hour of screencasts",
              "Weekly habit trackers",
              "Private community access",
            ]}
          />
        </div>
      </div>
    </section>
  )
}
