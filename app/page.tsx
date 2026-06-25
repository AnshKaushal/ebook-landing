import { Resources } from "@/components/sections/Resources"
import { Hero } from "@/components/sections/Hero"
import { Introduction } from "@/components/sections/Introduction"
import { NavBar } from "@/components/sections/Navbar"
import { Screencasts } from "@/components/sections/Screencasts"
import { TableOfContents } from "@/components/sections/TableOfContents"
import { Testimonial } from "@/components/sections/Testimonial"
import { FreeChapters } from "@/components/sections/FreeChapters"
import { Pricing } from "@/components/sections/Pricing"
import { Testimonials } from "@/components/sections/Testimonials"
import { Author } from "@/components/sections/Author"
import { Footer } from "@/components/sections/Footer"

export default function page() {
  return (
    <div>
      <Hero />
      <Introduction />
      <NavBar />
      <TableOfContents />
      <Testimonial
        id="testimonial-from-tommy-stroman"
        author={{
          name: "Tommy Stroman",
          role: "Software Developer",
          image: "/images/avatars/avatar-1.png",
        }}
      >
        <p>
          “I didn't know a thing about investing or nutrition until I read this
          book. Now I have a clear plan for both. Great resource!”
        </p>
      </Testimonial>
      <Screencasts />
      <Testimonial
        id="testimonial-from-gerardo-stark"
        author={{
          name: "Gerardo Stark",
          role: "Small Business Owner",
          image: "/images/avatars/avatar-2.png",
        }}
      >
        <p>
          “I've tried to get my finances in order and get healthier in the past
          but quickly got overwhelmed and gave up. Now I have systems that run
          on autopilot.”
        </p>
      </Testimonial>
      <Resources />
      <FreeChapters />
      <Pricing />
      <Testimonials />
      <Author />
      <Footer />
    </div>
  )
}
