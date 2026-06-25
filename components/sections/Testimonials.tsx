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
        "Marcus's teaching style is second to none. Everything was easy to follow every step of the way.",
      author: {
        name: "Antonio Littel",
        role: "Frontend Developer",
        image: avatarImage3,
      },
    },
    {
      content:
        "I was skeptical that one book could actually change my financial habits. I was wrong — this is all I needed.",
      author: {
        name: "Lynn Nolan",
        role: "Growth Marketer",
        image: avatarImage4,
      },
    },
    {
      content:
        "I've been a financial advisor for years and still learned tons of new strategies that have improved my own portfolio.",
      author: {
        name: "Krista Prosacco",
        role: "Financial Planner",
        image: avatarImage9,
      },
    },
  ],
  [
    {
      content:
        "I run an ecommerce store and always struggled with balancing work stress and my health. This book gave me a system that actually works.",
      author: {
        name: "Cameron Considine",
        role: "Entrepreneur",
        image: avatarImage7,
      },
    },
    {
      content:
        "The complete package is worth it for the weekly habit tracker videos alone. I've learned so much watching Marcus break down what actually moves the needle.",
      author: {
        name: "Regina Wisoky",
        role: "Wellness Coach",
        image: avatarImage11,
      },
    },
    {
      content:
        "I didn't expect to find so much value in the community but now I'm in there every day picking up tips from other wealth builders.",
      author: {
        name: "Vernon Cummerata",
        role: "Software Engineer",
        image: avatarImage8,
      },
    },
  ],
  [
    {
      content:
        "I couldn't believe how simple Marcus made investing seem. I went from zero knowledge to having a diversified portfolio in two weeks.",
      author: {
        name: "Steven Hackett",
        role: "Teacher",
        image: avatarImage5,
      },
    },
    {
      content:
        "I never thought I would enjoy tracking my finances and health, but the systems in this book make it actually fun and rewarding.",
      author: {
        name: "Carla Schoen",
        role: "Startup Founder",
        image: avatarImage10,
      },
    },
    {
      content:
        "All I can say is wow — this is easily the best wealth and wellness resource I've ever come across.",
      author: {
        name: "Leah Kiehn",
        role: "Creative Director",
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
          I worked with a small group of early access readers to make sure every
          strategy in the book was practical and effective. Here's what they had
          to say.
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
