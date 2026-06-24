import Image, { type ImageProps } from "next/image"
import clsx from "clsx"

import { Container } from "@/components/Container"
import {
  Expandable,
  ExpandableButton,
  ExpandableItems,
} from "@/components/Expandable"
import avatarImage3 from "@/public/images/avatars/avatar-3.png"
import avatarImage4 from "@/public/images/avatars/avatar-4.png"
import avatarImage5 from "@/public/images/avatars/avatar-5.png"
import avatarImage6 from "@/public/images/avatars/avatar-6.png"
import avatarImage7 from "@/public/images/avatars/avatar-7.png"
import avatarImage8 from "@/public/images/avatars/avatar-8.png"
import avatarImage9 from "@/public/images/avatars/avatar-9.png"
import avatarImage10 from "@/public/images/avatars/avatar-10.png"
import avatarImage11 from "@/public/images/avatars/avatar-11.png"

const testimonials = [
  [
    {
      content:
        "This book completely changed how I approach coding. I used to fight with AI tools, now I treat them like a senior dev pair programming with me.",
      author: {
        name: "Antonio Littel",
        role: "Frontend Developer",
        image: avatarImage3,
      },
    },
    {
      content:
        "I was skeptical that AI could actually help me write better code. After reading this book, I can't imagine going back to working without it.",
      author: {
        name: "Lynn Nolan",
        role: "Engineering Manager",
        image: avatarImage4,
      },
    },
    {
      content:
        "I've been in software for over a decade and still picked up techniques that made me noticeably more productive within the first week.",
      author: {
        name: "Krista Prosacco",
        role: "Staff Engineer",
        image: avatarImage9,
      },
    },
  ],
  [
    {
      content:
        "The prompt engineering framework alone is worth the price of the book. I'm getting way better results from Copilot and Claude in half the time.",
      author: {
        name: "Cameron Considine",
        role: "Full-Stack Developer",
        image: avatarImage7,
      },
    },
    {
      content:
        "The complete package is worth it for the screencasts alone. Watching someone refactor real code with AI is way more valuable than abstract theory.",
      author: {
        name: "Regina Wisoky",
        role: "Backend Developer",
        image: avatarImage11,
      },
    },
    {
      content:
        "The community Discord is gold. I've already discovered a dozen new prompting strategies just by lurking for a week.",
      author: {
        name: "Vernon Cummerata",
        role: "DevOps Engineer",
        image: avatarImage8,
      },
    },
  ],
  [
    {
      content:
        "I used to spend hours writing boilerplate tests. Now I generate them in seconds and spend my time on the actual interesting logic.",
      author: {
        name: "Steven Hackett",
        role: "Bootcamp Instructor",
        image: avatarImage5,
      },
    },
    {
      content:
        "I never thought AI would make me a better architect, but learning how to use it for system design discussions has been a game changer.",
      author: {
        name: "Carla Schoen",
        role: "Startup CTO",
        image: avatarImage10,
      },
    },
    {
      content:
        "Easily the most practical programming book I've read in years. No fluff; just actionable techniques that work today.",
      author: {
        name: "Leah Kiehn",
        role: "Software Consultant",
        image: avatarImage6,
      },
    },
  ],
]

function Testimonial({
  author,
  children,
}: {
  author: { name: string; role: string; image: ImageProps["src"] }
  children: React.ReactNode
}) {
  return (
    <figure className="rounded-4xl p-8 shadow-md ring-1 ring-foreground/15">
      <blockquote>
        <p className="text-lg tracking-tight text-foreground before:content-['“'] after:content-['”']">
          {children}
        </p>
      </blockquote>
      <figcaption className="mt-6 flex items-center">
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
  )
}

export function Testimonials() {
  return (
    <section className="py-8 sm:py-10 lg:py-16">
      <Container className="text-center">
        <h2 className="font-display text-4xl font-bold tracking-tight text-foreground">
          What early readers are saying...
        </h2>
        <p className="mt-4 text-lg tracking-tight text-muted-foreground">
          I worked with a small group of early access readers to make sure all
          of the content in the book was exactly what they needed. Here's what
          they had to say about the finished product.
        </p>
      </Container>
      <Expandable className="group mt-16">
        <ul
          role="list"
          className="mx-auto grid max-w-2xl grid-cols-1 gap-8 px-4 lg:max-w-7xl lg:grid-cols-3 lg:px-8"
        >
          {testimonials
            .map((column) => column[0])
            .map((testimonial, testimonialIndex) => (
              <li key={testimonialIndex} className="lg:hidden">
                <Testimonial author={testimonial.author}>
                  {testimonial.content}
                </Testimonial>
              </li>
            ))}
          {testimonials.map((column, columnIndex) => (
            <li
              key={columnIndex}
              className="hidden group-data-expanded:list-item lg:list-item"
            >
              <ul role="list">
                <ExpandableItems>
                  {column.map((testimonial, testimonialIndex) => (
                    <li
                      key={testimonialIndex}
                      className={clsx(
                        testimonialIndex === 0 && "hidden lg:list-item",
                        testimonialIndex === 1 && "lg:mt-8",
                        testimonialIndex > 1 && "mt-8"
                      )}
                    >
                      <Testimonial author={testimonial.author}>
                        {testimonial.content}
                      </Testimonial>
                    </li>
                  ))}
                </ExpandableItems>
              </ul>
            </li>
          ))}
        </ul>
        <ExpandableButton>Read more testimonials</ExpandableButton>
      </Expandable>
    </section>
  )
}
