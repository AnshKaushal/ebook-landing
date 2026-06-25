import Link from "next/link"

import { CheckIcon } from "@/components/CheckIcon"
import { Container } from "@/components/Container"

export function Introduction() {
  return (
    <section
      id="introduction"
      aria-label="Introduction"
      className="pt-20 pb-16 sm:pb-20 md:pt-36 lg:py-32"
    >
      <Container className="text-lg tracking-tight text-foreground/85">
        <p className="font-display text-4xl font-bold tracking-tight text-foreground">
          “The Wealth & Wellness Code” is a book and video course that
          teaches you a proven system for building wealth and optimizing your
          health that anyone can follow.
        </p>
        <p className="mt-4">
          Before I cracked the code on wealth and wellness, I thought financial
          freedom and peak health required some sort of lucky genetics, a high
          income, or hours and hours of grueling effort every single day.
        </p>
        <p className="mt-4">
          But it turns out this isn't how truly wealthy and healthy people
          operate at all.
        </p>
        <p className="mt-4">
          In “The Wealth & Wellness Code”, you'll learn the systems experts
          use to grow their net worth and optimize their vitality, without
          relying on willpower alone.
        </p>
        <ul role="list" className="mt-8 space-y-3">
          {[
            "How to build multiple income streams that work on autopilot",
            "The 80/20 nutrition framework for lifelong vitality",
            "Investment strategies that grow wealth without constant monitoring",
            "Stress-management protocols used by top performers",
            "How to design daily habits that compound into massive results",
          ].map((feature) => (
            <li key={feature} className="flex">
              <CheckIcon className="h-8 w-8 flex-none fill-cyan-500" />
              <span className="ml-4">{feature}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8">
          By the end of the book, you'll have all the tools you need to take
          control of your financial future and transform your health for good.
        </p>
        <p className="mt-10">
          <Link
            href="#free-chapters"
            className="text-base font-medium text-primary hover:text-primary/75"
          >
            Get two free chapters straight to your inbox{" "}
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </p>
      </Container>
    </section>
  )
}
