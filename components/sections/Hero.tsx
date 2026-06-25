import Image from "next/image"
import { GridPattern } from "@/components/GridPattern"
import { StarRating } from "@/components/StarRating"
import { Button } from "../ui/button"
import Link from "next/link"

function Testimonial() {
  return (
    <figure className="relative mx-auto max-w-md text-center lg:mx-0 lg:text-left">
      <div className="flex justify-center text-primary lg:justify-start">
        <StarRating />
      </div>
      <blockquote className="mt-2">
        <p className="font-display text-xl font-medium text-foreground">
          “This book completely changed how I think about money and health.
          I wish I had read it years ago.”
        </p>
      </blockquote>
      <figcaption className="mt-2 text-sm text-primary">
        <strong className="font-semibold text-primary before:content-['—_']">
          Sarah Mitchell
        </strong>
        , Financial Coach
      </figcaption>
    </figure>
  )
}

export function Hero() {
  return (
    <header className="overflow-hidden bg-background lg:bg-transparent lg:px-5">
      <div className="mx-auto grid max-w-6xl grid-cols-1 grid-rows-[auto_1fr] gap-y-16 pt-16 md:pt-20 lg:grid-cols-12 lg:gap-y-20 lg:px-3 lg:pt-20 lg:pb-36 xl:py-32">
        <div className="relative flex items-end lg:col-span-5 lg:row-span-2">
          <div className="absolute -top-20 right-1/2 -bottom-12 left-0 z-10 rounded-br-[5rem] bg-foreground text-background/20 md:bottom-8 lg:-inset-y-32 lg:right-full lg:left-[-100vw] lg:-mr-40">
            <GridPattern
              x="100%"
              y="100%"
              patternTransform="translate(112 64)"
            />
          </div>
          <div className="relative z-10 mx-auto flex w-64 rounded-xl bg-transparent shadow-xl md:w-80 lg:w-auto">
            <Image
              className="w-full"
              width={1080}
              height={1920}
              src="/images/cover.png"
              alt="Book Cover"
              priority
            />
          </div>
        </div>
        <div className="relative px-4 sm:px-6 lg:col-span-7 lg:pr-0 lg:pb-14 lg:pl-16 xl:pl-20">
          <div className="hidden lg:absolute lg:-top-32 lg:right-[-100vw] lg:bottom-0 lg:left-[-100vw] lg:block bg-transparent lg:bg-secondary" />
          <Testimonial />
        </div>
        <div className="bg-transparent pt-16 lg:col-span-7 lg:pt-0 lg:pl-16 xl:pl-20">
          <div className="mx-auto px-4 sm:px-6 md:max-w-2xl md:px-4 lg:px-0">
            <h1 className="font-display text-5xl font-extrabold text-foreground sm:text-6xl">
              Master your money, transform your health.
            </h1>
            <p className="mt-4 text-3xl text-muted-foreground">
              A step-by-step system to build lasting wealth and optimize your
              health without sacrificing one for the other.
            </p>
            <div className="mt-8 flex gap-4">
              <Button asChild>
                <Link href="#free-chapters">Get sample chapter</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="#pricing">Buy book</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
