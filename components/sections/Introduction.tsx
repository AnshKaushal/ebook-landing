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
          “The AI-Driven Developer” is a book and video course that teaches you
          a systematic approach to using AI in programming; no fluff, just
          results.
        </p>
        <p className="mt-4">
          Before I started using AI tools properly, I thought the best way was
          to copy-paste error messages or ask for entire functions. I was barely
          scratching the surface.
        </p>
        <p className="mt-4">
          But it turns out this isn’t how great AI-assisted developers work at
          all.
        </p>
        <p className="mt-4">
          In “The AI-Driven Developer”, you’ll learn the systems experts use to
          get high-quality code from AI models consistently; without
          hallucinations or wasted time.
        </p>
        <ul role="list" className="mt-8 space-y-3">
          {[
            "Crafting precise prompts that produce production-ready code",
            "Using AI for code review, refactoring, and debugging",
            "Building AI-assisted testing strategies that actually work",
            "Identifying when to trust AI output and when to override it",
            "Integrating AI tools into your existing development workflow",
          ].map((feature) => (
            <li key={feature} className="flex">
              <CheckIcon className="h-8 w-8 flex-none fill-cyan-500" />
              <span className="ml-4">{feature}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8">
          By the end of the book, you’ll have all the confidence you need to
          ship better code faster, using AI as your force multiplier.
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
