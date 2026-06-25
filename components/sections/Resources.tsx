import Image from "next/image"

import { Container } from "@/components/Container"
import { SectionHeading } from "@/components/SectionHeading"
import abstractBackgroundImage from "@/public/images/resources/abstract-background.png"
import discordImage from "@/public/images/resources/discord.svg"
import figmaImage from "@/public/images/resources/figma.svg"
import videoPlayerImage from "@/public/images/resources/video-player.svg"

const resources = [
  {
    title: "Budget & investment templates",
    description:
      "Ready-to-use spreadsheets for budgeting, tracking net worth, and managing your investment portfolio.",
    image: function FigmaImage() {
      return (
        <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(#2C313D_35%,#000)]">
          <Image src={figmaImage} alt="" unoptimized />
        </div>
      )
    },
  },
  {
    title: "Weekly habit trackers",
    description:
      "Weekly videos where we break down the habits that drive wealth and health, and show you how to build them.",
    image: function VideoPlayerImage() {
      return (
        <div className="absolute inset-0 flex items-center justify-center">
          <Image
            className="absolute inset-0 h-full w-full object-cover"
            src={abstractBackgroundImage}
            alt=""
            sizes="(min-width: 1280px) 21rem, (min-width: 1024px) 33vw, (min-width: 768px) 19rem, (min-width: 640px) 50vw, 100vw"
          />
          <Image
            className="relative"
            src={videoPlayerImage}
            alt=""
            unoptimized
          />
        </div>
      )
    },
  },
  {
    title: "Community of wealth builders",
    description:
      "A private Discord server where you can get accountability, share wins, and learn from others on the same journey.",
    image: function DiscordImage() {
      return (
        <div className="absolute inset-0 flex items-center justify-center bg-[#6366F1]">
          <Image src={discordImage} alt="" unoptimized />
        </div>
      )
    },
  },
]

export function Resources() {
  return (
    <section
      id="resources"
      aria-labelledby="resources-title"
      className="scroll-mt-14 py-16 sm:scroll-mt-32 sm:py-20 lg:py-32"
    >
      <Container>
        <SectionHeading number="3" id="resources-title">
          Resources
        </SectionHeading>
        <p className="font-display mt-8 text-4xl font-bold tracking-tight text-foreground">
          Tools and resources you can use to get started faster and accelerate
          your progress.
        </p>
        <p className="mt-4 text-lg tracking-tight text-muted-foreground">
          Budget templates, weekly habit trackers, and a community of fellow
          wealth-builders where you can ask questions, get accountability, and
          accelerate your progress.
        </p>
      </Container>
      <Container size="lg" className="mt-16">
        <ol
          role="list"
          className="-mx-3 grid grid-cols-1 gap-y-10 lg:grid-cols-3 lg:text-center xl:-mx-12 xl:divide-x xl:divide-muted-foreground/20"
        >
          {resources.map((resource) => (
            <li
              key={resource.title}
              className="grid auto-rows-min grid-cols-1 items-center gap-8 px-3 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-1 xl:px-12"
            >
              <div className="relative h-48 overflow-hidden rounded-2xl shadow-lg sm:h-60 lg:h-40">
                <resource.image />
              </div>
              <div>
                <h3 className="text-base font-medium tracking-tight text-foreground">
                  {resource.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {resource.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
