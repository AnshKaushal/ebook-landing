import Image from "next/image"

import { Container } from "@/components/Container"
import { SectionHeading } from "@/components/SectionHeading"

const videos = [
  {
    title: "Building your first income stream",
    description:
      "Learn how to identify and launch your first side income stream in under a week.",
    image: "/images/screencasts/setup.svg",
    runtime: { minutes: 16, seconds: 54 },
  },
  {
    title: "Creating a meal prep system",
    description:
      "Design a weekly meal prep routine that saves time and keeps your nutrition on track.",
    image: "/images/screencasts/grids.svg",
    runtime: { minutes: 9, seconds: 12 },
  },
  {
    title: "Setting up automated investments",
    description:
      "Automate your investing so your money grows while you sleep with zero effort.",
    image: "/images/screencasts/strokes.svg",
    runtime: { minutes: 23, seconds: 25 },
  },
  {
    title: "Morning routine for peak performance",
    description:
      "Design a morning routine that primes you mentally and physically for a productive day.",
    image: "/images/screencasts/duotone.svg",
    runtime: { minutes: 28, seconds: 44 },
  },
]

function PlayIcon(props: React.ComponentPropsWithoutRef<"svg">) {
  return (
    <svg
      aria-hidden="true"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 16 16"
      {...props}
    >
      <path d="M6.75 10.25v-4.5L10.25 8l-3.5 2.25Z" />
      <circle cx="8" cy="8" r="6.25" fill="none" />
    </svg>
  )
}

export function Screencasts() {
  return (
    <section
      id="screencasts"
      aria-labelledby="screencasts-title"
      className="scroll-mt-14 py-16 sm:scroll-mt-32 sm:py-20 lg:py-32"
    >
      <Container>
        <SectionHeading number="2" id="screencasts-title">
          Screencasts
        </SectionHeading>
        <p className="font-display mt-8 text-4xl font-bold tracking-tight text-foreground">
          Over an hour of high quality, step-by-step video content to accelerate
          your wealth and health journey.
        </p>
        <p className="mt-4 text-lg tracking-tight text-muted-foreground">
           Watch practical walkthroughs that take you from theory to real-world
           action, so you can start seeing results in your bank account and your
           body in just over an hour.
        </p>
      </Container>
      <Container size="lg" className="mt-16">
        <ol
          role="list"
          className="grid grid-cols-1 gap-x-8 gap-y-10 [counter-reset:video] sm:grid-cols-2 lg:grid-cols-4"
        >
          {videos.map((video) => (
            <li key={video.title} className="[counter-increment:video]">
              <div
                className="relative flex h-44 items-center justify-center rounded-2xl px-6 shadow-lg"
                style={{
                  backgroundImage:
                    "conic-gradient(from -49.8deg at 50% 50%, #7331FF 0deg, #00A3FF 59.07deg, #4E51FF 185.61deg, #39DBFF 284.23deg, #B84FF1 329.41deg, #7331FF 360deg)",
                }}
              >
                <div className="flex overflow-hidden rounded-sm shadow-sm">
                  <Image
                    src={video.image}
                    alt={video.description}
                    unoptimized
                    width={1920}
                    height={1080}
                  />
                </div>
                <div className="absolute bottom-2 left-2 flex items-center rounded-lg bg-black/30 px-1.5 py-0.5 text-sm text-foreground [@supports(backdrop-filter:blur(0))]:bg-white/10 [@supports(backdrop-filter:blur(0))]:backdrop-blur-sm">
                  <PlayIcon className="h-4 w-4 fill-current stroke-current" />
                  <time
                    dateTime={`${video.runtime.minutes}m ${video.runtime.seconds}s`}
                    className="ml-2"
                  >
                    {`${video.runtime.minutes}:${video.runtime.seconds
                      .toString()
                      .padStart(2, "0")}`}
                  </time>
                </div>
              </div>
              <h3 className="mt-8 text-base font-medium tracking-tight text-foreground before:mb-2 before:block before:font-mono before:text-sm before:text-muted-foreground before:content-[counter(video,decimal-leading-zero)]">
                {video.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {video.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
