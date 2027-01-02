import { BlogPostCard } from '@/components/shared/BlogPostCard'
// import { BadgeLinks } from '@/components/landing/BadgeLinks'
import { CompetitorTable } from '@/components/landing/CompetitorTable'
import { DiscoveryLearnMoreButton } from '@/components/landing/DiscoveryLearnMoreButton'
import { FAQSection } from '@/components/shared/FAQSection'
import { LandingCTA } from '@/components/landing/LandingCTA'
import { ShinyBrandline } from '@/components/landing/ShinyBrandline'
import { ShinyText } from '@/components/landing/ShinyText'
import { StaticGridBackground } from '@/components/landing/StaticGridBackground'
import { WhySection } from '@/components/landing/WhySection'
import { SiteFooter } from '@/components/shared/SiteFooter'
import { OnceScanPrice } from '@/components/shared/OnceScanPrice'
import { ProTierBadge } from '@/components/shared/ProTierBadge'
import { getDiscountStatus } from '@/lib/config/discount'
import { PRO_DISCOUNT_PRICES, PRO_FULL_PRICES } from '@/lib/config/pricing'
import dynamic from 'next/dynamic'

const FeatureCard = dynamic(() =>
  import('@/components/landing/FeatureCard').then((m) => ({ default: m.FeatureCard })),
)
const ScreenshotsShowcase = dynamic(() =>
  import('@/components/landing/ScreenshotsShowcase').then((m) => ({
    default: m.ScreenshotsShowcase,
  })),
)
const TierCard = dynamic(() =>
  import('@/components/landing/TierCard').then((m) => ({ default: m.TierCard })),
)
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { getHomepageBlogPosts } from '@/lib/config/blog'
import { featuredFaqItems } from '@/lib/config/faq'
import { getEnabledFeaturesByTier } from '@/lib/config/features'
import { GITHUB_URL } from '@/lib/config/urls'
import { Github, Lock, ShieldCheck, User } from 'lucide-react'
import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/utils/metadata'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = buildMetadata({
  title: 'Suprascribe - Free Subscription Tracker & Manager',
  // Leads with the brand, so the og:title suffix would only repeat it.
  absoluteTitle: 'Suprascribe - Free Subscription Tracker & Manager',
  description:
    'Stop losing money on forgotten subscriptions. Suprascribe auto-scans Gmail, Outlook & iCloud to find every recurring payment. Free forever.',
  path: '',
})

const homepageFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: featuredFaqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
}

export default function Home() {
  const basicFeatures = getEnabledFeaturesByTier('basic')
  const proFeatures = getEnabledFeaturesByTier('pro')
  const guidePosts = getHomepageBlogPosts()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homepageFaqJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <div className="flex flex-col px-4 md:px-8">
        {/* Hero Section */}
        <section className="relative container mx-auto flex flex-col items-start justify-start gap-3 sm:gap-4 md:gap-6 text-center py-16 md:py-52">
          <StaticGridBackground />

          <div className="z-10 w-full flex justify-center">
            <Link
              href="/"
              className="flex flex-col items-center hover:opacity-80 transition-opacity"
            >
              <Image
                src="/logo.jpg"
                alt="Suprascribe Logo"
                width={42}
                height={42}
                className="rounded-lg"
                priority
              />
            </Link>
          </div>

          <h1 className="max-w-5xl font-bold block tracking-tighter text-5xl md:text-6xl lg:text-7xl text-muted-foreground z-20 mx-auto">
            You Are Losing Money
          </h1>

          <div className="flex flex-col gap-4 z-10 mx-auto">
            <p className="max-w-[870px] text-base sm:text-lg md:text-xl text-muted-foreground px-2">
              Suprascribe is a subscription tracker that{' '}
              <ShinyText
                text="automatically finds all your subscriptions"
                speed={3}
                className="[--shiny-text-color:#737373] dark:[--shiny-text-color:#B6B6B6]"
                shineColor="#ffffff"
              />{' '}
              through your inbox and then helps you audit, manage, cancel, group them in less than a
              minute.{' '}
              <Link
                href="#pricing"
                className="hover:underline underline-offset-4 hover:text-foreground transition-colors"
              >
                Fully-featured
              </Link>
              ,{' '}
              <Link
                href="/safety"
                className="hover:underline underline-offset-4 hover:text-foreground transition-colors"
              >
                private
              </Link>
              ,{' '}
              <Link
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline underline-offset-4 hover:text-foreground transition-colors"
              >
                open source
              </Link>
              ,{' '}
              <Link
                href="#pricing"
                className="hover:underline underline-offset-4 hover:text-foreground transition-colors"
              >
                one-time upgrade
              </Link>{' '}
              - not another subscription.
            </p>

            <p className="text-muted-foreground"></p>
            <div className="mt-16 flex flex-col-reverse sm:flex-row items-center justify-center gap-2 sm:gap-4">
              <LandingCTA />
            </div>
          </div>
        </section>

        <Separator className="data-[orientation=horizontal]:w-[50vw] mx-auto" />

        {/* Why Section */}
        <WhySection />

        <ScreenshotsShowcase />

        {/* Feature Cards */}
        <section className="container mx-auto py-10 sm:py-20 px-2 sm:px-4">
          <div className="mx-auto max-w-5xl space-y-8 sm:space-y-12">
            <div className="grid gap-4 sm:gap-6 md:gap-8 md:grid-cols-1 lg:grid-cols-3">
              <FeatureCard
                icon={<Lock className="h-8 w-8" />}
                title="Safe & Private"
                description="Your data stays yours. We never read unrelated emails or store them in any way. Your inbox, your subscriptions, your privacy."
                actionComponent={<DiscoveryLearnMoreButton />}
              />
              <FeatureCard
                icon={<User className="h-8 w-8" />}
                title="User Centric"
                description="Our goal is to help you clear up your subscriptions with ease and provide peace of mind - not keep you in the app. A few times a year is all you need."
              />
              <FeatureCard
                icon={<ShieldCheck className="h-8 w-8" />}
                title="No Subscriptions"
                description="Suprascribe will never be a subscription-based tool. Core features always free, PRO features available as a one-time purchase. Pay once, own forever."
              />
            </div>
          </div>
        </section>

        <Separator className="data-[orientation=horizontal]:w-[50vw] mx-auto" />

        {/* Pricing Section */}
        <section id="pricing" className="container mx-auto py-10 sm:py-20 px-2 sm:px-4">
          <div className="mx-auto max-w-5xl space-y-8">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                Straight-forward Pricing
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground">
                We track subscriptions. We don&apos;t sell one.
              </p>
            </div>

            <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
              <TierCard
                name={
                  <Badge variant="outline" className="px-3 py-1 text-xl font-bold">
                    Basic
                  </Badge>
                }
                description="Perfect for getting started"
                features={basicFeatures}
                buttonText="Get Started"
                buttonVariant="outline"
                href="/login?tab=signup"
              />
              <TierCard
                name={<ProTierBadge size="lg" />}
                description="Built for dozens of subscriptions"
                priceCents={PRO_FULL_PRICES}
                discountPriceCents={PRO_DISCOUNT_PRICES}
                discount={getDiscountStatus()}
                features={proFeatures}
                buttonText="Upgrade to PRO"
                buttonVariant="default"
                isUpgradeButton={true}
                badge="One-Time Purchase"
                highlighted={true}
                checkmarkColor="text-primary"
                additionalNote="Everything in Basic, plus:"
              />
            </div>

            <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed p-4 text-center sm:flex-row sm:justify-between sm:text-left">
              <div className="space-y-1">
                <h3 className="text-lg font-semibold">Just want a quick subscription audit?</h3>
                <p className="text-sm text-muted-foreground">
                  Pay <OnceScanPrice />, connect one inbox, and instantly see your subscriptions
                  with unsubscribe links. No sign-up requried.
                </p>
              </div>
              <Button size="lg" variant="outline" asChild className="shrink-0">
                <Link href="/one-time-scan">
                  Scan 1 inbox
                  <Badge variant="secondary" className="ml-1">
                    <OnceScanPrice />
                  </Badge>
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <Separator className="data-[orientation=horizontal]:w-[50vw] mx-auto" />

        {/* Competitor Table */}
        <section className="container mx-auto py-10 sm:py-20 px-2 sm:px-4">
          <div className="mx-auto max-w-3xl space-y-8 sm:space-y-12">
            <div className="text-center space-y-3">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                Suprascribe vs. other Trackers
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground">
                See why Suprascribe outperforms every other subscription management app
                <br className="hidden md:inline" /> in both features and price
              </p>
            </div>
            <CompetitorTable />
            <p className="text-sm text-muted-foreground text-center">
              Spotted something inaccurate?{' '}
              <Link
                href="/contact"
                className="underline underline-offset-4 hover:text-foreground transition-colors"
              >
                Let us know
              </Link>
              .
            </p>
          </div>
        </section>

        <Separator className="data-[orientation=horizontal]:w-[50vw] mx-auto" />

        {/* FAQ Section */}
        <section id="faq" className="container mx-auto py-10 sm:py-20 px-2 sm:px-4">
          <div className="mx-auto max-w-5xl space-y-8 sm:space-y-12">
            <div className="text-center space-y-3">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground">
                Quick answers to common questions.
              </p>
            </div>
            <FAQSection items={featuredFaqItems} showViewAll />
          </div>
        </section>

        <Separator className="data-[orientation=horizontal]:w-[50vw] mx-auto" />

        {/* Entry point into the blog - server-rendered on purpose, so the links are crawlable */}
        <section className="container mx-auto py-10 sm:py-20 px-2 sm:px-4">
          <div className="mx-auto max-w-7xl space-y-8 sm:space-y-12">
            <div className="text-center space-y-3">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                Subscription Guides From Our Blog
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground">
                Practical, research-backed guides on finding what you are paying for, shutting down
                what you do not want, and knowing what you are entitled to.
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {guidePosts.map((post) => (
                <BlogPostCard key={post.slug} post={post} as="h3" />
              ))}
            </div>
            <div className="flex justify-center">
              <Link href="/blog">
                <Button variant="outline" size="lg">
                  Read the blog
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <Separator className="data-[orientation=horizontal]:w-[50vw] mx-auto" />

        {/* Final CTA Section */}
        <section className="container mx-auto pt-10 px-4">
          <div className="mx-auto max-w-5xl space-y-8 text-center">
            <div className="space-y-4 text-lg text-muted-foreground text-start">
              <p>
                Suprascribe was born from a simple observation: in today&apos;s world, we&apos;re
                all drowning in subscriptions. From streaming services to cloud storage, from gym
                memberships to software tools - it&apos;s easy to lose track of what you&apos;re
                paying for and how much it all costs. We believe that managing your finances
                shouldn&apos;t require spreadsheets, manual tracking, or surprise charges. We are
                commited to never becoming just another subscription you need to manage. The
                platform will always offer a robust free tier and pro features tailored around the
                users. Subscription management is not just for the average individual - see how
                Suprascribe works for{' '}
                <Link
                  href="/subscription-tracking-for-students"
                  className="underline underline-offset-4 hover:text-foreground transition-colors"
                >
                  students
                </Link>
                ,{' '}
                <Link
                  href="/subscription-tracking-for-freelancers"
                  className="underline underline-offset-4 hover:text-foreground transition-colors"
                >
                  freelancers
                </Link>
                ,{' '}
                <Link
                  href="/subscription-tracking-for-families"
                  className="underline underline-offset-4 hover:text-foreground transition-colors"
                >
                  families
                </Link>
                ,{' '}
                <Link
                  href="/subscription-tracking-for-business"
                  className="underline underline-offset-4 hover:text-foreground transition-colors"
                >
                  businesses
                </Link>
                /
                <Link
                  href="/subscription-tracking-for-startups"
                  className="underline underline-offset-4 hover:text-foreground transition-colors"
                >
                  startups
                </Link>
                .
              </p>
              <p>
                Suprascribe is open source. You can inspect the code and verify how your data is
                handled.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-8">
              <Button variant="outline" size="lg" asChild>
                <Link href="/contact">Send us a message</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" /> View on GitHub
                </Link>
              </Button>
            </div>
            {/*
              Directory badge wall, switched off. It was 46 followed links in an
              `opacity-0 h-0 aria-hidden inert` wrapper - hidden followed links to reciprocal
              directories, which is the shape Google's link-spam policy describes, and it was
              also what tripped "Pages With High External Outlinks" on this page (53 external
              links, 46 of them badges).

              Turning it off does not remove any inbound link: those live on the directories'
              own pages. It only risks delisting at directories that check for a reciprocal
              badge. Audited 2026-09-16 - only five of the 46 gave a dofollow link back:
              peerpush.net, uneed.best, launch-list.org, auraplusplus.com and toolfio.com.
              Product Hunt, OpenAlternative, shipybara, earlyhunt, indiehunt, openhunts and
              buildlist are all nofollow/ugc, and the other 34 had no listing at all - not on
              the page the badge pointed at and not anywhere in their sitemaps.

              Re-enable by uncommenting this and the import above; BADGES is untouched.
            */}
            {/* <BadgeLinks /> */}
          </div>
        </section>

        <ShinyBrandline />

        <SiteFooter />
      </div>
    </>
  )
}
