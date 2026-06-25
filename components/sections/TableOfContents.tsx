import { Container } from "@/components/Container"
import {
  Expandable,
  ExpandableButton,
  ExpandableItems,
} from "@/components/Expandable"
import { SectionHeading } from "@/components/SectionHeading"

const tableOfContents = {
  "The Foundation": {
    "Why money and health are inseparable": 1,
    "The wealth-wellness feedback loop": 12,
    "Setting your financial baseline": 18,
  },
  "Wealth Building": {
    "The 7 streams of income": 23,
    "Investing for beginners": 34,
    "Real estate vs stocks vs alternatives": 41,
    "Tax optimization strategies": 50,
    "Building passive income systems": 58,
  },
  "Health Optimization": {
    "Nutrition fundamentals that stick": 64,
    "Exercise minimalism — maximum results": 72,
    "Sleep optimization protocols": 79,
    "Stress management for high performers": 86,
  },
  "The Integration": {
    "Creating your personal wealth plan": 92,
    "Designing your health routine": 98,
    "Quarterly reviews and habit tracking": 104,
    "Sustaining long-term success": 110,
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
          “The Wealth & Wellness Code” is comprised of 240 tightly edited,
          highly actionable pages designed to teach you everything you need to
          know about building wealth and optimizing health with no unnecessary
          filler.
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
