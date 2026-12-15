import type { BlogPost } from '../types'

/**
 * Posts about how people manage subscriptions now: automatic trackers, rotating streaming plans,
 * bundled perks, cancellation traps and the small AI and storage plans that pile up.
 */
export const subscriptionHabits: BlogPost[] = [
  {
    slug: 'best-ai-subscription-trackers-no-bank-login',
    topics: ['tools', 'privacy', 'discovery'],
    title: 'Best AI subscription trackers, and which ones skip the bank login',
    metaTitle: 'AI Subscription Trackers Without Bank Login',
    description:
      'The automatic subscription trackers worth using in 2026, sorted by what they read to find your charges: your bank feed, your inbox, or a screenshot. Which ones never ask for a bank login, and what each costs.',
    metaDescription:
      'Automatic subscription trackers compared by what they read: bank feed, inbox or screenshots. Which skip the bank login, and what each one costs.',
    publishedAt: '2026-12-15',
    readingTimeMin: 8,
    intro:
      'Plenty of trackers now call themselves AI. What matters more is what the tool reads to find your subscriptions, because that decides both how complete the list is and how much of your financial life you hand over. Here are the options, grouped by that question.',
    faqQuestions: [
      'Is there a subscription tracker that does not require bank access?',
      'How does auto-discovery work? Does it read all my emails?',
      'Is my data safe and private?',
    ],
    faq: [
      {
        question: 'What does "AI" actually do in a subscription tracker?',
        answer:
          'Mostly pattern matching. A bank-linked app looks for charges that repeat at the same amount on a regular schedule. An email-based one reads receipts and pulls out the service name, price and billing cycle. A screenshot tool reads the text in an image you upload. The label matters less than the source: a clever model reading an incomplete source still gives you an incomplete list.',
      },
      {
        question: 'Is it safe to let a tracker read my email?',
        answer:
          'It depends on what the tool does with what it reads. Check three things: whether access is read-only, whether it stores the email content or only the fields it extracted, and whether you can revoke access from your Google or Microsoft account without asking the tool. An open source tracker lets you check all three in the code instead of a privacy policy.',
      },
      {
        question: 'Can a tracker find subscriptions without bank access or email access?',
        answer:
          'Only the ones you tell it about. Manual trackers and screenshot readers work from what you give them, so they never find a subscription you have forgotten. For automatic discovery you need a source that already holds every charge, and the inbox is the one that does not involve your bank.',
      },
    ],
    relatedSlugs: [
      'best-subscription-tracker-app',
      'best-free-subscription-tracker-no-bank-account',
      'track-subscriptions-automatically',
    ],
    relatedPageLinks: [
      { href: '/subscription-tracker-without-bank-account', label: 'Tracker Without Bank Access' },
      { href: '/rocket-money-alternative', label: 'Rocket Money Alternative' },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: Automatic trackers find subscriptions from one of three sources. Bank-linked apps such as Rocket Money and PocketGuard read your full transaction history through Plaid. Inbox-based tools such as Suprascribe and ReSubs read billing receipts. Upload-based tools such as SubX read statements or screenshots you hand them. If you want automatic discovery without a bank login, pick an inbox-based tool, and check that it does not store the email it reads.',
      },
      {
        type: 'p',
        text: 'A subscription tracker is only as good as its list, and the list is only as good as the source. Rocket Money, ReSubs and Suprascribe can all fairly be called automatic, yet they read completely different things to get there. Ask what a tracker reads before you ask how smart it is.',
      },
      {
        type: 'h2',
        text: 'What an automatic tracker reads',
      },
      {
        type: 'table',
        table: {
          caption: 'The three sources automatic trackers work from',
          rowHeaders: true,
          headers: ['Source', 'What it sees', 'What it misses', 'Examples'],
          rows: [
            [
              'Bank feed (Plaid, Finicity)',
              'Every transaction on the accounts you connect',
              'Cards you did not connect; the real service behind APPLE.COM/BILL',
              'Rocket Money, PocketGuard, Unsubby',
            ],
            [
              'Inbox',
              'Receipts and renewal notices, with the service name, price and cycle',
              'Charges that never send email, such as an old direct debit',
              'Suprascribe, ReSubs',
            ],
            [
              'Uploads (statements, screenshots)',
              'Whatever you photograph or upload',
              'Anything you did not think to upload',
              'SubX',
            ],
          ],
        },
      },
      {
        type: 'p',
        text: 'The bank feed is the obvious source, and the most invasive one. To find a $10 charge, the app takes a copy of your salary, your rent and your pharmacy receipts. It also only sees the accounts you connected, so a subscription on a partner card or an old credit card stays invisible.',
      },
      {
        type: 'p',
        text: 'The inbox gets a similar list from far less data, because the company that bills you also emails you, whichever card or store it charges. A receipt names the actual service, where a bank statement often shows a code like APPLE.COM/BILL or PAYPAL *.',
        links: [
          {
            text: 'a code like APPLE.COM/BILL',
            href: '/blog/how-to-find-hidden-subscriptions-bank-statement',
          },
        ],
      },
      {
        type: 'diagram',
        diagram: {
          kind: 'compare-columns',
          alt: 'A bank-linked tracker reads every transaction on the accounts you connect and misses other cards. An inbox-based tracker reads billing receipts only, catches charges on any card, and misses anything that never sent an email.',
          caption: 'Both find charges automatically. They differ in how much they take to do it.',
          data: {
            left: {
              title: 'Reads your bank feed',
              points: [
                { text: 'Finds recurring charges automatically', good: true },
                { text: 'Copies every transaction you make', good: false },
                { text: 'Blind to cards you did not connect', good: false },
                { text: 'Shows APPLE.COM/BILL, not the service', good: false },
              ],
            },
            right: {
              title: 'Reads your inbox',
              points: [
                { text: 'Finds recurring charges automatically', good: true },
                { text: 'Reads billing receipts only', good: true },
                { text: 'Catches charges on any card or store', good: true },
                { text: 'Misses charges that never emailed you', good: false },
              ],
            },
          },
        },
      },
      {
        type: 'h2',
        text: 'The trackers, by source',
      },
      {
        type: 'table',
        table: {
          caption: 'Automatic subscription trackers compared (pricing checked September 2026)',
          rowHeaders: true,
          headers: ['Tracker', 'Reads', 'Bank login', 'Price'],
          rows: [
            [
              'Suprascribe',
              'Inbox (Gmail, Outlook, iCloud, any IMAP)',
              'Never',
              'Free unlimited manual tracking; PRO is a one-time payment',
            ],
            [
              'ReSubs',
              'Gmail import, screenshots',
              'Never',
              'Capped free tier; Premium $3.99 to $7.99 a month or $17.99 a year',
            ],
            ['SubX', 'Statements and screenshots you upload', 'Never', 'Free; one-time PRO'],
            [
              'Rocket Money',
              'Bank feed via Plaid',
              'Required',
              'Free detection; Premium $7 to $14 a month',
            ],
            [
              'PocketGuard',
              'Bank feed',
              'Required',
              '$12.99 a month, $74.99 a year or $149.99 lifetime',
            ],
          ],
        },
      },
      {
        type: 'h3',
        text: 'Suprascribe',
        badge: 'No bank login',
      },
      {
        type: 'p',
        text: 'Suprascribe connects to Gmail and Outlook over read-only OAuth, and to iCloud or any other provider over IMAP with an app-specific password you can revoke. Our system looks only at messages that match billing patterns, extracts the service, amount, cycle and dates, and does not store the email itself. You review every result before it lands in your list. Manual tracking is free with no cap, PRO is a one-time payment, and the code is open source.',
        links: [{ text: 'the code is open source', href: '/open-source-subscription-tracker' }],
      },
      {
        type: 'image',
        image: {
          src: '/blog/autodiscovery-inbox-providers.png',
          alt: 'Connection screen offering Gmail, Outlook and iCloud, with no bank or card option',
          caption: 'What Suprascribe asks for: an inbox. There is no bank or card option anywhere.',
          width: 712,
          height: 801,
        },
      },
      {
        type: 'h3',
        text: 'ReSubs',
      },
      {
        type: 'p',
        text: 'ReSubs brings email discovery to a phone app, with Gmail import and extraction from billing emails and screenshots. It does not need your bank. The catch is cost: Gmail import sits behind a recurring Premium plan, and the free tier caps how many subscriptions you can track.',
        links: [{ text: 'ReSubs', href: '/compare/resubs' }],
      },
      {
        type: 'h3',
        text: 'SubX',
      },
      {
        type: 'p',
        text: 'SubX is an Android tracker whose Magic Finder parses bank statements, documents and screenshots you upload. You keep control of what it sees, since it only reads what you give it. That also means it only finds what you already thought to upload.',
        links: [{ text: 'SubX', href: '/compare/subx' }],
      },
      {
        type: 'h3',
        text: 'Rocket Money and PocketGuard',
      },
      {
        type: 'p',
        text: 'Both detect subscriptions from a connected bank feed and both do it well. Rocket Money includes detection on its free tier and adds a cancellation concierge on Premium. PocketGuard is a fuller budgeting app with a lifetime option. If you want budgeting as well as tracking and you are comfortable linking accounts, either is a reasonable choice. If the bank login is the part you object to, neither works for you.',
        links: [
          { text: 'Rocket Money', href: '/compare/rocket-money' },
          { text: 'PocketGuard', href: '/compare/pocketguard' },
        ],
      },
      {
        type: 'h2',
        text: 'Five questions to ask before you connect anything',
      },
      {
        type: 'ol',
        items: [
          'What does it read: a bank feed, an inbox, or only what I upload?',
          'Is access read-only, and can I revoke it from my Google, Microsoft or bank settings without contacting the company?',
          'Does it store the raw data, or only the fields it extracted?',
          'Can I check any of this in the source code, or only in a privacy policy?',
          'Is the tracker itself a monthly subscription?',
        ],
      },
      {
        type: 'callout',
        text: 'The last question is easy to skip. A tracker that bills you every month adds one more line to the list you are trying to shorten, and it has a reason to keep you paying even after the audit is done.',
      },
      {
        type: 'h2',
        text: 'Which one to pick',
      },
      {
        type: 'p',
        text: 'If you want budgeting too and do not mind linking a bank, Rocket Money or PocketGuard. If you live on your phone and will pay monthly for import, ReSubs. If you want the forgotten subscriptions found automatically without a bank login or a monthly fee, Suprascribe. Whichever you choose, add the few charges that never email you by hand: a gym paid by direct debit is the usual one.',
      },
      {
        type: 'callout',
        text: 'Suprascribe is free for unlimited manual tracking and never asks for bank access. PRO adds inbox discovery, renewal reminders and Quick Unsubscribe for a one-time payment.',
      },
    ],
  },
  {
    slug: 'subscription-cycling-streaming-software',
    topics: ['streaming', 'money', 'cancel'],
    title: 'How to subscription cycle your streaming and software bills',
    metaTitle: 'Subscription Cycling: Rotate & Save',
    description:
      'Subscription cycling means keeping one or two streaming or software plans at a time and rotating the rest month by month. How to plan the rotation, when to pause instead of cancel, and what it saves over a year.',
    metaDescription:
      'Subscription cycling: keep one or two streaming or software plans at a time and rotate the rest. How to plan it, when to pause, and what it saves.',
    publishedAt: '2026-12-15',
    readingTimeMin: 7,
    intro:
      'Most people do not watch four streaming services at once. They watch one show on one service, then move on, while the other three keep billing. Subscription cycling turns that habit into a plan: hold one or two services at a time and rotate the rest.',
    faqQuestions: [
      'How do I calculate my total monthly subscription cost?',
      'How do I stop free trials from turning into paid subscriptions?',
    ],
    faq: [
      {
        question: 'Do I lose my profiles and history if I cancel and come back later?',
        answer:
          'Usually not, if you come back within a few months. Netflix keeps profiles and viewing history for 10 months after cancellation. Most streamers keep watchlists for a while too, and cancelling Spotify Premium never deletes anything because the account drops to the free tier. Check the specific service if you plan a long gap.',
      },
      {
        question: 'Is pausing better than cancelling?',
        answer:
          'Only when you know which month you will come back. A pause keeps your account and payment method in place and restarts billing by itself, which is convenient when planned and expensive when forgotten. If you are not sure when you will return, cancel. Resubscribing takes a minute.',
      },
      {
        question: 'Does cycling work with annual plans?',
        answer:
          'Not well. An annual plan is cheaper per month but only if you use it all year. Cycling suits monthly plans. Keep annual billing for the one or two services you use every week, and rotate everything else monthly.',
      },
    ],
    relatedSlugs: [
      'how-to-cancel-netflix-subscription',
      'subscription-fatigue-statistics',
      'cancel-subscriptions-android',
    ],
    relatedPageLinks: [
      { href: '/subscription-cost-calculator', label: 'Subscription Cost Calculator' },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: Keep one or two streaming or software subscriptions at a time and rotate the rest month by month. Cancel as soon as you subscribe, since most services let you keep access to the end of the paid period. Pause only when you know the month you will return. Four $15 services held all year cost $720; cycling them one at a time costs $180.',
      },
      {
        type: 'p',
        text: 'Cancelling has become ordinary. In the figures TechRT collected for its 2026 roundup, 52% of consumers had cancelled a subscription in the past year and 58% had paused one. People are already leaving and coming back. Cycling is the same behaviour with a calendar attached, so you decide in advance which service gets your money each month.',
        links: [
          {
            text: 'TechRT collected for its 2026 roundup',
            href: '/blog/subscription-fatigue-statistics',
          },
        ],
      },
      {
        type: 'h2',
        text: 'What cycling saves',
      },
      {
        type: 'p',
        text: 'Take four streaming services at $15 a month each. The numbers below are an example, so swap in your own prices:',
      },
      {
        type: 'table',
        table: {
          caption: 'Four $15 services: holding all of them versus rotating',
          rowHeaders: true,
          headers: ['Approach', 'Services paid each month', 'Cost per year', 'Saved'],
          rows: [
            ['Hold all four', '4', '$720', 'Nothing'],
            ['Cycle two at a time', '2', '$360', '$360'],
            ['Cycle one at a time', '1', '$180', '$540'],
          ],
        },
      },
      {
        type: 'p',
        text: 'You still watch everything you would have watched. You just watch it in a different order, a season at a time.',
      },
      {
        type: 'h2',
        text: 'How to plan the rotation',
      },
      {
        type: 'ol',
        items: [
          'List every streaming and software subscription you pay for, with price and renewal date',
          'Mark the one or two you use every week. Those stay, and they are the only candidates for annual billing',
          'For the rest, write down what you actually want from each: a show, a sports season, a project that needs a tool',
          'Put each one in a month on a calendar. Big releases and sports seasons decide the order',
          'Subscribe at the start of its month and cancel the same day. You keep access until the period ends',
          'At the end of the month, check the next one on the calendar and subscribe to that',
        ],
      },
      {
        type: 'callout',
        text: 'Cancelling right after you subscribe is the trick that makes cycling safe. Netflix, Disney+, Max, Hulu, Spotify and most app-store subscriptions keep your access until the paid period ends, so cancelling on day one costs nothing and removes the chance of a forgotten renewal.',
      },
      {
        type: 'diagram',
        diagram: {
          kind: 'timeline',
          alt: 'A sample four-month rotation: Netflix in January for a new season, Max in February, Disney+ in March, and Peacock in April for a sports season. Each is cancelled on the day it starts, so it ends by itself.',
          caption: 'One service per month, each cancelled on the day it starts.',
          data: {
            events: [
              {
                date: 'January',
                label: 'Netflix for the new season',
                detail:
                  'Subscribe on the 1st, cancel the same day. Access runs to the end of the month.',
              },
              {
                date: 'February',
                label: 'Max',
                detail: 'Catch up on the shows saved over winter.',
              },
              {
                date: 'March',
                label: 'Disney+',
                detail: 'Check whether a Hulu bundle changes the cancel path.',
              },
              {
                date: 'April',
                label: 'Peacock for a sports season',
                detail: 'The kind of signup that gets forgotten once the event ends.',
                emphasis: true,
              },
            ],
          },
        },
      },
      {
        type: 'h2',
        text: 'Pause or cancel?',
      },
      {
        type: 'p',
        text: 'Some services offer a pause instead of a cancel. Google Play lets you pause many Android subscriptions for one week to three months, and Audible sometimes offers a pause in its cancel flow. Apple has no equivalent. A pause sounds like the cautious choice, but it restarts billing on its own date, whether or not you remember.',
        links: [{ text: 'Google Play lets you pause', href: '/blog/cancel-subscriptions-android' }],
      },
      {
        type: 'table',
        table: {
          caption: 'When to pause and when to cancel',
          rowHeaders: true,
          headers: ['Situation', 'Do this', 'Why'],
          rows: [
            [
              'You know the month you will come back',
              'Pause, if offered',
              'Keeps settings and restarts on schedule',
            ],
            [
              'You might come back, someday',
              'Cancel',
              'A forgotten pause bills you; resubscribing takes a minute',
            ],
            [
              'The service deletes data on cancel',
              'Pause, or export first',
              'Protects playlists, files or progress',
            ],
            [
              'It is an annual plan',
              'Let it run, then cancel before renewal',
              'Annual plans rarely refund',
            ],
          ],
        },
      },
      {
        type: 'h2',
        text: 'Software works the same way',
      },
      {
        type: 'p',
        text: 'Design tools, VPNs, language apps and AI assistants are often needed for a project, not all year. Pay monthly while the project runs and cancel when it ends. Watch for annual commitments billed monthly: Adobe charges 50% of the remaining contract to leave one early, so a plan you meant to cycle can cost more than holding it.',
        links: [
          {
            text: 'Adobe charges 50% of the remaining contract',
            href: '/blog/how-to-cancel-adobe',
          },
        ],
      },
      {
        type: 'h2',
        text: 'Where cycling goes wrong',
      },
      {
        type: 'ul',
        items: [
          "Price rises hit returning subscribers at the new rate. Netflix raised every US plan in March 2026, so a rejoin costs today's price, not the one you left at",
          'Bundles do not cycle cleanly. Cancelling one part of a Disney+ and Hulu bundle can end both, or neither',
          'Free trials are usually first-time only, so do not plan a rotation around them',
          'Every rejoin is a new signup with a new renewal date, and those dates are easy to lose track of',
        ],
        links: [
          {
            text: 'Netflix raised every US plan in March 2026',
            href: '/blog/netflix-price-increase-2026',
          },
        ],
      },
      {
        type: 'p',
        text: 'The last point is why cycling needs a list. Each rejoin starts a fresh billing date, and after a few months it is hard to remember which service is live. A tracker with every renewal date on it, and a reminder a few days before each one, keeps the rotation honest.',
      },
      {
        type: 'p',
        text: "Quick Unsubscribe takes you straight to each service's cancel page, which makes the cancel-on-day-one habit a ten-second job.",
      },
      {
        type: 'callout',
        text: 'Suprascribe is free for manual subscription tracking and needs no bank access. PRO finds the subscriptions you have forgotten by scanning your inbox and reminds you before each renewal, for a one-time payment.',
      },
    ],
  },
  {
    slug: 'paying-twice-bundle-perks-audit',
    topics: ['money', 'discovery', 'streaming'],
    title: 'Are you paying twice? How to audit hidden perks in your bank, phone and retail bundles',
    metaTitle: 'Paying Twice? Audit Your Bundle Perks',
    description:
      'Phone plans, credit cards, retail memberships and software bundles now include streaming, storage and AI tools. How to find the perks you already have and cancel the duplicates you are paying for separately.',
    metaDescription:
      'Phone plans, cards and memberships now bundle streaming, storage and AI tools. How to find the perks you have and cancel the duplicates.',
    publishedAt: '2026-12-15',
    readingTimeMin: 7,
    intro:
      'A phone plan with Netflix included. A retail membership that comes with a streaming service. A software suite that now includes an AI assistant. Bundles are everywhere, and the easiest way to waste money on them is to keep paying for something a bundle already gives you.',
    faqQuestions: [
      'How do I find duplicate subscriptions in my household?',
      "Can I track my family's subscriptions in one place?",
    ],
    faq: [
      {
        question: 'If my phone plan includes Netflix, do I still pay for my old Netflix account?',
        answer:
          'Often yes, until you activate the perk. Carrier perks usually have to be linked to a Netflix account through the carrier, and until you do that your existing Netflix billing carries on as before. Activate the perk, link it to your current account so you keep your profiles, then check the next Netflix receipt to confirm the direct charge stopped.',
      },
      {
        question: 'What happens to a bundled perk if I switch phone plans?',
        answer:
          'It usually ends with the plan, and the service either stops or switches to billing you directly. That is the moment a perk turns into a forgotten subscription. Before you change plans, note every perk attached to the old one and decide what to do with each.',
      },
      {
        question: 'Are bundles a good deal?',
        answer:
          "When you would pay for every part anyway, yes. When the bundle adds services you would never have chosen, it raises the total you pay to keep the one you wanted. Bundled subscribers hold 6.2 subscriptions on average, 82% more than people who subscribe directly, according to the figures in TechRT's 2026 roundup.",
      },
    ],
    relatedSlugs: [
      'how-to-cancel-apple-tv-plus',
      'how-to-cancel-disney-plus',
      'how-to-find-all-your-subscriptions',
    ],
    relatedPageLinks: [
      { href: '/subscription-tracking-for-families', label: 'Subscription Tracking for Families' },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: List what each bundle you hold includes: your phone plan, your credit cards, retail memberships like Amazon Prime or Walmart+, and software suites like Apple One or Microsoft 365. Compare that with what you pay for directly. Every match is a duplicate. Activate the perk, link it to your existing account, then cancel the direct subscription and check the next receipt.',
      },
      {
        type: 'p',
        text: "Bundles grew because they keep customers. TechRT's 2026 roundup found that bundled subscribers hold 6.2 subscriptions on average, 82% more than people who subscribe directly. Some of those extra subscriptions are duplicates: the same service, paid for once through a bundle and again on a card.",
        links: [{ text: "TechRT's 2026 roundup", href: '/blog/subscription-fatigue-statistics' }],
      },
      {
        type: 'h2',
        text: 'Where hidden perks live',
      },
      {
        type: 'table',
        table: {
          caption:
            'Common bundles and the kinds of perk they include (offers change, so check your own plan)',
          rowHeaders: true,
          headers: ['Bundle', 'Perks it can include', 'Where to check'],
          rows: [
            [
              'Phone plan',
              'Netflix, Apple TV+, Disney+, Hulu or Max on some US carrier plans',
              'Carrier app or account page, under perks or add-ons',
            ],
            [
              'Credit card',
              'Monthly streaming or news credits, phone insurance, extended warranties',
              'Card benefits guide; the card issuer app',
            ],
            [
              'Retail membership',
              'Prime Video and Amazon Music with Prime; Paramount+ or Peacock with Walmart+; Peacock with Instacart+',
              'Membership settings on the retailer site',
            ],
            [
              'Software suite',
              'iCloud+ storage in Apple One; 1 TB of OneDrive and Copilot in Microsoft 365; EA Play in Game Pass Ultimate',
              'Apple Subscriptions; account.microsoft.com/services',
            ],
            [
              'Bank account tier',
              'Partner subscriptions on some premium current accounts and fintech plans',
              'The plan comparison page in your banking app',
            ],
          ],
        },
      },
      {
        type: 'h2',
        text: 'The four duplicates people find most',
      },
      {
        type: 'ul',
        items: [
          'A phone plan that includes Netflix, next to a Netflix account still billed to a card',
          'Apple One, which includes iCloud+, next to a separate iCloud+ storage plan left over from before',
          'Microsoft 365 with 1 TB of OneDrive, next to a paid Dropbox or Google One plan holding the same files',
          'Amazon Prime with Prime Video and Amazon Music, next to a separate music service nobody in the house uses',
        ],
        links: [
          { text: 'Apple One', href: '/blog/how-to-cancel-apple-tv-plus' },
          { text: 'Microsoft 365', href: '/blog/how-to-cancel-microsoft-365' },
        ],
      },
      {
        type: 'h2',
        text: 'How to run the audit',
      },
      {
        type: 'ol',
        items: [
          'List every bundle you hold: phone plan, each credit card, retail memberships, software suites, and your bank account tier',
          'Open each one and write down every perk it includes, activated or not',
          'List every subscription you pay for directly, with the price and how it is billed',
          'Match the two lists. Any service that appears in both is a duplicate',
          'For each duplicate, activate the perk and link it to the account you already have, so you keep your profiles and history',
          'Cancel the direct subscription, then check the next billing date to confirm nothing was charged',
        ],
      },
      {
        type: 'callout',
        text: 'Activate before you cancel. If you cancel the direct subscription first, you can end up with a new, empty account under the perk and lose the profiles, playlists or files tied to the old one.',
      },
      {
        type: 'diagram',
        diagram: {
          kind: 'cancel-path',
          alt: 'What to do when a service appears both in a bundle and as a direct subscription: if the perk is not activated, activate and link it first; if it is a household plan, check who else uses it; if the bundle is ending soon, keep the direct plan; otherwise cancel the direct subscription.',
          caption: 'Every duplicate ends in one cancellation. The order matters.',
          data: {
            question: 'You found a service in a bundle and on your card. What next?',
            branches: [
              {
                condition: 'The perk is not activated yet',
                action:
                  'Activate it and link it to your existing account, then cancel the direct plan',
              },
              {
                condition: 'Someone else in the household pays for it',
                action: 'Agree which account keeps it before anyone cancels',
                href: '/subscription-tracking-for-families',
              },
              {
                condition: 'The bundle ends soon or you are switching plans',
                action: 'Keep the direct plan and cancel the bundle perk instead',
              },
              {
                condition: 'The perk is active and you use it',
                action: 'Cancel the direct subscription',
                href: '/blog/how-to-cancel-subscriptions',
              },
            ],
          },
        },
      },
      {
        type: 'h2',
        text: 'Bundles that cost more than they save',
      },
      {
        type: 'p',
        text: 'A bundle saves money when you would have paid for every part anyway. When it adds services you would never have chosen, it raises what you pay to keep the one you wanted. Before you upgrade a phone plan or card for its perks, add up what you would pay for just the parts you use and compare.',
      },
      {
        type: 'p',
        text: 'Watch the exit too. A perk attached to a phone plan or card usually ends when you change plans, and the service may then start billing you directly. That is how a perk turns into a forgotten subscription.',
      },
      {
        type: 'h2',
        text: 'Keep the list current',
      },
      {
        type: 'p',
        text: 'Duplicates come back every time a bundle changes. A live list of every subscription, including the ones a bundle covers, shows a new duplicate the moment it appears. Most bundled services still send email when they start, renew or change, so an inbox scan finds them alongside the ones you pay for directly.',
        links: [
          { text: 'an inbox scan finds them', href: '/blog/how-to-find-all-your-subscriptions' },
        ],
      },
      {
        type: 'callout',
        text: 'Suprascribe is free for manual subscription tracking and needs no bank access. PRO scans your inbox for the subscriptions you have forgotten and reminds you before each renewal, for a one-time payment.',
      },
    ],
  },
  {
    slug: 'subscription-dark-patterns-virtual-cards',
    topics: ['policy', 'cancel', 'money'],
    title:
      'How to spot subscription dark patterns, and use virtual cards to stop unwanted renewals',
    metaTitle: 'Subscription Dark Patterns & Virtual Cards',
    description:
      'The tricks subscription sign-ups and cancel flows use to keep you paying, how to spot each one, and how virtual cards, reminders and consumer protection rules stop renewals you did not want.',
    metaDescription:
      'The tricks sign-up and cancel flows use to keep you paying, and how virtual cards, reminders and consumer law stop unwanted renewals.',
    publishedAt: '2026-12-15',
    readingTimeMin: 8,
    intro:
      'A dark pattern is a design choice that gets you to do something you would not choose with full information: start a trial that converts to paid without a reminder, or give up halfway through a cancel flow. Subscriptions are full of them. Here is how to recognise each one, and the tools that stop the charge even when the design wins.',
    faqQuestions: [
      'How do I stop free trials from turning into paid subscriptions?',
      'How do I cancel a subscription I forgot about?',
    ],
    faq: [
      {
        question: 'Does closing a virtual card cancel my subscription?',
        answer:
          'No. It stops the money, not the contract. The merchant may keep trying to charge, suspend your account, or in rare cases treat the unpaid amount as a debt. Cancel the subscription properly first and use the closed card as a backstop in case the cancellation does not stick.',
      },
      {
        question: 'Can I use a virtual card for App Store or Google Play subscriptions?',
        answer:
          'You can, but it is less useful. Apple and Google charge every subscription on your account to the same card, so a merchant-locked card ends up locked to Apple or Google, not to the one app. Cancel app-store subscriptions in Settings on iPhone or in the Play Store instead.',
      },
      {
        question: 'Is a confusing cancel flow illegal?',
        answer:
          'In some places, sometimes. In the US, ROSCA requires a simple way to stop recurring charges, and the FTC has used it against companies with obstructive flows. California requires online cancellation for services you joined online. Germany has required a cancellation button on websites since July 2022. Enforcement varies, so keep records either way.',
      },
    ],
    relatedSlugs: [
      'ftc-click-to-cancel-rule-2026',
      'how-to-cancel-free-trial-before-charged',
      'how-to-cancel-amazon-prime',
    ],
    relatedPageLinks: [{ href: '/free-subscription-tracker', label: 'Free Subscription Tracker' }],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: Watch for trials that ask for a card up front, pre-ticked renewals, prices shown per week, cancel flows hidden behind phone calls, and retention screens that look like confirmations. Defend with three layers: a reminder before every renewal, a merchant-locked virtual card for trials, and a written record of every cancellation for disputes.',
      },
      {
        type: 'p',
        text: 'The FTC documented these designs in its 2022 report, "Bringing Dark Patterns to Light", and subscription traps were a large part of it. Regulators have acted since: in September 2025 Amazon agreed to pay $2.5 billion to settle the FTC\'s case over how it enrolled people in Prime and made cancelling hard. The patterns are still common, though, so it pays to recognise them.',
        links: [{ text: 'made cancelling hard', href: '/blog/how-to-cancel-amazon-prime' }],
      },
      {
        type: 'h2',
        text: 'The dark patterns to watch for',
      },
      {
        type: 'table',
        table: {
          caption: 'Common subscription dark patterns and how to beat each one',
          rowHeaders: true,
          headers: ['Pattern', 'What it looks like', 'What to do'],
          rows: [
            [
              'Card-first free trial',
              'A free trial that needs a card and converts automatically',
              'Cancel on day one if access continues, or use a virtual card',
            ],
            [
              'Pre-ticked renewal',
              'Auto-renew or an add-on already selected at checkout',
              'Read every checkbox before paying',
            ],
            [
              'Price per week',
              '$4.99 a week shown where you expect a monthly price',
              'Multiply by 52: $4.99 a week is $259 a year',
            ],
            [
              'Roach motel',
              'Sign up online in two clicks; cancel only by phone or in person',
              'Cancel in writing and keep proof; cite your state law',
            ],
            [
              'Confirmshaming',
              'A decline button that reads "No, I like paying full price"',
              'Ignore the wording and click it',
            ],
            [
              'Retention maze',
              'Offers, pauses and surveys that look like the final step',
              'Keep going until you see a stated end date',
            ],
            [
              'Silent conversion',
              'A discounted first year that renews at full price with no reminder',
              'Set your own reminder a week before',
            ],
          ],
        },
      },
      {
        type: 'p',
        text: 'Weekly pricing deserves a second look. It is common in phone apps for photo editing, VPNs and fitness, and it makes a $260-a-year plan look like a coffee. Always convert to a yearly figure before you agree.',
      },
      {
        type: 'h2',
        text: 'Layer 1: a reminder before every renewal',
      },
      {
        type: 'p',
        text: 'Most unwanted renewals are not tricks at all. They are renewals you forgot. A reminder a few days before each charge, tied to the subscription and not a calendar entry you can swipe away, turns each renewal into a decision. For a free trial, cancel at least 24 hours before it ends, or on day one if the service lets you keep access.',
        links: [
          {
            text: 'cancel at least 24 hours before it ends',
            href: '/blog/how-to-cancel-free-trial-before-charged',
          },
        ],
      },
      {
        type: 'h2',
        text: 'Layer 2: virtual cards',
      },
      {
        type: 'p',
        text: 'A virtual card is a separate card number that charges your real account. You can create one per merchant, cap how much it can spend, and close it without touching your main card. Privacy.com offers merchant-locked cards in the US, Revolut offers disposable virtual cards in the UK and EU, and Capital One gives its US cardholders virtual card numbers.',
      },
      {
        type: 'table',
        table: {
          caption: 'Which virtual card setting to use',
          rowHeaders: true,
          headers: ['Situation', 'Card setting', 'Effect'],
          rows: [
            [
              'A free trial you might keep',
              'Merchant-locked, spend limit of $1',
              'The first real charge fails until you decide',
            ],
            [
              'A one-off purchase that asks for a card',
              'Single-use or disposable',
              'Any later charge is declined',
            ],
            [
              'A subscription you plan to keep',
              'Merchant-locked, limit at the plan price',
              'A surprise price rise is declined',
            ],
            ['A merchant you have cancelled', 'Close the card', 'Charges after cancelling fail'],
          ],
        },
      },
      {
        type: 'callout',
        text: 'A declined card stops the money, not the contract. Cancel the subscription properly too, or the company can suspend your account, keep retrying, or in rare cases pass the balance to collections.',
      },
      {
        type: 'p',
        text: 'Virtual cards help least with Apple and Google billing. Every app-store subscription is charged to the same card on your account, so a merchant-locked card ends up locked to Apple or Google, not to the one app you want to control.',
        links: [{ text: 'Apple', href: '/blog/cancel-subscriptions-iphone' }],
      },
      {
        type: 'h2',
        text: 'Layer 3: consumer protection rules',
      },
      {
        type: 'p',
        text: 'When a company stalls your cancellation, the law gives you something to cite. The federal Click-to-Cancel rule was vacated in 2025 and is being revived, but other rules still apply:',
        links: [{ text: 'Click-to-Cancel rule', href: '/blog/ftc-click-to-cancel-rule-2026' }],
      },
      {
        type: 'ul',
        items: [
          'ROSCA, the US federal law requiring clear terms, consent, and a simple way to stop recurring charges',
          'State automatic renewal laws. California requires online cancellation for anything you signed up for online',
          'In the EU, a 14-day right of withdrawal for most online purchases',
          'In Germany, a mandatory cancellation button on websites that sell subscriptions, since July 2022',
        ],
      },
      {
        type: 'diagram',
        diagram: {
          kind: 'cancel-path',
          alt: 'What to do when a cancellation is not working: if the cancel flow keeps offering deals, keep declining until an end date appears; if the company insists on a phone call, send a written cancellation; if you were charged after cancelling, dispute the charge with your card issuer; if the trial is still running, cancel now and close the virtual card.',
          caption: 'Every route ends with written proof.',
          data: {
            question: 'Your cancellation is not going through. Which situation are you in?',
            branches: [
              {
                condition: 'The flow keeps showing offers and surveys',
                action: 'Keep declining until a screen states the end date, then screenshot it',
              },
              {
                condition: 'The company insists on a phone call',
                action: 'Send a dated written cancellation that cites ROSCA and your state law',
                href: '/blog/ftc-click-to-cancel-rule-2026',
              },
              {
                condition: 'You were charged after cancelling',
                action: 'Dispute the charge with your card issuer and attach your proof',
              },
              {
                condition: 'A trial is still running on a virtual card',
                action: 'Cancel now, then close or pause the card',
                href: '/blog/how-to-cancel-free-trial-before-charged',
              },
            ],
          },
        },
      },
      {
        type: 'h2',
        text: 'Keep a record of every cancellation',
      },
      {
        type: 'p',
        text: 'Screenshot the confirmation screen, keep the confirmation email, and note the date. A dispute with your card issuer goes much faster with proof, and without it you are relying on the company to admit the mistake.',
      },
      {
        type: 'p',
        text: "Quick Unsubscribe takes you straight to each service's own cancel page, past the help-centre search where many cancel links are buried.",
      },
      {
        type: 'callout',
        text: 'Suprascribe is free for manual subscription tracking and needs no bank access. PRO finds forgotten trials and renewals in your inbox and emails you before each charge, for a one-time payment.',
      },
    ],
  },
  {
    slug: 'ai-tools-cloud-storage-subscription-creep',
    topics: ['software', 'money', 'discovery'],
    title: 'The new subscription creep: auditing your AI tools, cloud storage and app store bills',
    metaTitle: 'Audit AI Tools, Cloud Storage & App Bills',
    description:
      'AI assistants, cloud storage upgrades and weekly app plans add $5 to $20 at a time and rarely show up in a budget. How to find them, spot the overlap, and decide which ones to keep.',
    metaDescription:
      'AI assistants, storage upgrades and weekly app plans add up $5 to $20 at a time. How to find them, spot overlap and decide what to keep.',
    publishedAt: '2026-12-15',
    readingTimeMin: 7,
    intro:
      'The subscriptions growing fastest are not streaming services. They are an AI assistant signed up for during a busy week, a storage upgrade bought when the phone said it was full, and an app billed weekly. Each is small. Together they can match a streaming bill, and most budgeting guides do not mention them.',
    faqQuestions: [
      'How do I cancel a subscription on my iPhone?',
      'How do I cancel a subscription on Android?',
      'How do I calculate my total monthly subscription cost?',
    ],
    faq: [
      {
        question: 'Do I need more than one AI assistant?',
        answer:
          'Rarely. The main assistant plans overlap heavily in what they do, and most people who pay for two use one far more than the other. Check which one you opened in the last two weeks and cancel the rest. If a single feature keeps you on a second plan, pay for it monthly so you can drop it when the need passes.',
      },
      {
        question: 'Why is my cloud storage spread across several companies?',
        answer:
          'Because each device and suite sells its own. An iPhone pushes iCloud+, an Android phone pushes Google One, Microsoft 365 includes 1 TB of OneDrive, and a work project may have added Dropbox. Pick one home for your files, move everything there, and cancel the others once the files have synced.',
      },
      {
        question: 'How do I find app subscriptions I do not remember?',
        answer:
          'Start with the stores: Settings, your name, Subscriptions on iPhone, and Payments and subscriptions in the Play Store on Android. Then search your inbox for "receipt from Apple" and "Google Play order" to catch anything on another account. Finish with a twelve-month look at your card statements for direct charges.',
      },
    ],
    relatedSlugs: [
      'cancel-chatgpt-subscription',
      'cancel-subscriptions-iphone',
      'how-to-cancel-dropbox',
    ],
    relatedPageLinks: [
      { href: '/subscription-cost-calculator', label: 'Subscription Cost Calculator' },
      { href: '/free-subscription-tracker', label: 'Free Subscription Tracker' },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: List every AI tool, storage plan and app subscription in one place, converting weekly plans to a yearly cost. Keep one AI assistant unless you use a second every week. Pick one home for your files and cancel the other storage plans once everything has moved. Cancel anything you have not opened in 30 days.',
      },
      {
        type: 'p',
        text: 'These charges slip past audits for three reasons. They are small, they arrive in different places (Apple, Google, a card, a work expense), and they feel like tools, not entertainment, so they seem necessary. A 2025 CNET survey put average American subscription spending at about $90 a month. Many of those surveys were designed around streaming and memberships, and the newer categories are easy to leave out.',
        links: [
          { text: 'A 2025 CNET survey', href: '/blog/how-much-americans-spend-on-subscriptions' },
        ],
      },
      {
        type: 'h2',
        text: 'The three new categories',
      },
      {
        type: 'table',
        table: {
          caption: 'Where micro-subscriptions come from, and how they hide',
          rowHeaders: true,
          headers: ['Category', 'Typical price', 'Why it gets missed'],
          rows: [
            [
              'AI assistants and tools',
              'Around $20 a month for the main assistant plans; less for single-purpose tools',
              'Signed up for a single task; billed by Apple, Google or the company depending on where you subscribed',
            ],
            [
              'Cloud storage',
              '$0.99 to $9.99 a month on iCloud+ and Google One',
              'Bought in a hurry when a device was full, then never revisited',
            ],
            [
              'App store plans',
              'Weekly, monthly or annual, often after a short trial',
              'Hidden behind APPLE.COM/BILL or GOOGLE * on your statement',
            ],
          ],
        },
      },
      {
        type: 'h2',
        text: 'AI tools: one assistant is usually enough',
      },
      {
        type: 'p',
        text: 'The main assistant plans have converged on similar features and similar prices, so paying for two often means paying twice for the same job. Add the single-purpose tools around them (image generators, transcription, writing add-ons, coding helpers) and the total grows quickly. Many of them were bought for one project and kept running after it ended.',
      },
      {
        type: 'ol',
        items: [
          'List every AI tool you pay for, including ones billed through a work card you claim back',
          'Note where each is billed: the company website, Apple or Google. The cancel button is wherever you subscribed',
          'Mark which ones you opened in the last two weeks',
          'Keep one general assistant. Keep a specialist tool only if you used it this month',
          'Switch the keepers to monthly billing until you are sure you will use them all year',
        ],
      },
      {
        type: 'callout',
        text: 'Check where an AI subscription is billed before you try to cancel it. A ChatGPT plan started in the iPhone app is billed by Apple, and the ChatGPT website cannot stop it.',
        links: [{ text: 'A ChatGPT plan', href: '/blog/cancel-chatgpt-subscription' }],
      },
      {
        type: 'h2',
        text: 'Cloud storage: pick one home for your files',
      },
      {
        type: 'p',
        text: 'Storage is the category where people most often pay twice. Each platform sells its own plan, and few people move files between them:',
      },
      {
        type: 'table',
        table: {
          caption: 'Storage you may already have',
          rowHeaders: true,
          headers: ['Plan', 'Storage included', 'Often paid alongside'],
          rows: [
            ['iCloud+', '50 GB, 200 GB or 2 TB', 'Google One on an Android phone or Gmail account'],
            ['Google One', '100 GB and up', 'iCloud+ on an iPhone'],
            [
              'Microsoft 365',
              '1 TB of OneDrive per person',
              'A separate Dropbox or Google One plan',
            ],
            ['Apple One', 'iCloud+ storage included', 'A leftover standalone iCloud+ plan'],
          ],
        },
      },
      {
        type: 'p',
        text: 'Choose the one that fits the devices you use most, move everything there, and wait until the files have fully synced before you cancel the others. When a paid plan ends, Dropbox drops to 2 GB and OneDrive to 5 GB, so download anything over the limit first.',
        links: [
          { text: 'Dropbox drops to 2 GB', href: '/blog/how-to-cancel-dropbox' },
          { text: 'OneDrive to 5 GB', href: '/blog/how-to-cancel-microsoft-365' },
        ],
      },
      {
        type: 'h2',
        text: 'App store plans: watch the weekly ones',
      },
      {
        type: 'p',
        text: 'Weekly billing makes a plan look cheap. Converted to a year, the difference is obvious:',
      },
      {
        type: 'table',
        table: {
          caption: 'What a weekly app plan costs over a year',
          rowHeaders: true,
          headers: ['Plan', 'Charges per year', 'Cost per year'],
          rows: [
            ['$2.99 a week', '52', '$155.48'],
            ['$4.99 a week', '52', '$259.48'],
            ['$6.99 a week', '52', '$363.48'],
            ['$9.99 a month, for comparison', '12', '$119.88'],
          ],
        },
      },
      {
        type: 'p',
        text: 'App store subscriptions all appear on one screen per store, which makes them the easiest part of this audit. On iPhone, open Settings, tap your name, then Subscriptions. On Android, open the Play Store, then Payments and subscriptions. Deleting the app cancels nothing.',
        links: [
          { text: 'On iPhone', href: '/blog/cancel-subscriptions-iphone' },
          { text: 'On Android', href: '/blog/cancel-subscriptions-android' },
        ],
      },
      {
        type: 'diagram',
        diagram: {
          kind: 'cancel-path',
          alt: 'Where to cancel a small subscription: if you started it in an iPhone app, cancel in iPhone Settings; if in an Android app, cancel in the Play Store; if on a website, cancel in that account settings; if it came with a bundle, cancel the bundle or switch plans.',
          caption: 'The cancel button is wherever you first paid.',
          data: {
            question: 'Where did you start the subscription?',
            branches: [
              {
                condition: 'In an iPhone or iPad app',
                action: 'Settings, your name, Subscriptions',
                href: '/blog/cancel-subscriptions-iphone',
              },
              {
                condition: 'In an Android app',
                action: 'Play Store, Payments and subscriptions',
                href: '/blog/cancel-subscriptions-android',
              },
              {
                condition: 'On the company website',
                action: 'The billing page in your account on that site',
                href: '/blog/how-to-cancel-subscriptions',
              },
              {
                condition: 'It came with a phone plan or software suite',
                action: 'Check the bundle before cancelling anything',
                href: '/blog/paying-twice-bundle-perks-audit',
              },
            ],
          },
        },
      },
      {
        type: 'h2',
        text: 'Put them all on one list',
      },
      {
        type: 'p',
        text: 'These charges come from at least three places, and no store or bank shows all of them together. Your inbox does, because Apple, Google and the companies themselves all send receipts. A tracker that reads those receipts lists the AI plan billed by Apple next to the storage plan billed by Google and the tool billed straight to your card.',
        links: [
          {
            text: 'A tracker that reads those receipts',
            href: '/blog/track-subscriptions-automatically',
          },
        ],
      },
      {
        type: 'callout',
        text: 'Suprascribe is free for manual subscription tracking and needs no bank access. PRO scans your inbox for the small charges you have forgotten, reminds you before each renewal, and takes you straight to each cancel page, for a one-time payment.',
      },
    ],
  },
]
