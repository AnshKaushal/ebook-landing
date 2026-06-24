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
          role: "Front-end developer",
          image: "/images/avatars/avatar-1.png",
        }}
      >
        <p>
          “I didn’t know how to properly use AI tools in my workflow until I
          read this book. Now I ship features twice as fast. Great resource!”
        </p>
      </Testimonial>
      <Screencasts />
      <Testimonial
        id="testimonial-from-gerardo-stark"
        author={{
          name: "Gerardo Stark",
          role: "Senior Developer Advocate",
          image: "/images/avatars/avatar-2.png",
        }}
      >
        <p>
          “I tried using AI for coding in the past but quickly got frustrated
          with bad outputs. Now I know exactly how to prompt for quality
          results.”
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
