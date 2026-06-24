import Image, { type ImageProps } from "next/image"

import { Container } from "@/components/Container"
import { GridPattern } from "@/components/GridPattern"
import { StarRating } from "@/components/StarRating"

export function Testimonial({
  id,
  author,
  children,
}: {
  id: string
  author: { name: string; role: string; image: ImageProps["src"] }
  children: React.ReactNode
}) {
  return (
    <aside
      id={id}
      aria-label={`Testimonial from ${author.name}`}
      className="relative bg-background border-y border-foreground/25 py-16 sm:py-32"
    >
      <div className="text-foreground/25">
        <GridPattern x="50%" patternTransform="translate(0 80)" />
      </div>
      <Container size="xs" className="relative">
        <figure>
          <div className="flex text-primary sm:justify-center">
            <StarRating />
          </div>
          <blockquote className="mt-10 font-display text-4xl font-medium tracking-tight text-foreground sm:text-center">
            {children}
          </blockquote>
          <figcaption className="mt-10 flex items-center sm:justify-center">
            <div className="overflow-hidden rounded-full bg-background">
              <Image
                className="h-12 w-12 object-cover"
                src={author.image}
                alt=""
                width={48}
                height={48}
              />
            </div>
            <div className="ml-4">
              <div className="text-base/6 font-medium tracking-tight text-foreground">
                {author.name}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {author.role}
              </div>
            </div>
          </figcaption>
        </figure>
      </Container>
    </aside>
  )
}
