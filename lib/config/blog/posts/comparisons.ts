import type { BlogPost } from '../types'

export const comparisonGuides: BlogPost[] = [
  {
    slug: 'best-free-subscription-manager',
    topics: ['tools', 'money'],
    title: 'The best free subscription manager in 2026',
    description:
      'What the best free subscription manager in 2026 looks like, and why the strongest options need no bank connection and no recurring fee.',
    publishedAt: '2026-05-01',
    updatedAt: '2026-09-02',
    readingTimeMin: 7,
    intro:
      'Free subscription managers differ a lot. Some cap features, some require bank access, and some charge a monthly fee to manage your monthly fees. Here is how to pick one.',
    faqQuestions: [
      'What is the best free app to track subscriptions?',
      'Is Suprascribe really free?',
      'Is PRO really a one-time payment?',
    ],
    faq: [
      {
        question: 'What are the limits on most "free" subscription managers?',
        answer:
          "Usually a cap on how many subscriptions you can add (Bobby charges $0.99 to lift its limit, and ReSubs reserves unlimited tracking for Premium), or a paywall on the features that make the tool useful, like renewal reminders, automatic discovery, and sorting. Subby is unlimited but ad-supported, YNAB's free tier is only a 34-day trial, and PocketGuard retired its free plan in 2026. A free tier worth using handles an unlimited number of subscriptions with the core features intact.",
      },
      {
        question: 'Why does a subscription manager charge a monthly fee at all?',
        answer:
          'Because monthly billing is the standard SaaS model. Running the product does not cost that much. It also creates an obvious contradiction: paying EUR 5-15 a month to manage the other things you pay EUR 5-15 a month for. A one-time upgrade does the same job without adding a line to the renewal calendar you are trying to shrink.',
      },
    ],
    relatedSlugs: [
      'best-subscription-tracker-app',
      'how-to-cancel-subscriptions',
      'how-to-find-all-your-subscriptions',
    ],
    relatedPageLinks: [
      { href: '/compare', label: 'Suprascribe vs other Trackers' },
      {
        href: '/subscription-tracker-without-bank-account',
        label: 'Tracker With No Bank Linking',
      },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: The best free subscription manager in 2026 has no cap on the free tier, needs no bank account access, and offers automatic discovery through email scanning. Suprascribe meets all three: unlimited free tracking, email-based discovery via Gmail and Outlook, and a one-time PRO upgrade with no recurring fees.',
      },
      {
        type: 'p',
        text: 'Several of the most popular subscription managers cost €5 to €15 per month, to manage the other things you pay €5 to €15 per month for. These are the things to check when choosing a free one.',
      },
      {
        type: 'h2',
        text: 'What "free" means in practice',
      },
      {
        type: 'p',
        text: 'Most apps that advertise a free tier limit it in ways that make it impractical: a cap of 5 or 10 subscriptions, no renewal reminders, no automatic discovery, or a paywall on basic features like sorting and filtering. A useful free subscription manager handles an unlimited number of subscriptions with the core features intact.',
      },
      {
        type: 'table',
        table: {
          caption: 'What each free tier actually gives you',
          rowHeaders: true,
          headers: ['Tool', 'Free-tier cap', 'Discovery on the free tier', 'Bank access'],
          rows: [
            ['Suprascribe', 'Unlimited', 'Manual; email scanning is a one-time PRO upgrade', 'No'],
            ['Subby', 'Unlimited, ad-supported', 'Manual only', 'No'],
            ['Bobby', 'Capped; unlock costs $0.99', 'Manual only', 'No'],
            ['ReSubs', 'Capped', 'Manual; Gmail import is a Premium feature', 'No'],
            [
              'Rocket Money',
              'Yes, detection included',
              'Automatic, from your transactions',
              'Yes, via Plaid',
            ],
            [
              'YNAB',
              '34-day trial only',
              'None. You spot recurring charges yourself',
              'Optional; manual and file import also supported',
            ],
          ],
        },
      },
      {
        type: 'callout',
        text: "Suprascribe's Basic tier is free forever with no subscription cap and no credit card required. It includes manual management, multi-currency support, and full history.",
      },
      {
        type: 'h2',
        text: 'Features to check',
      },
      {
        type: 'ul',
        items: [
          'Unlimited subscriptions on the free tier, not a cap of 5 or 10',
          'No bank account connection required to get started',
          'Automatic discovery option (email scanning, not bank scraping)',
          'Multi-currency support if you pay in more than one currency',
          'Renewal reminders before charges hit',
          'Cross-device access via web app (no download required)',
        ],
      },
      {
        type: 'h2',
        text: 'Bank-linked vs. email-based discovery',
      },
      {
        type: 'p',
        text: 'Automatic subscription discovery falls into two categories. Bank-linked apps (Rocket Money, PocketGuard) read your full transaction history to identify recurring charges. Email-based apps (Suprascribe) scan your inbox for billing receipts and renewal notices.',
      },
      {
        type: 'p',
        text: 'Email scanning reads only what it needs (subscription emails) and never sees the rest of your finances. For most users the results are about the same, since subscriptions almost always send email receipts, and email scanning exposes far less of your data.',
      },
      {
        type: 'h2',
        text: 'What the alternatives do well',
      },
      {
        type: 'p',
        text: 'The bank-linked apps are popular for good reasons. Rocket Money includes subscription detection on its free tier and adds bill negotiation and a cancellation concierge that handles the providers most people dread calling. PocketGuard is a fuller budgeting app across iOS, Android and web, with spending insights and a lifetime purchase option for users who want to avoid another monthly charge. Both find subscriptions automatically without you connecting an inbox.',
        links: [
          { text: 'Rocket Money', href: '/compare/rocket-money' },
          { text: 'PocketGuard', href: '/compare/pocketguard' },
        ],
      },
      {
        type: 'p',
        text: 'Among the trackers that need no bank access, Bobby is one of the nicest manual options for Apple users, with polished design, Apple Watch support and a cheap one-time unlock. Subby has an unlimited free tier, and ReSubs brings Gmail import and AI extraction to a clean mobile app. Each makes a different trade-off and suits a different kind of user.',
        links: [
          { text: 'Bobby', href: '/compare/bobby' },
          { text: 'Subby', href: '/compare/subby' },
          { text: 'ReSubs', href: '/compare/resubs' },
        ],
      },
      {
        type: 'h2',
        text: 'Why a one-time upgrade is the better deal',
      },
      {
        type: 'p',
        text: 'If you want premium features such as automatic inbox scanning, renewal reminders, a spending calendar, and search and filtering, a one-time purchase costs far less over time than a monthly subscription. Paying €15 once works out cheaper than €5 a month within three months, and the gap keeps growing.',
      },
      {
        type: 'p',
        text: 'Suprascribe PRO is a one-time payment for lifetime access to all premium features, with no recurring charges.',
      },
      {
        type: 'h2',
        text: 'Our recommendation',
      },
      {
        type: 'p',
        text: 'For 2026, Suprascribe is the best free subscription manager for three reasons: the free tier has no subscription cap, no tier requires bank access, and the PRO upgrade is a one-time payment. It is also open source, so you can verify the privacy claims yourself.',
      },
    ],
  },
  {
    slug: 'best-subscription-tracker-app',
    topics: ['tools', 'discovery'],
    pillar: 'tools',
    title: 'The best subscription tracker apps in 2026 (honestly compared)',
    metaTitle: 'The Best Subscription Tracker Apps 2026',
    description:
      'A straight comparison of the best subscription tracker apps in 2026: which need bank access, which charge monthly, and which are free. Picks for privacy, automation, and budgeting.',
    metaDescription:
      'The best subscription tracker apps in 2026 compared: which need bank access, which charge monthly, and which are free. Picks for privacy and automation.',
    publishedAt: '2026-07-26',
    updatedAt: '2026-09-02',
    readingTimeMin: 11,
    intro:
      'Most "best subscription tracker" lists are written by one of the apps on them, and this one is too, so it tries to be fair: what each tool is good at, what it costs, and whether it needs access to your bank account.',
    faqQuestions: [
      'What is the best free app to track subscriptions?',
      'Is there a subscription tracker that does not require bank access?',
    ],
    faq: [
      {
        question: 'What is the difference between bank-linked and email-based trackers?',
        answer:
          'Bank-linked apps such as Rocket Money, PocketGuard and Unsubby connect through Plaid and read your full transaction history to spot recurring charges. Email-based trackers read billing receipts instead, which name the service, amount and cycle directly. The results are broadly the same but the access required is very different, and a bank feed shows "APPLE.COM/BILL" where a receipt names the actual service.',
      },
      {
        question: 'Which subscription tracker works without linking a bank account?',
        answer:
          'Suprascribe (email scanning, unlimited free tier, one-time PRO), Bobby (Apple-only, manual, capped free tier) and Subby (mobile, manual, unlimited but ad-supported). Of those, only Suprascribe finds subscriptions automatically. Bobby and Subby require you to type in every one, so they only ever contain the subscriptions you already remembered.',
      },
      {
        question: 'Is a lifetime or one-time purchase better than a monthly plan?',
        answer:
          "For a tracker, yes. PocketGuard's lifetime option is around $150 and YNAB is roughly $109 a year with no lifetime tier, so a recurring plan overtakes a one-time purchase quickly. And a tracker billed monthly is itself a subscription you have to justify at every renewal.",
      },
    ],
    relatedSlugs: [
      'best-free-subscription-manager',
      'how-to-find-all-your-subscriptions',
      'subscription-fatigue',
    ],
    relatedPageLinks: [
      { href: '/free-subscription-tracker', label: 'Free Subscription Tracker' },
      {
        href: '/subscription-tracker-without-bank-account',
        label: 'Tracker With No Bank Linking',
      },
      { href: '/open-source-subscription-tracker', label: 'Open Source Subscription Tracker' },
      { href: '/compare', label: 'Compare All Trackers' },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: If you want automatic discovery without handing over your bank login, Suprascribe (email scanning, unlimited free tier, one-time PRO) is the pick. Rocket Money and PocketGuard are the strongest bank-linked options if you also want budgeting. Bobby and Subby are the simplest fully manual trackers. YNAB is overkill unless you want full budgeting.',
      },
      {
        type: 'p',
        text: 'Subscription trackers fall into three groups, and which one suits you decides most of the choice. Bank-linked apps connect to your accounts via Plaid and detect charges automatically, but they read your entire transaction history and usually charge monthly. Email-based tools automatically find your subscriptions from your inbox without touching your bank. Manual trackers make you type each one in, which takes effort but shares nothing.',
        links: [
          {
            text: 'automatically find your subscriptions',
            href: '/blog/how-to-find-all-your-subscriptions',
          },
        ],
      },
      {
        type: 'h2',
        text: 'How we compared them',
      },
      {
        type: 'p',
        text: 'For each app we asked three questions: does it require bank account access, is it a one-time cost or a recurring fee, and how much work does it take to get a complete list? Charts, calendars and categories matter less than those three.',
      },
      {
        type: 'table',
        table: {
          caption: 'The seven trackers at a glance',
          rowHeaders: true,
          headers: ['Tool', 'How it finds subscriptions', 'Free tier', 'Pricing', 'Bank access'],
          rows: [
            ['Suprascribe', 'Email scanning', 'Unlimited', 'One-time PRO upgrade', 'No'],
            [
              'Rocket Money',
              'Bank transactions',
              'Yes, detection included',
              '$7-$14/mo (pay what you want)',
              'Yes, via Plaid',
            ],
            [
              'PocketGuard',
              'Bank transactions',
              'Retired in 2026; 7-day trial',
              '$12.99/mo, $74.99/yr, $149.99 lifetime',
              'Yes',
            ],
            [
              'YNAB',
              'Nothing automatic. Transactions only',
              '34-day trial only',
              '$14.99/mo or $109/yr',
              'Optional',
            ],
            ['Bobby', 'Manual entry', 'Capped', '$2.99 one-time, Apple devices only', 'No'],
            [
              'Subby',
              'Manual entry',
              'Unlimited, ad-supported',
              '$2.99 one-time removes ads',
              'No',
            ],
            ['Unsubby', 'Bank transactions', '7-day trial', '$27.99 per 4 weeks', 'Yes, via Plaid'],
          ],
        },
      },
      {
        type: 'h2',
        text: '1. Suprascribe: best for automatic discovery without bank access',
      },
      {
        type: 'p',
        text: 'Suprascribe finds subscriptions by scanning your Gmail, Outlook, or iCloud inbox for receipts and renewal notices. You get the same automatic list as a bank-linked app, and it never touches your financial accounts. The free tier is unlimited (no cap on subscriptions, no credit card), and the PRO upgrade that adds email auto-discovery, renewal reminders, and a calendar view is a one-time payment. It is also open source, so you can check the privacy claims yourself.',
      },
      {
        type: 'ul',
        items: [
          'Best for: people who want auto-discovery but refuse to link a bank account',
          'Bank access: never. Email scanning or manual entry only',
          'Cost: free unlimited tier; PRO is a one-time purchase',
          'Watch out for: auto-discovery needs an email connection (or add subscriptions manually)',
        ],
      },
      {
        type: 'image',
        image: {
          src: '/blog/subscription-dashboard-dark.png',
          alt: 'Suprascribe dashboard: a donut chart of monthly spend above the active subscription list',
          caption:
            'Suprascribe after a scan: one total, and every active subscription with the date it renews.',
          width: 819,
          height: 828,
        },
      },
      {
        type: 'h2',
        text: '2. Rocket Money: best bank-linked option with bill negotiation',
      },
      {
        type: 'p',
        text: 'Rocket Money detects subscriptions automatically from your bank feed and will negotiate bills or cancel on your behalf, and it works well. People look for alternatives because it needs full transaction-history access via Plaid, it is a broad finance app more than a focused tracker, and the premium tier is a recurring monthly fee.',
      },
      {
        type: 'ul',
        items: [
          'Best for: people who want budgeting and bill negotiation alongside tracking',
          'Bank access: required via Plaid',
          'Cost: limited free tier; premium is a monthly subscription',
          'Watch out for: it reads all your transactions, not just subscriptions',
        ],
      },
      {
        type: 'h3',
        text: 'What Rocket Money does well',
      },
      {
        type: 'p',
        text: 'Rocket Money is one of the most capable bank-linked finance apps available. Its subscription detection is included on the free tier, which makes a first audit easy to start. It also does much more than tracking: bill negotiation, a cancellation concierge and broad budgeting features give users one place to manage much of their money.',
      },
      {
        type: 'p',
        text: 'For people who want a full-service money app and are comfortable linking their accounts, Rocket Money is good value. The cancellation concierge saves time on services that otherwise make you phone or wait in a chat queue to leave.',
        links: [{ text: 'Rocket Money', href: '/compare/rocket-money' }],
      },
      {
        type: 'h2',
        text: '3. PocketGuard: best all-in-one budgeting with tracking built in',
      },
      {
        type: 'p',
        text: 'PocketGuard is a full budgeting app on iOS, Android, and web that auto-detects subscriptions from linked accounts. It has the most features of the bank-linked tools and offers a lifetime option alongside its subscription plans. Subscription tracking is a side feature of a bigger product, though, and like Rocket Money it needs Plaid or Finicity access to your accounts.',
      },
      {
        type: 'ul',
        items: [
          'Best for: people who want a complete budgeting app as well as a tracker',
          'Bank access: required',
          'Cost: monthly or annual, with a lifetime option (~$150)',
          'Watch out for: subscription tracking is secondary to budgeting',
        ],
      },
      {
        type: 'h3',
        text: 'What PocketGuard does well',
      },
      {
        type: 'p',
        text: 'PocketGuard has the most features of the bank-linked options. It runs on iOS, Android and web, auto-detects subscriptions from connected accounts, and includes full budgeting with spending insights and bill negotiation. The lifetime purchase option suits users who would rather pay once than take on another monthly subscription.',
      },
      {
        type: 'p',
        text: 'If you want a broad financial dashboard and do not mind bank linking, PocketGuard covers a lot of ground. Subscription tracking sits inside a bigger view of income, bills and spending goals, which is what some users want.',
        links: [{ text: 'PocketGuard', href: '/compare/pocketguard' }],
      },
      {
        type: 'h2',
        text: '4. YNAB: best for serious budgeters (overkill for tracking alone)',
      },
      {
        type: 'p',
        text: 'YNAB is a powerful budgeting system with a devoted community, and excellent if you want to manage every dollar. If your only goal is tracking subscriptions, though, you are paying about $109 a year and learning a whole methodology to use a fraction of the tool.',
      },
      {
        type: 'ul',
        items: [
          'Best for: committed zero-based budgeters',
          'Bank access: required for automatic import',
          'Cost: ~$14.99/month or ~$109/year, no lifetime option',
          'Watch out for: significant overkill if you just want subscriptions',
        ],
      },
      {
        type: 'h3',
        text: 'What YNAB does well',
      },
      {
        type: 'p',
        text: 'YNAB suits people who want a complete budgeting system more than a narrow tracker. Its zero-based method, where every dollar gets a job, has changed how a large community thinks about money, and the company backs it with excellent educational content. Reporting is detailed and flexible, and the app runs on the web plus all major mobile platforms.',
      },
      {
        type: 'p',
        text: 'If you are serious about budgeting and want subscriptions to sit inside a bigger financial plan, YNAB is hard to beat. It is overkill for tracking alone because it was built for a much larger job.',
        links: [{ text: 'YNAB', href: '/compare/ynab' }],
      },
      {
        type: 'h2',
        text: '5. Bobby: best simple manual tracker on iPhone',
      },
      {
        type: 'p',
        text: 'Bobby is a long-running, well-designed Apple tracker with Apple Watch support and a cheap one-time unlock: $2.99 for the All-in-one Pack, or $0.99 just to lift the subscription limit. It is fully manual and Apple-only, so it suits people who live in the Apple ecosystem and do not mind entering subscriptions themselves. The free tier is capped until you pay.',
      },
      {
        type: 'ul',
        items: [
          'Best for: iPhone users who want a polished, private manual tracker',
          'Bank access: none',
          'Cost: free up to 5 subscriptions; small one-time unlock for unlimited',
          'Watch out for: iOS-only, and every subscription is entered by hand',
        ],
      },
      {
        type: 'h3',
        text: 'What Bobby does well',
      },
      {
        type: 'p',
        text: 'Bobby has long been the reference point for Apple-only subscription tracking. The design is polished and consistent across iPhone, iPad, Mac and Vision, and with Apple Watch support you can check renewals at a glance, which most trackers cannot match. The spend overview charts are clear, and the one-time unlock is fairly priced.',
      },
      {
        type: 'p',
        text: 'If your devices are all Apple and you prefer entering subscriptions yourself, Bobby is one of the nicest manual trackers available.',
        links: [{ text: 'Bobby', href: '/compare/bobby' }],
      },
      {
        type: 'h2',
        text: '6. Subby: best free, no-frills manual tracker',
      },
      {
        type: 'p',
        text: 'Subby offers an unlimited free tier (ad-supported) with a clean, simple interface, and it is cheap. Its limits: it is mobile-only and fully manual, so you do the work of finding and entering every subscription.',
      },
      {
        type: 'ul',
        items: [
          'Best for: people who want an unlimited free manual tracker and do not mind ads',
          'Bank access: none',
          'Cost: free (ad-supported); small one-time purchase removes ads',
          'Watch out for: mobile-only, manual entry, ads on the free version',
        ],
      },
      {
        type: 'h3',
        text: 'What Subby does well',
      },
      {
        type: 'p',
        text: 'Subby is one of the most straightforward free trackers available. The interface is simple, the free tier really is unlimited, and the small one-time purchase to remove ads is fairly priced. It suits anyone who wants full manual control over their subscription list without signing up for another recurring service.',
      },
      {
        type: 'p',
        text: 'For a lightweight mobile tracker, Subby does what it promises. Android users who want a clean app that stays free, and can live with a few ads, will probably like it most.',
        links: [{ text: 'Subby', href: '/compare/subby' }],
      },
      {
        type: 'h2',
        text: '7. Unsubby: best for hands-off cancellation letters',
      },
      {
        type: 'p',
        text: 'Unsubby pairs subscription detection with a service that mails cancellation letters to providers on your behalf, which helps with services that make leaving hard on purpose. It detects subscriptions through a Plaid bank connection, though, and after a 7-day trial My Unsubby premium is $27.99 every 4 weeks, covering up to five cancellations in that window.',
      },
      {
        type: 'ul',
        items: [
          'Best for: people who want someone else to send cancellation letters',
          'Bank access: required via Plaid',
          'Cost: free up to 4 subscriptions; premium is ~$12.95/month',
          'Watch out for: bank linking plus a recurring fee to cancel recurring fees',
        ],
      },
      {
        type: 'h3',
        text: 'What Unsubby does well',
      },
      {
        type: 'p',
        text: 'Unsubby handles the part most trackers leave to you: getting out of a subscription. Its cancellation-letter service supports more than 1,500 services, which helps most with providers that make leaving difficult on purpose. The Plaid-based auto-detection gives users a starting list without manual entry, and the budget planner with spending insights and billing notifications helps keep that list current.',
      },
      {
        type: 'p',
        text: 'With over 27,000 Trustpilot reviews, Unsubby has a large audience that values hands-off cancellation help. If cancelling is your main problem, more than finding subscriptions, its approach makes sense.',
        links: [{ text: 'Unsubby', href: '/compare/unsubby' }],
      },
      {
        type: 'h2',
        text: 'How to choose',
      },
      {
        type: 'p',
        text: 'Start with the bank-access question, because it rules out half the field. If you are comfortable linking your bank and want budgeting too, Rocket Money or PocketGuard are the strongest. If you want the automatic list without exposing your transaction history, an email-based tracker like Suprascribe gets you there with far less access. If you want maximum privacy and do not mind manual entry, Bobby (iPhone) or Subby (Android) are clean choices.',
      },
      {
        type: 'callout',
        text: 'Suprascribe is free for unlimited manual tracking with no bank access required, and the PRO upgrade that auto-discovers subscriptions from your inbox is a one-time payment. See the full side-by-side comparisons against Rocket Money, YNAB, Bobby, and the rest on the compare page.',
      },
    ],
  },
  {
    slug: 'subscription-tracker-spreadsheet-template',
    topics: ['tools', 'money'],
    title: 'A free subscription tracker spreadsheet (and when to ditch it)',
    metaTitle: 'Free Subscription Tracker Spreadsheet',
    description:
      'A ready-to-copy subscription tracker spreadsheet template for Google Sheets or Excel: the exact columns to use, how to total annual cost, and the point where an app saves you the upkeep.',
    metaDescription:
      'A ready-to-copy subscription tracker spreadsheet for Google Sheets or Excel: the exact columns, how to total annual cost, and when an app is less upkeep.',
    publishedAt: '2026-07-26',
    updatedAt: '2026-09-02',
    readingTimeMin: 6,
    intro:
      'A spreadsheet is the most private way to track subscriptions, because nothing is linked or shared. Here is a template you can rebuild in two minutes, the columns to use, and where a spreadsheet stops being enough.',
    faqQuestions: [
      'How do I find all my subscriptions?',
      'Is there a subscription tracker that does not require bank access?',
    ],
    faq: [
      {
        question: 'What columns should a subscription tracker spreadsheet have?',
        answer:
          'Seven: Service, Cost, Billing Cycle, Renewal Date, Category, Payment Method, and a calculated Annual Cost. Category makes overlapping services visible, Payment Method tells you where to go to cancel, and Annual Cost is what turns the list into a number you can act on. Add more fields and you stop maintaining the sheet.',
      },
      {
        question: 'How do I calculate my total annual subscription cost in a spreadsheet?',
        answer:
          'Normalise every row to a yearly figure first, then sum it. With Cost in column B and Billing Cycle in column C: =IF(C2="Monthly", B2*12, IF(C2="Annual", B2, IF(C2="Quarterly", B2*4, IF(C2="Weekly", B2*52, B2)))) and then =SUM() over that column. The total is almost always higher than people expect, because monthly amounts hide what they add up to.',
      },
      {
        question: 'When is a spreadsheet no longer enough?',
        answer:
          'When the subscriptions you have forgotten cost more than the effort of switching. A sheet holds data well, but it cannot remind you before a renewal, discover charges you never knew to type in, or stay current without a manual edit for every signup and price rise. The discovery gap costs the most, since a spreadsheet never contains the subscriptions you forgot.',
      },
    ],
    relatedSlugs: [
      'how-to-find-all-your-subscriptions',
      'best-free-subscription-manager',
      'how-to-find-hidden-subscriptions-bank-statement',
    ],
    relatedPageLinks: [
      { href: '/free-subscription-tracker', label: 'Free Subscription Tracker' },
      { href: '/subscription-cost-calculator', label: 'Subscription Cost Calculator' },
      {
        href: '/subscription-tracker-without-bank-account',
        label: 'Tracker With No Bank Linking',
      },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: Build a subscription tracker in Google Sheets or Excel with these columns: Service, Cost, Billing Cycle, Renewal Date, Category, Payment Method, and Annual Cost. Use a formula to normalize every cost to a yearly figure, then sum it. A spreadsheet is free and private but has no reminders, and reminders are what stop forgotten charges.',
      },
      {
        type: 'p',
        text: 'Plenty of people track subscriptions in a spreadsheet, and for good reason: it costs nothing, links to nothing, and you control every field. Set up the right columns and the sheet answers two questions: how much you spend a year, and what renews next.',
      },
      {
        type: 'h2',
        text: 'The columns to use',
      },
      {
        type: 'p',
        text: 'Keep it to the fields that drive a decision. Anything more and you stop maintaining it:',
      },
      {
        type: 'table',
        table: {
          caption: 'The seven columns a subscription sheet needs',
          rowHeaders: true,
          headers: ['Column', 'What it holds'],
          rows: [
            ['Service', 'The name of the subscription (Netflix, Spotify, iCloud+)'],
            ['Cost', 'The amount charged each cycle'],
            ['Billing Cycle', 'Monthly, annual, quarterly, or weekly'],
            ['Renewal Date', 'The next date it charges'],
            ['Category', 'Streaming, software, fitness, news, so you can spot overlap'],
            ['Payment Method', 'Card, PayPal, App Store, so you know where to cancel'],
            ['Annual Cost', 'A calculated column normalising everything to a yearly figure'],
          ],
        },
      },
      {
        type: 'h2',
        text: 'The Annual Cost formula',
      },
      {
        type: 'p',
        text: 'The Annual Cost column puts every subscription on a yearly number, so a $15/month service and a $120/year service can be compared directly. In Google Sheets or Excel, with Cost in column B and Billing Cycle in column C, put this in the Annual Cost column:',
      },
      {
        type: 'callout',
        text: '=IF(C2="Monthly", B2*12, IF(C2="Annual", B2, IF(C2="Quarterly", B2*4, IF(C2="Weekly", B2*52, B2))))',
      },
      {
        type: 'p',
        text: 'Then total the Annual Cost column with =SUM(...) at the bottom. That number, your yearly subscription spend, is almost always higher than people expect, because monthly charges hide how much they add up to over a year. If you want the total before you build the sheet, our free subscription cost calculator does the same calculation in the browser, with no signup and nothing stored.',
        links: [
          {
            text: 'free subscription cost calculator',
            href: '/subscription-cost-calculator',
          },
        ],
      },
      {
        type: 'h2',
        text: 'Make renewals visible',
      },
      {
        type: 'p',
        text: 'Add conditional formatting on the Renewal Date column to highlight anything due in the next seven days. That is as close as a spreadsheet gets to a reminder, but you only see it when you happen to open the sheet.',
      },
      {
        type: 'h2',
        text: 'Where a spreadsheet falls short',
      },
      {
        type: 'p',
        text: 'A spreadsheet holds data well, but it has three gaps that let money slip away:',
      },
      {
        type: 'ul',
        items: [
          'No reminders. It cannot ping you before a renewal; you have to remember to look',
          'No discovery. It only contains what you found and typed, so anything you forgot stays invisible',
          'Upkeep. Every new signup, price rise, or cancellation is a manual edit, and sheets drift out of date fast',
        ],
      },
      {
        type: 'p',
        text: 'Discovery is the biggest gap. The subscriptions costing you the most are often the ones you forgot about, and a spreadsheet never contains those.',
      },
      {
        type: 'h2',
        text: 'When to move from a sheet to an app',
      },
      {
        type: 'p',
        text: 'If you like the control of a spreadsheet but want the things it cannot do, namely automatic discovery of forgotten subscriptions and reminders before each renewal, move to a dedicated tracker. Suprascribe keeps what is good about a sheet: it needs no bank access, and the free tier lets you add unlimited subscriptions by hand. It can also scan your inbox to find the ones you would never have added, and it reminds you before a charge lands.',
      },
      {
        type: 'image',
        image: {
          src: '/blog/subscription-dashboard-dark.png',
          alt: 'Subscription dashboard with a monthly-spend donut chart and active subscriptions with costs',
          caption:
            'The same columns a sheet holds, but the monthly total, the annual cost and the days until renewal are calculated for you.',
          width: 819,
          height: 828,
        },
      },
      {
        type: 'callout',
        text: 'Suprascribe is free for unlimited manual tracking: a spreadsheet with reminders and a proper dashboard, with no bank access required. PRO adds inbox auto-discovery, quick unsubscribe, renewal reminders and more as a one-time payment.',
      },
    ],
  },
  {
    slug: 'how-to-track-company-software-subscriptions',
    topics: ['tools', 'software'],
    title: "How to track your company's software subscriptions in 2026",
    metaTitle: 'Track Company Software Subscriptions',
    description:
      "A practical way to track your company's software subscriptions: find shadow IT, cut duplicate tools, and catch renewals, using an open source tool with no bank access and a one-time cost instead of a per-seat SaaS bill.",
    metaDescription:
      "Track your company's software subscriptions: find shadow IT, cut duplicate tools, and catch renewals with no bank access and no per-seat SaaS bill.",
    publishedAt: '2026-07-26',
    updatedAt: '2026-09-02',
    readingTimeMin: 7,
    intro:
      'Every growing company ends up paying for software nobody remembers signing up for: duplicate tools, seats for people who left, annual renewals nobody reviewed. Here is how to get a complete picture of your company’s subscriptions without buying another per-seat SaaS platform to do it.',
    faqQuestions: ['Is Suprascribe open source?', 'Is PRO really a one-time payment?'],
    faq: [
      {
        question: 'Where do I find every software subscription my company pays for?',
        answer:
          'Five sources, and you need all of them: accounting or ERP exports filtered for recurring software vendors, corporate card and expense-tool statements including personal-card reimbursements, shared billing inboxes, app-store and cloud-marketplace billing, and the department leads themselves. The billing inbox is the highest-signal one, because almost every SaaS tool emails a receipt even when the card statement is unhelpful.',
      },
      {
        question: 'What counts as SaaS waste?',
        answer:
          'Four things. Duplicate tools: two products doing the same job in different teams. Empty seats: licences for people who left or never onboarded. Zombie subscriptions: tools from a finished project that still renew. And annual-vs-monthly: tools you are certain to keep, billed monthly at the higher rate. All four are easy to spot once everything is in one view.',
      },
      {
        question: 'Why not use a SaaS spend-management platform?',
        answer:
          'Most of them charge per seat or per tracked subscription, monthly, so you take on a recurring bill to control your recurring bills, and the tool holding your vendor and spend map is closed source. An open source tracker with a one-time cost lets your own security team audit or self-host it, and it never becomes another line on the renewal calendar.',
      },
    ],
    relatedSlugs: [
      'best-subscription-tracker-app',
      'best-free-subscription-manager',
      'subscription-fatigue',
    ],
    relatedPageLinks: [
      { href: '/open-source-subscription-tracker', label: 'Open Source Subscription Tracker' },
      {
        href: '/subscription-tracker-without-bank-account',
        label: 'Tracker With No Bank Linking',
      },
      { href: '/free-subscription-tracker', label: 'Free Subscription Tracker' },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: Pull every software charge from your finance exports and shared billing inboxes, consolidate them into one list with owner, cost, renewal date, and seats, then review quarterly for duplicates and unused seats. Track it in an open source tool with a one-time cost instead of a per-seat SaaS spend platform, so the tracker is not one more recurring subscription.',
      },
      {
        type: 'p',
        text: 'Most companies now have more SaaS tools than anyone can list. Teams sign up for tools on a card, trials convert to annual plans, and departments buy overlapping products without knowing it. The software bill grows faster than headcount and nobody owns the renewal calendar. Fixing it takes a repeatable process and one place to keep the list.',
      },
      {
        type: 'h2',
        text: 'Step 1: Find every software charge',
      },
      {
        type: 'p',
        text: 'Your subscriptions are spread across more places than any single report shows. Pull from all of them:',
      },
      {
        type: 'ul',
        items: [
          'Accounting/finance exports (Xero, QuickBooks, your ERP), filtered for recurring software vendors',
          'Corporate card and expense-tool statements, including personal-card reimbursements for tools',
          'Shared billing inboxes, where receipts and renewal notices land for most SaaS',
          'App-store and marketplace billing (Google Workspace Marketplace, Apple, cloud marketplaces)',
          'Department leads: ask each team to list the tools they use',
        ],
      },
      {
        type: 'callout',
        text: 'The billing inbox is the most useful source. Almost every SaaS tool emails a receipt or renewal notice, which catches the tools that never show up clearly on a card statement.',
      },
      {
        type: 'h2',
        text: 'Step 2: Consolidate into one list',
      },
      {
        type: 'p',
        text: 'A pile of charges does not tell you much yet. For each tool, capture the fields that drive decisions:',
      },
      {
        type: 'ul',
        items: [
          'Tool and vendor',
          'Owner: the person or team responsible for it',
          'Cost and billing cycle (monthly vs annual)',
          'Seats: how many licenses you pay for vs how many are active',
          'Renewal date, the field most often missing',
          'Category, so overlap between tools becomes visible',
        ],
      },
      {
        type: 'h2',
        text: 'Step 3: Cut the obvious waste',
      },
      {
        type: 'p',
        text: 'With everything in one view, the waste is usually easy to spot:',
      },
      {
        type: 'table',
        table: {
          caption: 'The four kinds of SaaS waste, and what each looks like',
          rowHeaders: true,
          headers: ['Type of waste', 'What it looks like'],
          rows: [
            ['Duplicate tools', 'Two products doing the same job in different teams'],
            ['Empty seats', 'Licences for people who left or never onboarded'],
            ['Zombie subscriptions', 'Tools from a project that ended but still renew'],
            ['Annual vs monthly', 'Tools you will keep, billed monthly at the higher rate'],
          ],
        },
      },
      {
        type: 'h2',
        text: 'Step 4: Own the renewal calendar',
      },
      {
        type: 'p',
        text: 'Most wasted SaaS spend comes from a renewal that auto-charged before anyone reviewed it, more than from bad purchases. Give every subscription a renewal date and a reminder a couple of weeks ahead, so someone decides on each renewal before it charges.',
      },
      {
        type: 'h2',
        text: 'Why open source and a one-time payment matter here',
      },
      {
        type: 'p',
        text: 'SaaS spend-management platforms, the tools built for this, almost all charge per seat or per tracked subscription, monthly. You pay a recurring bill to control your recurring bills, and the tool holding your vendor and spend data is closed source.',
      },
      {
        type: 'p',
        text: 'An open source tracker fixes both. Because the code is public and self-hostable, your IT and security teams can verify how data is handled and keep the whole inventory on infrastructure you control, which matters when the data is your company’s vendor and spend map. And a one-time cost means the tracker never becomes another line on the renewal calendar you are trying to shrink.',
      },
      {
        type: 'ul',
        items: [
          'Open source: auditable by your own team, self-hostable, no vendor lock-in',
          'One-time payment: no per-seat pricing and no recurring fee',
          'No bank access: discovers subscriptions from billing emails, not by connecting company accounts',
        ],
      },
      {
        type: 'p',
        text: 'Suprascribe fits these requirements. It finds subscriptions by scanning a billing inbox instead of linking financial accounts, the full source is on GitHub so you can audit or self-host it, and PRO is a one-time purchase instead of a per-seat subscription. Start with a manual inventory on the free tier, then let inbox discovery keep it current.',
      },
      {
        type: 'callout',
        text: 'Suprascribe is open source and free for unlimited manual tracking, with no bank access and no per-seat pricing. PRO adds inbox auto-discovery, quick unsubscribe, renewal reminders and more as a one-time payment, and you can self-host the whole thing if you want full control of the data.',
      },
    ],
  },
  {
    slug: 'open-source-personal-finance-tools',
    topics: ['tools', 'privacy', 'money'],
    title: '5 Open Source Tools to Help You Tidy Up Your Finances and Save Money',
    metaTitle: '5 Open Source Personal Finance Tools',
    description:
      'Five open source personal finance tools you can audit or self-host, covering budgeting, a full ledger, subscription tracking, investments, and desktop accounting, and what each one is good at.',
    metaDescription:
      'Five open source personal finance tools you can audit or self-host: budgeting, ledgers, subscription tracking, investments, and what each is good at.',
    publishedAt: '2026-08-20',
    updatedAt: '2026-09-02',
    readingTimeMin: 8,
    intro:
      'With an open source finance app you can read the code that touches your money data, and you can run it yourself. Most mainstream apps allow neither. These five cover what an individual needs: budgeting, a ledger, recurring charges, investments, and long-term records.',
    faqQuestions: [
      'What is the best open source personal finance app?',
      'Can I self-host my own subscription tracker?',
      'Is Suprascribe open source?',
      'Is there a subscription tracker that does not require bank access?',
    ],
    faq: [
      {
        question: 'How many finance tools should I actually run?',
        answer:
          'Two, for most individuals: one that answers "where is my money going" and one that answers "what is still charging me". Add a third only if you have a real portfolio to track. Five tools is more upkeep than most people keep up, and a setup you abandon in week three saves nothing however well designed it is.',
      },
    ],
    relatedSlugs: [
      'best-free-subscription-manager',
      'best-subscription-tracker-app',
      'how-to-save-money-fast',
      'subscription-tracker-spreadsheet-template',
    ],
    relatedPageLinks: [
      { href: '/open-source-subscription-tracker', label: 'Open Source Subscription Tracker' },
      { href: '/subscription-cost-calculator', label: 'Subscription Cost Calculator' },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: Actual Budget for envelope budgeting, Firefly III for a full self-hosted ledger, Suprascribe for the recurring charges the others miss, Ghostfolio for investments, and GnuCash if you want a desktop app with no server at all. All five are free, and all five let you read the source before you hand over your financial data.',
      },
      {
        type: 'p',
        text: 'Popular finance apps want a connection to your bank, charge a monthly fee, and give you no way to check what happens to your data once they have it. Open source alternatives let you read the code by default, and most of them also let you host the app yourself, so the data never leaves a machine you control.',
      },
      {
        type: 'p',
        text: 'This list is for individuals, not businesses. Each tool below does one job well, which is why running two or three of them together tends to work better than looking for one app that claims to do everything.',
      },
      {
        type: 'table',
        table: {
          caption: 'Five open source finance tools, by licence and deployment',
          rowHeaders: true,
          headers: ['Tool', 'What it does', 'Licence', 'Runs as'],
          rows: [
            [
              'Actual Budget',
              'Envelope budgeting, works offline',
              'MIT',
              'Web, desktop, or offline PWA',
            ],
            ['Firefly III', 'A full personal ledger', 'AGPL-3.0', 'Self-hosted web app only'],
            [
              'Suprascribe',
              'Automatic subscription tracking',
              'AGPL-3.0',
              'Hosted web app and PWA, or self-hosted',
            ],
            [
              'Ghostfolio',
              'Portfolio and net worth',
              'AGPL-3.0',
              'Self-hosted Docker, or a paid hosted plan',
            ],
            [
              'GnuCash',
              'Desktop double-entry accounting',
              'GNU GPL',
              'Desktop app on Windows, macOS, Linux',
            ],
          ],
        },
      },
      {
        type: 'h2',
        text: 'Why open source matters for money apps',
      },
      {
        type: 'p',
        text: 'Financial data is the most sensitive data most people have. It shows where you live, what you buy, who you pay, and how much is left at the end of the month. When the code is published, anyone can check the privacy claims on the marketing page.',
      },
      {
        type: 'p',
        text: 'Open source projects also last. Closed finance apps get acquired and shut down: Mint is the obvious example, and it took its users’ histories with it. An open source project can be forked, self-hosted, and kept running by anyone who cares enough, and your data sits in a database or a plain text file you can export at any time.',
      },
      {
        type: 'h2',
        text: '1. Actual Budget: envelope budgeting that works offline',
      },
      {
        type: 'p',
        text: 'Actual Budget is a zero-based, envelope-style budgeting app in the tradition of YNAB: every unit of income gets assigned a job before you spend it. It is local-first, so the app works offline and syncs through a server you run, with optional end-to-end encryption.',
        links: [{ text: 'Actual Budget', href: 'https://actualbudget.org' }],
      },
      {
        type: 'p',
        text: 'It is released under the MIT licence, and the sync server ships as a single Docker container small enough for the cheapest VPS or a Raspberry Pi. Bank syncing is optional and handled through third-party providers: GoCardless covers EU and UK banks at no cost, while SimpleFIN handles US and Canadian banks for a small monthly fee. Importing statements manually costs nothing and keeps the bank out of it entirely.',
      },
      {
        type: 'ul',
        items: [
          'Best for: people who want to plan spending forward rather than review it afterwards',
          'Licence: MIT, permissive, with no copyleft obligations if you fork it',
          'Runs as: web app, desktop app, or offline PWA, with a self-hosted sync server',
          'Weak spot: it is a budgeting tool, not a record-keeping one, and will not track investments',
        ],
      },
      {
        type: 'h2',
        text: '2. Firefly III: the full personal ledger',
      },
      {
        type: 'p',
        text: 'Firefly III is the serious option: a self-hosted personal finance manager built on double-entry bookkeeping, with budgets, categories, tags, rule-based auto-categorisation, recurring transactions, savings goals, and reports. It is AGPL-3.0 licensed and written in PHP, deployable by Docker on a NAS, a VPS, or a Raspberry Pi.',
        links: [{ text: 'Firefly III', href: 'https://www.firefly-iii.org' }],
      },
      {
        type: 'p',
        text: 'Double-entry is both its strength and its cost. The numbers always reconcile and the reports are trustworthy, but you need a proper setup session and a habit of importing transactions. If you have tried a budgeting app and found it too shallow, this is the step up. If you have never kept accounts before, start with Actual Budget instead.',
      },
      {
        type: 'ul',
        items: [
          'Best for: people who want one authoritative record of every account and transaction',
          'Licence: AGPL-3.0. Self-host freely; network-served modifications must be published',
          'Runs as: self-hosted web app, no official cloud version',
          'Weak spot: the steepest learning curve on this list, and there is no hosted option to fall back on',
        ],
      },
      {
        type: 'h2',
        text: '3. Suprascribe: automatic subscription tracker',
      },
      {
        type: 'p',
        text: 'Budgeting apps and ledgers both assume you already know what you are paying for. With subscriptions you often do not: they bill under merchant names that match nothing, through app stores and PayPal, on dates nobody remembers, and they keep charging after you stop using the service. Finding them is a separate job from budgeting and needs its own tool.',
      },
      {
        type: 'p',
        text: 'Suprascribe is an open source subscription tracker under the AGPL-3.0 licence, with the full source on GitHub for you to audit or self-host. It works from your inbox instead of your bank: receipts and renewal notices name the service, the amount, and the billing period, which a bank feed leaves out. Manual tracking is free and unlimited, and PRO, which adds inbox discovery and renewal reminders, is a one-time payment.',
        links: [
          { text: 'open source subscription tracker', href: '/open-source-subscription-tracker' },
          { text: 'GitHub', href: 'https://github.com/akomis/suprascribe' },
        ],
      },
      {
        type: 'ul',
        items: [
          'Best for: finding recurring charges you have forgotten and stopping them before the next renewal',
          'Licence: AGPL-3.0. Readable, auditable, self-hostable',
          'Runs as: hosted web app and PWA, or self-hosted from source',
          'Weak spot: it tracks subscriptions, not your whole financial picture, so pair it with a budgeting tool',
        ],
      },
      {
        type: 'p',
        text: 'If you would rather run everything on your own hardware, Wallos is a GPL-3.0 self-hosted subscription tracker where you enter each subscription by hand. Manual entry only finds the subscriptions you already remember, though, and the forgotten ones are where the money goes.',
        links: [{ text: 'Wallos', href: 'https://github.com/ellite/Wallos' }],
      },
      {
        type: 'h2',
        text: '4. Ghostfolio: investments and net worth in one dashboard',
      },
      {
        type: 'p',
        text: 'Ghostfolio tracks investments across accounts and asset classes (stocks, ETFs, crypto, cash) and shows allocation, performance, and net worth in one view. It is AGPL-3.0 licensed, self-hostable with Docker, and there is a paid hosted plan if you would rather not run a server.',
        links: [{ text: 'Ghostfolio', href: 'https://ghostfol.io' }],
      },
      {
        type: 'p',
        text: 'It suits anyone whose money is spread across a broker, a pension, and an exchange. Self-hosting keeps your holdings and net worth off a third-party service, which most portfolio trackers cannot offer at any price.',
      },
      {
        type: 'ul',
        items: [
          'Best for: tracking a portfolio spread across several brokers or exchanges',
          'Licence: AGPL-3.0',
          'Runs as: self-hosted Docker deployment, or a paid hosted plan',
          'Weak spot: it does not do budgeting or day-to-day spending at all',
        ],
      },
      {
        type: 'h2',
        text: '5. GnuCash: desktop double-entry with no server at all',
      },
      {
        type: 'p',
        text: 'GnuCash has been in development for over two decades and is still the most credible option for people who want proper accounting without hosting anything. It is a free desktop application for Windows, macOS, and Linux under the GNU GPL, with double-entry bookkeeping, bank reconciliation, multi-currency support, stock tracking, invoicing, and a large set of reports.',
        links: [{ text: 'GnuCash', href: 'https://www.gnucash.org' }],
      },
      {
        type: 'p',
        text: 'Your file lives on your own disk, which makes backups your responsibility and syncing between devices awkward. In exchange there is no server to maintain, no container to update, and no account anywhere. For long-term records that need to outlive any particular web app, that is a reasonable trade.',
      },
      {
        type: 'ul',
        items: [
          'Best for: long-term personal records, and anyone who does not want to run a server',
          'Licence: GNU GPL',
          'Runs as: desktop application on Windows, macOS, and Linux',
          'Weak spot: dated interface, no real mobile story, and syncing across devices is on you',
        ],
      },
      {
        type: 'h2',
        text: 'How to combine them without creating a second job',
      },
      {
        type: 'p',
        text: 'Five finance apps is more upkeep than most people will keep up. Two is usually the right number for an individual: one tool that answers "where is my money going" and one that answers "what is still charging me". Add a third only when you have a real portfolio to track.',
      },
      {
        type: 'ul',
        items: [
          'Light setup: Actual Budget for the monthly plan, Suprascribe for recurring charges',
          'Full setup: Firefly III as the ledger, Suprascribe for subscriptions, Ghostfolio for investments',
          'No-server setup: GnuCash on your desktop, Suprascribe in the browser for the subscription side',
        ],
      },
      {
        type: 'p',
        text: 'Start with the tool that recovers money in the first session, then add the one that needs a habit. A system you abandon in week three saves nothing, however well designed it is.',
        links: [
          { text: 'recovers money in the first session', href: '/blog/how-to-save-money-fast' },
        ],
      },
      {
        type: 'h2',
        text: 'Start with the money already leaving your account',
      },
      {
        type: 'p',
        text: 'Budgeting, ledgers, and portfolio tracking all pay off gradually, and all of them need ongoing effort. Cancelling a subscription you had forgotten pays off immediately and keeps paying every month with no further effort, because a cancelled subscription stays cancelled.',
      },
      {
        type: 'p',
        text: 'So do the audit first. Add up every recurring charge, cancel what you are not using, and then decide which budgeting tool you are going to live with. The list you produce also feeds the other tools, since fixed monthly outgoings are the part of a budget people most often underestimate.',
        links: [{ text: 'Add up every recurring charge', href: '/subscription-cost-calculator' }],
      },
      {
        type: 'callout',
        text: 'Suprascribe is open source and free for manual subscription tracking, with no bank access required. PRO scans your inbox for the recurring charges you have forgotten and emails you before each renewal, for a one-time payment.',
      },
    ],
  },
  {
    slug: 'what-is-a-subscription-tracker',
    topics: ['tools', 'discovery'],
    title: 'What Is a Subscription Tracker? A Practical Guide for 2026',
    metaTitle: 'What Is a Subscription Tracker?',
    description:
      'A subscription tracker shows every recurring charge in one place. Learn how they work, what types exist, and how to pick one that protects your privacy.',
    metaDescription:
      'A subscription tracker shows every recurring charge in one place. How they work, what types exist, and how to pick one that protects your privacy.',
    publishedAt: '2026-08-28',
    updatedAt: '2026-09-02',
    readingTimeMin: 10,
    intro:
      'A subscription tracker lists every service you pay for regularly (streaming, software, fitness apps, cloud storage, news) with the amount, billing cycle, and renewal date, so you stop paying for things you forgot you signed up for.',
    faqQuestions: [
      'How do I find all my subscriptions?',
      'Is there a subscription tracker that does not require bank access?',
      'What is the best free app to track subscriptions?',
    ],
    faq: [
      {
        question: 'What does a subscription tracker actually do?',
        answer:
          'Four jobs. Discovery: finding every active subscription you are paying for. Organisation: showing costs, billing cycles and renewal dates in one view. Reminders: telling you before a charge or a price increase lands. And cancellation support: making it easier to leave a service. A tracker stays useful in proportion to how much of that it does without you.',
      },
      {
        question: 'What types of subscription tracker are there?',
        answer:
          'Three. Manual-entry trackers, where you type in everything you already remember. Bank-linked trackers, which read your full transaction history to detect recurring charges. And email-based trackers, which read billing receipts. The email-based ones give you the same automatic discovery as bank-linked apps without exposing your financial accounts.',
      },
    ],
    relatedSlugs: [
      'best-subscription-tracker-app',
      'best-free-subscription-manager',
      'how-to-find-all-your-subscriptions',
    ],
    relatedPageLinks: [
      { href: '/free-subscription-tracker', label: 'Free Subscription Tracker' },
      { href: '/compare', label: 'Compare All Trackers' },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: A subscription tracker is a dashboard for your recurring payments. The best ones find your subscriptions automatically, do not require bank access, and remind you before renewals. They come in three types: manual entry, bank-linked, and email-based. Email-based trackers like Suprascribe give you the same automatic discovery as bank-linked apps without exposing your financial accounts.',
      },
      {
        type: 'p',
        text: 'Most people do not know how many subscriptions they have, because the subscriptions are scattered across app stores, PayPal, credit cards, and direct debits. A subscription tracker collects them into one place so you can see the total, spot what you no longer use, and cancel before the next charge.',
      },
      {
        type: 'h2',
        text: 'What a subscription tracker does',
      },
      {
        type: 'p',
        text: 'At minimum, a subscription tracker stores a list of services with their cost and renewal date. The better ones also find subscriptions for you, keep the list current, and alert you before a payment goes through. The main jobs are:',
      },
      {
        type: 'ul',
        items: [
          'Discovery: automatically finding every active subscription you are paying for',
          'Organisation: showing costs, cycles, and renewal dates in one view',
          'Reminders: notifying you before a charge or price increase',
          'Cancellation support: making it easier to leave services you no longer want',
        ],
        links: [
          {
            text: 'automatically finding every active subscription',
            href: '/blog/how-to-find-all-your-subscriptions',
          },
        ],
      },
      {
        type: 'image',
        image: {
          src: '/blog/subscription-dashboard-dark.png',
          alt: 'Subscription tracker dashboard breaking the monthly total down by service, with renewal dates',
          caption:
            'The organisation job in practice: one total, one list, and the next renewal date on every row.',
          width: 819,
          height: 828,
        },
      },
      {
        type: 'p',
        text: 'A tracker you have to update by hand every time a trial converts or a price changes will drift out of date and stop saving you money. Automation is what keeps it useful.',
      },
      {
        type: 'h2',
        text: 'The three types of subscription tracker',
      },
      {
        type: 'table',
        table: {
          caption: 'The three kinds of subscription tracker',
          rowHeaders: true,
          headers: ['Type', 'How it finds your subscriptions', 'The trade-off'],
          rows: [
            [
              'Manual',
              'You type each one in',
              'Total privacy, but anything you forgot stays invisible',
            ],
            [
              'Bank-linked',
              'Reads your transaction history',
              'Automatic, but it sees every purchase you make',
            ],
            [
              'Email-based',
              'Reads billing receipts in your inbox',
              'Automatic without bank access, but misses anything that never emailed you',
            ],
          ],
        },
      },
      {
        type: 'h3',
        text: '1. Manual trackers',
      },
      {
        type: 'p',
        text: 'You enter every subscription yourself. Apps like Bobby and Subby fall here, as does any spreadsheet. You get full privacy and control, but forgotten subscriptions stay forgotten, and those are the ones you were trying to find.',
      },
      {
        type: 'h3',
        text: '2. Bank-linked trackers',
      },
      {
        type: 'p',
        text: 'Apps like Rocket Money, PocketGuard, and Truebill connect to your bank through Plaid and detect recurring charges from your transaction history. They work well, but they need read access to all your financial data to find a handful of subscriptions, and they tend to charge a monthly fee.',
      },
      {
        type: 'h3',
        text: '3. Email-based trackers',
      },
      {
        type: 'p',
        text: 'These tools scan your inbox for receipts, renewal notices, and billing confirmations. Because every subscription sends email, the result is usually the same as a bank-linked app, while the app only sees subscription-related messages and never your transaction history. Suprascribe is in this category.',
      },
      {
        type: 'callout',
        text: 'Bank-linked apps read everything you buy. Email-based trackers read only the emails that show you are paying for a subscription, which is far less data to hand over.',
      },
      {
        type: 'h2',
        text: 'What to look for in a subscription tracker',
      },
      {
        type: 'ul',
        items: [
          'Automatic discovery on the free or affordable tier',
          'No requirement to link your bank account',
          'Unlimited subscriptions, or a generous free cap',
          'Renewal reminders before charges hit',
          'Multi-currency support if you pay in more than one currency',
          'A cancellation path that does not require hunting through support pages',
        ],
      },
      {
        type: 'p',
        text: 'Be wary of any subscription manager that charges a monthly subscription. Paying a recurring fee to manage your recurring fees adds to the problem you are trying to solve.',
      },
      {
        type: 'h2',
        text: 'The main options compared',
      },
      {
        type: 'p',
        text: 'How the biggest names compare on bank access, cost and discovery:',
      },
      {
        type: 'ul',
        items: [
          'Rocket Money: strong auto-discovery and bill negotiation, but requires full bank access via Plaid and charges a monthly premium',
          'PocketGuard: full budgeting plus subscription detection, also bank-linked, $12.99/mo or $74.99/yr or $149.99 lifetime, and no free plan since 2026',
          'Bobby: polished manual tracker, $2.99 one-time unlock, but Apple-only and capped on the free tier',
          'Subby: unlimited free manual tracker, ad-supported, mobile-only',
          'YNAB: excellent budgeting methodology, significant overkill if you only want subscriptions, ~$109/year',
          'Suprascribe: email-based auto-discovery, unlimited free tier, no bank access, one-time PRO upgrade',
        ],
        links: [{ text: 'Bobby', href: '/compare/bobby' }],
      },
      {
        type: 'p',
        text: 'If you want budgeting alongside tracking, Rocket Money or PocketGuard are the strongest bank-linked choices. If you want automatic discovery without handing over your bank login, an email-based tracker is the better fit.',
        links: [
          { text: 'Rocket Money', href: '/compare/rocket-money' },
          { text: 'PocketGuard', href: '/compare/pocketguard' },
        ],
      },
      {
        type: 'h2',
        text: 'What the main options do well',
      },
      {
        type: 'p',
        text: 'Rocket Money and PocketGuard are popular because they take most of the work out of it. Rocket Money includes subscription detection on the free tier and adds bill negotiation and a cancellation concierge that handles the providers most people dread calling. PocketGuard puts subscription detection inside a full budgeting app across iOS, Android and web, with spending insights and a lifetime purchase option for users who want to avoid another monthly charge.',
        links: [
          { text: 'Rocket Money', href: '/compare/rocket-money' },
          { text: 'PocketGuard', href: '/compare/pocketguard' },
        ],
      },
      {
        type: 'p',
        text: 'On the manual side, Bobby is still one of the nicest Apple-only trackers, with polished design, Apple Watch support and a cheap one-time unlock. Subby offers an unlimited free tier. YNAB is overkill for subscriptions alone but excellent at what it was built for: teaching a budgeting method and giving committed users detailed control over every dollar.',
        links: [
          { text: 'Bobby', href: '/compare/bobby' },
          { text: 'Subby', href: '/compare/subby' },
          { text: 'YNAB', href: '/compare/ynab' },
        ],
      },
      {
        type: 'h2',
        text: 'How to choose',
      },
      {
        type: 'p',
        text: 'Start by deciding whether you are comfortable linking your bank. If not, you have already ruled out most of the market leaders. Then decide whether you want to enter subscriptions manually or have them found for you. If cutting waste is the goal, automatic discovery usually wins, because the forgotten subscriptions are where the money goes.',
      },
      {
        type: 'p',
        text: 'A good subscription tracker shows you the total, warns you before renewals so you can decide, and needs little attention otherwise. It should not become another subscription itself.',
      },
      {
        type: 'h2',
        text: 'Why Suprascribe fits',
      },
      {
        type: 'p',
        text: 'Suprascribe scans Gmail, Outlook, iCloud, or any IMAP inbox to find subscriptions automatically. It does not store email content, it never touches your bank, and the free tier lets you track unlimited subscriptions manually. The PRO upgrade (auto-discovery, renewal reminders, calendar view, quick unsubscribe) is a one-time payment.',
      },
      {
        type: 'callout',
        text: 'Suprascribe is free to use for manual tracking, with no bank access required. See how it compares to the rest on the compare page.',
        links: [{ text: 'compare page', href: '/compare' }],
      },
    ],
  },
  {
    slug: 'best-free-subscription-tracker-no-bank-account',
    topics: ['tools', 'privacy'],
    title: 'Best Free Subscription Tracker Without Bank Linking: 2026 Picks',
    metaTitle: 'Best Free Tracker Without Bank Linking',
    description:
      'The best free subscription trackers that do not require a bank account, compared on discovery, privacy, limits, and recurring fees.',
    publishedAt: '2026-08-23',
    updatedAt: '2026-09-08',
    readingTimeMin: 9,
    intro:
      'Many "free" subscription trackers cap your list, show ads, or want a bank login before they will find anything. These are the best picks for 2026 that avoid those catches.',
    faqQuestions: [
      'Is there a subscription tracker that does not require bank access?',
      'What is the best free app to track subscriptions?',
      'Is Suprascribe really free?',
    ],
    faq: [
      {
        question: 'Why avoid a tracker that requires bank linking?',
        answer:
          'Because the access is far out of proportion to the job. Plaid or Finicity hands over your entire transaction history, every coffee, transfer and medical payment, to find a handful of recurring charges. If an email-based tracker is breached, the exposure is a list of service names and prices; if a bank-linked one is breached, it is your financial history. Bank linking is also blind to any card you did not connect.',
      },
      {
        question: 'Is a spreadsheet better than a free tracker app?',
        answer:
          'It is more private and less likely to stay current. A sheet links to nothing and you control every field, but every new signup, price change and cancellation is a manual edit, and it cannot warn you before a renewal. It suits you if you are disciplined about upkeep and want zero third-party access, and it does not help if the problem you are solving is subscriptions you have forgotten.',
      },
    ],
    relatedSlugs: [
      'best-free-subscription-manager',
      'best-subscription-tracker-app',
      'subscription-tracker-spreadsheet-template',
    ],
    relatedPageLinks: [
      {
        href: '/subscription-tracker-without-bank-account',
        label: 'Tracker With No Bank Linking',
      },
      { href: '/compare', label: 'Compare All Trackers' },
      { href: '/subscription-cost-calculator', label: 'Subscription Cost Calculator' },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: The best free subscription tracker without bank linking finds subscriptions automatically without touching your financial accounts. Suprascribe leads for email-based auto-discovery with an unlimited free tier. Bobby is the best iOS-only manual tracker. Subby is the best ad-supported manual tracker. A spreadsheet is the most private option of all, but it cannot remind you before renewals.',
      },
      {
        type: 'p',
        text: '"Free subscription tracker" can mean many things. Some apps are free for five subscriptions, some are free if you type everything in by hand, and some are free only after you hand over your bank login so they can upsell you later. This guide covers trackers that are free to use and need no bank access.',
      },
      {
        type: 'h2',
        text: 'Why "no bank linking" matters',
      },
      {
        type: 'diagram',
        diagram: {
          kind: 'compare-columns',
          alt: 'A bank-linked tracker needs your full transaction history through Plaid or Finicity. A tracker that scans your inbox reads billing receipts only and never touches a financial account.',
          data: {
            left: {
              title: 'Needs your bank',
              points: [
                { text: 'Sees every transaction, not just subscriptions', good: false },
                { text: 'A breach exposes your financial history', good: false },
                { text: 'Blind to cards you did not connect', good: false },
                { text: 'Finds charges automatically', good: true },
              ],
            },
            right: {
              title: 'Reads your inbox',
              points: [
                { text: 'Sees billing receipts and nothing else', good: true },
                { text: 'A breach exposes service names and prices', good: true },
                { text: 'Catches charges on any card', good: true },
                { text: 'Finds charges automatically', good: true },
              ],
            },
          },
        },
      },
      {
        type: 'p',
        text: 'Bank-linked apps like Rocket Money and PocketGuard need access to your full transaction history through Plaid or Finicity. They see every coffee, every grocery shop and every transfer in order to find a few recurring charges.',
      },
      {
        type: 'p',
        text: 'A tracker that works without bank linking relies on your inbox instead. Every subscription sends receipts and renewal notices, so an inbox scan finds the same charges with far less access. The only data involved is the list of services you pay for.',
      },
      {
        type: 'image',
        image: {
          src: '/blog/autodiscovery-inbox-providers.png',
          alt: 'Connection screen offering Gmail, Outlook and iCloud, with no bank or card option',
          caption:
            'What a no-bank-linking tracker asks for: an inbox, not a financial account. Nothing on this screen connects to a bank.',
          width: 712,
          height: 801,
        },
      },
      {
        type: 'h2',
        text: 'The shortlist',
      },
      {
        type: 'table',
        table: {
          caption: 'Four ways to track subscriptions without linking a bank',
          rowHeaders: true,
          headers: ['Tool', 'Free tier', 'Discovery', 'Platform', 'Paid upgrade'],
          rows: [
            [
              'Suprascribe',
              'Unlimited, no credit card',
              'Email-based, no bank login',
              'Any browser, works as a PWA',
              'One-time, not monthly',
            ],
            [
              'Bobby',
              'Capped until you pay',
              'Manual only',
              'Apple devices only',
              '$2.99 one-time',
            ],
            [
              'Subby',
              'Unlimited, ad-supported',
              'Manual only',
              'Mobile only',
              'Small one-time purchase removes ads',
            ],
            ['A spreadsheet', 'Unlimited', 'Manual only', 'Anywhere you can open a sheet', 'None'],
          ],
        },
      },
      {
        type: 'h3',
        text: '1. Suprascribe: best free tracker with automatic discovery',
      },
      {
        type: 'p',
        text: 'Suprascribe is web-based, open source, and free for unlimited manual tracking. Connect Gmail or Outlook via OAuth, or iCloud and any other provider over IMAP, and it scans your inbox for subscription-related emails automatically. It needs no bank access, stores no email content and has no subscription cap. PRO adds renewal reminders and a calendar view for a one-time payment.',
        links: [{ text: 'Suprascribe', href: '/free-subscription-tracker' }],
      },
      {
        type: 'h3',
        text: '2. Bobby: best iOS manual tracker',
      },
      {
        type: 'p',
        text: 'Bobby is a polished, Apple-only tracker with a clean interface and a small one-time unlock ($2.99 for the All-in-one Pack). It is fully manual, so you enter every subscription yourself, and the free tier is capped until you buy the unlock. It suits iPhone users who want something simple and private.',
      },
      {
        type: 'h3',
        text: 'What Bobby does well',
      },
      {
        type: 'p',
        text: 'Bobby has long been the reference point for Apple-only subscription tracking. The design is polished and consistent across iPhone, iPad, Mac and Vision, and with Apple Watch support you can check renewals at a glance, which most trackers cannot match. The spend overview charts are clear, and the one-time unlock is fairly priced.',
      },
      {
        type: 'p',
        text: 'If your devices are all Apple and you prefer entering subscriptions yourself, Bobby is one of the nicest manual trackers available.',
        links: [{ text: 'Bobby', href: '/compare/bobby' }],
      },
      {
        type: 'h3',
        text: '3. Subby: best no-frills manual tracker',
      },
      {
        type: 'p',
        text: 'Subby is mobile-only and ad-supported, but the free tier is unlimited and the interface is straightforward. If you do not mind ads and want a simple manual tracker, it is a solid choice.',
      },
      {
        type: 'h3',
        text: 'What Subby does well',
      },
      {
        type: 'p',
        text: 'Subby is one of the most straightforward free trackers available. The interface is simple, the free tier really is unlimited, and the small one-time purchase to remove ads is fairly priced. It suits anyone who wants full manual control over their subscription list without signing up for another recurring service.',
      },
      {
        type: 'p',
        text: 'For a lightweight mobile tracker, Subby does what it promises. Android users who want a clean app that stays free, and can live with a few ads, will probably like it most.',
        links: [{ text: 'Subby', href: '/compare/subby' }],
      },
      {
        type: 'h3',
        text: '4. A spreadsheet: best for total control',
      },
      {
        type: 'p',
        text: 'A Google Sheets or Excel tracker costs nothing and links to nothing. The trade-off is upkeep: every new signup, price change, and cancellation is a manual edit, and a spreadsheet cannot ping you before a renewal. It is the most private option and the least likely to stay current.',
      },
      {
        type: 'h3',
        text: 'What a spreadsheet does well',
      },
      {
        type: 'p',
        text: 'A spreadsheet is the most private and flexible way to track subscriptions. Nothing is linked, nothing is shared, and you control every column and formula. If you enjoy building your own systems or do not want another account, a sheet works fine.',
      },
      {
        type: 'p',
        text: 'Building one also teaches you about your spending. Choosing the columns, converting costs to annual figures, and highlighting upcoming renewals amounts to a small financial audit, and some people find that maintaining the sheet keeps their subscriptions on their mind. Our spreadsheet template gives you the columns and formula to start from.',
        links: [
          { text: 'spreadsheet template', href: '/blog/subscription-tracker-spreadsheet-template' },
        ],
      },
      {
        type: 'h2',
        text: 'What "free" should mean',
      },
      {
        type: 'p',
        text: 'A free subscription tracker worth using should not do any of the following:',
      },
      {
        type: 'ul',
        items: [
          'Cap the free tier at a number most people exceed',
          'Require bank access before showing any value',
          'Lock basic features like reminders or sorting behind a paywall',
          'Charge a recurring fee for the privilege of tracking recurring fees',
        ],
      },
      {
        type: 'h2',
        text: 'Which one should you choose?',
      },
      {
        type: 'p',
        text: 'If you want automatic discovery without bank access, Suprascribe is the pick. If you live entirely on an iPhone and do not mind typing, Bobby is the nicer experience. If you want unlimited free tracking and do not mind ads, Subby works. If you want maximum privacy and are disciplined about upkeep, a spreadsheet is fine.',
      },
      {
        type: 'p',
        text: 'Avoid any tracker that makes you link your bank before it will help. Finding a few subscriptions does not require your entire transaction history.',
      },
      {
        type: 'callout',
        text: 'Suprascribe is free forever for manual tracking and finds subscriptions automatically by scanning your email, with no bank login and no monthly fee. Start for free or see how it compares to Rocket Money, Bobby, and the rest.',
        links: [
          { text: 'Start for free', href: '/login?tab=signup' },
          { text: 'see how it compares', href: '/compare' },
        ],
      },
    ],
  },
  {
    slug: 'track-subscriptions-automatically',
    topics: ['tools', 'discovery'],
    title: 'How to Track Subscriptions Automatically (Without a Spreadsheet)',
    metaTitle: 'Track Subscriptions Automatically',
    description:
      'How to track subscriptions automatically instead of typing them into a spreadsheet: the three sources that do the work for you, what each one misses, and a setup that stays current with a few minutes a month.',
    metaDescription:
      'Track subscriptions automatically instead of keeping a spreadsheet: the three sources that do it for you, what each misses, and a setup that stays current.',
    publishedAt: '2026-12-02',
    readingTimeMin: 7,
    intro:
      'A subscription list you keep by hand is accurate on the day you make it and wrong a few weeks later. Trials convert, prices change and new sign-ups never get typed in. Tracking subscriptions automatically means letting a source that already records every charge build the list for you. Here are the three sources, what each misses, and how to set one up so it stays current.',
    faqQuestions: [
      'How does auto-discovery work? Does it read all my emails?',
      'Is there a subscription tracker that does not require bank access?',
      'Which email providers are supported?',
    ],
    faq: [
      {
        question: 'Can I track subscriptions automatically without linking my bank?',
        answer:
          'Yes. Email-based trackers read the receipts and renewal notices in your inbox instead of your transaction history. Every subscription sends a receipt when it starts and usually when it renews, so the inbox has the same information a bank feed has, plus the actual service name, which a bank statement often hides behind labels like APPLE.COM/BILL.',
      },
      {
        question: 'Does an automatic tracker catch subscriptions I start after the first scan?',
        answer:
          'Only once a scan runs again. In Suprascribe you start scans yourself from the dashboard, so re-run one every month or two, or after a period when you signed up for several things. Anything new since the last scan, including trials, appears in the review list for you to confirm.',
      },
      {
        question: 'What will automatic subscription tracking miss?',
        answer:
          'It depends on the source. Email scanning misses anything that never sent you an email, such as an old direct debit or a gym paid in person. Bank feeds miss cards and accounts you did not connect. App-store lists only show what Apple or Google bill. A twice-yearly look at your bank statement covers the gaps.',
      },
    ],
    relatedSlugs: [
      'how-to-find-all-your-subscriptions',
      'subscription-tracker-spreadsheet-template',
      'what-is-a-subscription-tracker',
      'subscription-fatigue-statistics',
    ],
    relatedPageLinks: [
      { href: '/subscription-tracker-without-bank-account', label: 'Tracker With No Bank Linking' },
      { href: '/gmail-subscription-tracker', label: 'Gmail Subscription Tracker' },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: To track subscriptions without manual entry, let a source that already records every charge build the list. Your inbox is the most complete one, because every subscription emails a receipt, and reading it needs no bank access. Connect the inbox to a tracker, review what it finds, add the few charges that never email you, and turn on renewal reminders. Re-run the scan every month or two to pick up new sign-ups.',
      },
      {
        type: 'h2',
        text: 'Why a manual list falls behind',
      },
      {
        type: 'p',
        text: 'A spreadsheet or notes list only changes when you change it. Subscriptions change on their own schedule, and each change is small enough to skip writing down. After a few months the list shows what you were paying, not what you pay now.',
        links: [{ text: 'A spreadsheet', href: '/blog/subscription-tracker-spreadsheet-template' }],
      },
      {
        type: 'table',
        table: {
          caption: 'What happens to a manual list when a subscription changes',
          rowHeaders: true,
          headers: ['What changes', 'On a manual list', 'With an automatic source'],
          rows: [
            [
              'You start a free trial',
              'Only there if you remember to add it',
              'The welcome or receipt email is picked up',
            ],
            [
              'The trial converts to paid',
              'Still marked as free, if it is there at all',
              'The first paid receipt shows the real price',
            ],
            ['The price goes up', 'Shows the old price', 'Newer receipts show the new amount'],
            [
              'An annual plan renews',
              'Easy to miss, since it happens once a year',
              'The renewal notice or receipt is found',
            ],
            [
              'You sign up on a different device',
              'Usually never added',
              'The receipt reaches the same inbox',
            ],
          ],
        },
      },
      {
        type: 'p',
        text: 'Free trials matter most here. A trial costs nothing, so there is no reason to note it, and the charge that follows is the one people forget.',
        links: [{ text: 'Free trials', href: '/blog/how-to-cancel-free-trial-before-charged' }],
      },
      {
        type: 'h2',
        text: 'Three sources that can track subscriptions for you',
      },
      {
        type: 'p',
        text: 'Every automatic tracker reads one of three places. They differ in what they catch, what they miss and how much access they need:',
      },
      {
        type: 'table',
        table: {
          caption: 'Automatic subscription tracking sources compared',
          rowHeaders: true,
          headers: ['Source', 'How it finds subscriptions', 'What it misses', 'Access needed'],
          rows: [
            [
              'Bank feed (Rocket Money, PocketGuard)',
              'Spots repeating charges in your transactions',
              'Cards and accounts you did not connect; often shows APPLE.COM/BILL instead of the service',
              'Your full transaction history, via Plaid or similar',
            ],
            [
              'Email receipts (Suprascribe)',
              'Reads receipts, renewal notices and trial emails',
              'Anything that never emailed you, such as an old direct debit',
              'Read access to your inbox; no bank access',
            ],
            [
              'App-store lists (Apple, Google Play)',
              'Lists what the store bills you for',
              'Everything billed outside that store',
              'None beyond your store account',
            ],
          ],
        },
      },
      {
        type: 'p',
        text: 'App-store lists are free and already on your phone, but they show only part of the picture. A bank feed sees every card you connect and nothing else, and it needs access to every transaction you make to find a handful of subscriptions. Email covers the most ground for the least access, because the service that bills you also emails you, whichever card or store it charges.',
        links: [
          {
            text: 'App-store lists',
            href: '/blog/how-to-track-subscriptions-on-iphone-and-android',
          },
        ],
      },
      {
        type: 'h2',
        text: 'What your inbox already records',
      },
      {
        type: 'p',
        text: 'Subscription emails follow a predictable pattern across a subscription’s life. A tracker that reads them can follow each subscription from sign-up to cancellation:',
      },
      {
        type: 'table',
        table: {
          caption: 'Subscription emails and what each one tells a tracker',
          rowHeaders: true,
          headers: ['Email', 'What it tells you'],
          rows: [
            [
              'Welcome or first receipt',
              'The service, the plan, the price and when billing starts',
            ],
            [
              'Trial ending notice',
              'When a free trial is about to convert (not every service sends one)',
            ],
            [
              'Renewal receipt or notice',
              'That the subscription is still active, and its current price',
            ],
            ['Price change notice', 'The new amount and the date it applies'],
            ['Cancellation confirmation', 'That the subscription has ended, and when access stops'],
          ],
        },
      },
      {
        type: 'diagram',
        diagram: {
          kind: 'timeline',
          alt: 'The life of a subscription as an automatic tracker sees it: a receipt email at sign-up, a trial ending notice from some services, a reminder from your tracker a few days before renewal, and then the renewal charge.',
          caption: 'Each step leaves an email behind. The reminder is the step you add.',
          data: {
            events: [
              {
                date: 'Day 0',
                label: 'You sign up or start a trial',
                detail: 'A welcome or receipt email arrives. This is what the scan finds.',
              },
              {
                date: 'Before the trial ends',
                label: 'Trial ending notice',
                detail: 'Some services send one. Many do not, which is why the next step matters.',
              },
              {
                date: 'A few days before renewal',
                label: 'Your tracker reminds you',
                detail:
                  'Suprascribe PRO emails you before each renewal date, so you can keep or cancel.',
              },
              {
                date: 'Renewal date',
                label: 'The charge',
                detail: 'If you did nothing, this is when you pay for another month or year.',
                emphasis: true,
              },
            ],
          },
        },
      },
      {
        type: 'h2',
        text: 'How to set up automatic tracking',
      },
      {
        type: 'p',
        text: 'With Suprascribe the setup takes about ten minutes, most of it spent reviewing the results:',
      },
      {
        type: 'ol',
        items: [
          'Connect the inbox where your receipts arrive. Gmail and Outlook connect through OAuth with read-only access; iCloud and other providers connect over IMAP with an app-specific password you can revoke',
          'Run the scan. It looks only at subscription-related emails and takes a few minutes',
          'Review the list. Confirm what is right, fix any amount our system misread, and reject anything that is not a subscription',
          'Add the few charges that never email you, such as a gym paid by direct debit or an old standing order',
          'Turn on renewal reminders so you get an email before each charge',
          'Re-run the scan every month or two, or after a busy stretch of sign-ups, to pick up anything new',
        ],
      },
      {
        type: 'callout',
        text: 'Use the inbox your receipts actually go to. Many people sign up for services with an older personal address, and a scan of a newer inbox will miss everything sent to the old one. If receipts are split across two addresses, scan both.',
      },
      {
        type: 'h2',
        text: 'What still needs you',
      },
      {
        type: 'p',
        text: 'Automatic tracking keeps the list complete and current. It cannot tell you which subscriptions are worth keeping. That part takes a few minutes a month: look at the total, and for each charge ask whether you used it in the last 30 days. Twice a year, scan your bank statement for anything that never sends email, such as direct debits, and add it by hand.',
        links: [
          {
            text: 'scan your bank statement',
            href: '/blog/how-to-find-hidden-subscriptions-bank-statement',
          },
        ],
      },
      {
        type: 'table',
        table: {
          caption: 'How much upkeep each approach takes',
          rowHeaders: true,
          headers: ['Approach', 'Setup', 'Ongoing upkeep'],
          rows: [
            [
              'Spreadsheet',
              '30 to 90 minutes of searching',
              'An edit for every sign-up, price change and cancellation',
            ],
            [
              'Bank-linked app',
              'A few minutes to link accounts',
              'Low, but only covers the accounts you connected',
            ],
            [
              'Email-based tracker',
              'About ten minutes, mostly review',
              'A re-scan every month or two, plus a twice-yearly statement check',
            ],
          ],
        },
      },
      {
        type: 'h2',
        text: 'Privacy: what an email tracker can see',
      },
      {
        type: 'p',
        text: 'Connecting an inbox sounds like a lot to hand over, so it is worth knowing exactly what happens. Suprascribe gets read-only access, cannot send mail, and looks only at messages that match subscription patterns such as receipts and renewal notices. It saves the service name, price, billing cycle and dates it extracts. The emails themselves are never stored. The code is open source, so you can check this yourself.',
        links: [{ text: 'open source', href: '/open-source-subscription-tracker' }],
      },
      {
        type: 'p',
        text: 'Compare that with a bank feed, which hands a tracker every transaction you make, including rent, salary and medical bills, to find the same handful of subscriptions.',
      },
      {
        type: 'callout',
        text: 'Suprascribe is free for unlimited manual tracking and never asks for bank access. PRO adds inbox discovery, renewal reminders and Quick Unsubscribe for a one-time payment, so the tool that tracks your subscriptions is not one more of them.',
      },
    ],
  },
]
