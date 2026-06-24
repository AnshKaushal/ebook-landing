import { Container } from "@/components/Container"
import {
  Expandable,
  ExpandableButton,
  ExpandableItems,
} from "@/components/Expandable"
import { SectionHeading } from "@/components/SectionHeading"

const tableOfContents = {
  "Getting started": {
    "The AI landscape for developers": 1,
    "Setting up your AI toolchain": 15,
    "Prompt engineering fundamentals": 20,
  },
  Fundamentals: {
    "Context is king": 21,
    "Chunking complex problems": 22,
    "Iterative prompt refinement": 26,
    "Working with legacy code": 31,
    "AI pair programming patterns": 45,
  },
  "Testing & debugging": {
    "AI-assisted test generation": 50,
    "Debugging with AI": 57,
    "Refactoring at scale": 66,
    "Security review automation": 78,
  },
  "Production workflows": {
    "CI/CD with AI code review": 82,
    "Documentation generation": 88,
    "Building internal AI tools": 95,
  },
}

export function TableOfContents() {
  return (
    <section
      id="table-of-contents"
      aria-labelledby="table-of-contents-title"
      className="scroll-mt-14 py-16 sm:scroll-mt-32 sm:py-20 lg:py-32"
    >
      <Container>
        <SectionHeading number="1" id="table-of-contents-title">
          Table of contents
        </SectionHeading>
        <p className="mt-8 font-display text-4xl font-bold tracking-tight text-foreground">
          Get a look at all of the content covered in the book. Everything you
          need to know is inside.
        </p>
        <p className="mt-4 text-lg tracking-tight text-muted-foreground">
          “The AI-Driven Developer” is comprised of 240 tightly edited,
          highly visual pages designed to teach you everything you need to know
          about AI-assisted development with no unnecessary filler.
        </p>
        <Expandable>
          <ol role="list" className="mt-16 space-y-10 sm:space-y-16">
            <ExpandableItems>
              {Object.entries(tableOfContents).map(([title, pages]) => (
                <li key={title}>
                  <h3 className="font-display text-3xl font-bold tracking-tight text-foreground">
                    {title}
                  </h3>
                  <ol
                    role="list"
                    className="mt-8 divide-y divide-primary/20 rounded-2xl! bg-secondary px-6 py-3 text-base tracking-tight sm:px-8 sm:py-7"
                  >
                    {Object.entries(pages).map(([title, pageNumber]) => (
                      <li
                        key={title}
                        className="flex justify-between py-3"
                        aria-label={`${title} on page ${pageNumber}`}
                      >
                        <span
                          className="font-medium text-foreground"
                          aria-hidden="true"
                        >
                          {title}
                        </span>
                        <span
                          className="font-mono text-muted-foreground"
                          aria-hidden="true"
                        >
                          {pageNumber}
                        </span>
                      </li>
                    ))}
                  </ol>
                </li>
              ))}
            </ExpandableItems>
          </ol>
          <ExpandableButton>See more</ExpandableButton>
        </Expandable>
      </Container>
    </section>
  )
}
