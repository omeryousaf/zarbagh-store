import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { ORCHARD_INTRO, STORY_GOLDEN_GARDEN } from "@/lib/artwork";

const BELIEFS = [
  {
    title: "Grown with patience",
    body: "Fruit ripens on the tree, in its own time.",
  },
  {
    title: "Graded with care",
    body: "Every box is sorted by size and counted.",
  },
  {
    title: "Gifted beautifully",
    body: "Packed to protect, and proud to be given.",
  },
] as const;

const GRADES = [
  { grade: "Large", count: "36 / 48" },
  { grade: "Medium", count: "54 / 66" },
  { grade: "Small", count: "72 / 84" },
] as const;

const PACKS = [
  { size: "5 kg", use: "Retail and smaller orders" },
  { size: "10 kg", use: "Wholesale and commercial" },
  { size: "Bulk", use: "Wooden or corrugated crates" },
] as const;

const MARKETS = [
  {
    title: "Wholesale",
    body: "Fresh fruit markets and commercial distributors.",
  },
  {
    title: "Retail",
    body: "Grocery stores and farm stands.",
  },
  {
    title: "Direct orders",
    body: "Family boxes, seasonal crates.",
  },
  {
    title: "Corporate gifting",
    body: "Seasonal boxes for teams and occasions.",
  },
] as const;

export function StoryPage() {
  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader />

      <main className="flex flex-1 flex-col">
        <section className="relative isolate h-56 overflow-hidden sm:h-72 lg:h-80">
          <img
            src={ORCHARD_INTRO.src}
            alt={ORCHARD_INTRO.alt}
            width={ORCHARD_INTRO.width}
            height={ORCHARD_INTRO.height}
            decoding="async"
            className="absolute inset-0 size-full object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-orchard/55"
          />
          <div className="relative z-10 flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
            <h1 className="font-display text-3xl font-semibold tracking-[0.18em] text-white uppercase sm:text-5xl">
              Our Story
            </h1>
            <p className="text-[0.7rem] font-medium tracking-[0.22em] text-white/90 uppercase sm:text-xs">
              Zar means gold. Bagh means garden.
            </p>
          </div>
        </section>

        <section className="bg-paper">
          <div className="mx-auto grid w-full max-w-5xl gap-10 px-6 py-12 sm:px-8 sm:py-16 lg:grid-cols-2 lg:items-center lg:gap-14">
            <div className="flex flex-col gap-4">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-balance text-orchard sm:text-4xl">
                A golden garden in Bhalwal
              </h2>
              <p className="text-base leading-7 text-muted-foreground">
                Zarbagh, a story rooted in Bhalwal, Punjab, where fertile soil,
                abundant sunshine and generations of agricultural knowledge come
                together to produce some of Punjab&apos;s finest citrus.
              </p>
              <p className="text-base leading-7 text-muted-foreground">
                Since 1980, Zarbagh has carried a simple belief: good fruit
                begins with good farming. Today, that heritage is backed by over
                15 years of commercial horticulture experience. We grow, harvest
                and grade our fruit with care for wholesale, retail and direct
                markets.
              </p>
              <p className="text-base leading-7 text-muted-foreground">
                From orchard to box, every stage is handled with care because
                quality should be visible in the fruit before it reaches you.
              </p>
            </div>
            <img
              src={STORY_GOLDEN_GARDEN.src}
              alt={STORY_GOLDEN_GARDEN.alt}
              width={STORY_GOLDEN_GARDEN.width}
              height={STORY_GOLDEN_GARDEN.height}
              decoding="async"
              className="aspect-square h-auto w-full rounded-xl object-cover"
            />
          </div>
        </section>

        <section className="bg-background">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-12 sm:px-8 sm:py-16">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-orchard">
              What We Believe
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {BELIEFS.map((item) => (
                <article
                  key={item.title}
                  className="flex flex-col gap-2 rounded-xl bg-paper p-6"
                >
                  <h3 className="font-display text-xl font-semibold tracking-tight text-orchard">
                    {item.title}
                  </h3>
                  <p className="text-base leading-7 text-muted-foreground">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-paper">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-12 sm:px-8 sm:py-16">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-orchard">
              Sizes &amp; packaging
            </h2>
            <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">
                  Fruit count by grade
                </caption>
                <thead>
                  <tr className="border-b border-border/80">
                    <th
                      scope="col"
                      className="py-3 pr-4 text-[0.7rem] font-medium tracking-[0.28em] text-leaf uppercase"
                    >
                      Grade
                    </th>
                    <th
                      scope="col"
                      className="py-3 text-[0.7rem] font-medium tracking-[0.28em] text-leaf uppercase"
                    >
                      Fruit count
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {GRADES.map((row) => (
                    <tr key={row.grade} className="border-b border-border/60">
                      <th
                        scope="row"
                        className="py-3 pr-4 font-display text-lg font-semibold text-orchard"
                      >
                        {row.grade}
                      </th>
                      <td className="py-3 text-base text-muted-foreground">
                        {row.count}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <ul className="flex flex-col gap-6">
                {PACKS.map((pack) => (
                  <li key={pack.size} className="flex flex-col gap-1">
                    <p className="font-display text-xl font-semibold tracking-tight text-orchard">
                      {pack.size}
                    </p>
                    <p className="text-base leading-7 text-muted-foreground">
                      {pack.use}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-base leading-7 text-muted-foreground">
              Our 5 kg and 10 kg corrugated boxes are waxed to international
              standards for longer shelf life, protecting the fruit in storage
              and on the road.
            </p>
          </div>
        </section>

        <section className="bg-background">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-12 sm:px-8 sm:py-16">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-orchard">
              From our orchard to your market
            </h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {MARKETS.map((item) => (
                <article key={item.title} className="flex flex-col gap-2">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-orchard">
                    {item.title}
                  </h3>
                  <p className="text-base leading-7 text-muted-foreground">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-base leading-7 text-muted-foreground">
                Wholesale and bulk enquiries.
              </p>
              <Button size="lg" className="w-full sm:w-fit" asChild>
                <Link href="/contact?enquiry=bulk">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
