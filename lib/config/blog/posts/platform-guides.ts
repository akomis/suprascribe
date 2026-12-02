import type { BlogPost } from '../types'

export const platformGuides: BlogPost[] = [
  {
    slug: 'how-to-cancel-subscriptions',
    topics: ['cancel', 'discovery'],
    pillar: 'cancel',
    title: 'Cancel Subscriptions You Forgot You Had: The Full Playbook',
    metaTitle: 'How to Cancel Forgotten Subscriptions',
    description:
      'How to cancel subscriptions you forgot you had: find every recurring charge and stop it before the next payment hits your account.',
    publishedAt: '2026-05-16',
    updatedAt: '2026-09-02',
    readingTimeMin: 5,
    intro:
      'Forgotten subscriptions can cost hundreds of euros a year. Cancelling them is quick once you know they exist. Most of the work is tracking down charges spread across app stores, PayPal, your bank and the services themselves, and this guide covers both.',
    faqQuestions: [
      'How do I cancel a subscription I forgot about?',
      'How do I find all my subscriptions?',
    ],
    faq: [
      {
        question: 'Do I get a refund if I cancel mid-billing-cycle?',
        answer:
          'Usually not. Cancelling stops the next charge; it rarely reverses the one already taken. You normally keep access until the end of the period you have paid for, so there is no benefit to waiting. Cancel as soon as you have decided and use the remaining time.',
      },
      {
        question: 'Where do I cancel a subscription I cannot find in any app store?',
        answer:
          'In the service\'s own account settings. Apple, Google Play, PayPal and Amazon each show only what they bill; browser signups, Stripe or Paddle checkouts and direct debits are handled by the company itself. If the cancel page is buried, search for "[service name] cancel subscription". EU consumer rules require cancelling to be as easy as signing up.',
      },
      {
        question: 'What should I do before I cancel?',
        answer:
          'Download anything you want to keep, since access usually ends with the billing period. Check whether a pause option exists if you might come back. Then screenshot the cancellation confirmation, because it is your only evidence if the charges continue and you need to dispute them.',
      },
    ],
    relatedSlugs: [
      'cancel-subscriptions-iphone',
      'cancel-subscriptions-android',
      'how-to-find-all-your-subscriptions',
      'how-to-find-hidden-subscriptions-bank-statement',
    ],
    relatedPageLinks: [{ href: '/free-subscription-tracker', label: 'Free Subscription Tracker' }],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: To cancel a forgotten subscription, search your inbox for "receipt", "invoice", and "billing" to identify what you are paying for. Then check Apple Subscriptions, Google Play, and PayPal automatic payments. Cancel each one from its account settings. EU consumer protection law requires cancellation to be as easy as sign-up.',
      },
      {
        type: 'p',
        text: 'Most people pay for at least one subscription they have forgotten about: a streaming service left over from a free trial, a fitness app from January, an old news site. Each keeps charging until you notice. This guide walks you through finding every active subscription and cancelling the ones you no longer want.',
      },
      {
        type: 'diagram',
        diagram: {
          kind: 'cancel-path',
          alt: 'Where to start depends on what you have to work from: an iPhone, an Android phone, a bank statement, or your inbox for a complete list in one pass.',
          data: {
            question: 'Where do you want to start?',
            branches: [
              {
                condition: 'You mostly use an iPhone',
                action: 'Cancel subscriptions on iPhone',
                href: '/blog/cancel-subscriptions-iphone',
              },
              {
                condition: 'You mostly use Android',
                action: 'Cancel subscriptions on Android',
                href: '/blog/cancel-subscriptions-android',
              },
              {
                condition: 'You only have a bank statement',
                action: 'Find hidden subscriptions on a bank statement',
                href: '/blog/how-to-find-hidden-subscriptions-bank-statement',
              },
              {
                condition: 'You want the complete list quickly',
                action: 'Find all your subscriptions',
                href: '/blog/how-to-find-all-your-subscriptions',
              },
            ],
          },
        },
      },
      {
        type: 'h2',
        text: 'Step 1: Search your email inbox',
      },
      {
        type: 'p',
        text: 'Most subscriptions send a receipt or renewal notice every billing cycle. Open your inbox and search for terms like "receipt", "invoice", "billing", "renewal", "subscription", and "charged". Check your spam folder too, since some billing emails land there.',
      },
      {
        type: 'p',
        text: 'This manual method works, but it takes time. A faster alternative is to automatically find your subscriptions with a tool like Suprascribe, which connects to your Gmail, Outlook, or iCloud and finds every subscription-related email in minutes without storing any email content.',
        links: [
          {
            text: 'automatically find your subscriptions',
            href: '/blog/how-to-find-all-your-subscriptions',
          },
        ],
      },
      {
        type: 'h2',
        text: 'Step 2: Review your bank and card statements',
      },
      {
        type: 'p',
        text: 'Go back at least three months on your bank and credit card statements. Look for small recurring charges: €2.99, €9.99 and €14.99 are common subscription prices. Note the merchant name for anything you do not recognise.',
      },
      {
        type: 'callout',
        text: 'Tip: Sort your bank statement by merchant name rather than date. Recurring charges then sit together and are easy to spot.',
      },
      {
        type: 'h2',
        text: 'Step 3: Check app stores and PayPal',
      },
      {
        type: 'p',
        text: 'Many subscriptions are billed through the Apple App Store, Google Play, or PayPal instead of directly to your card. Check each platform separately:',
      },
      {
        type: 'table',
        table: {
          caption: 'The five places a subscription can be billed from',
          rowHeaders: true,
          headers: ['Billing channel', 'Where to look', 'What you can cancel there'],
          rows: [
            [
              'Apple',
              'Settings → [your name] → Subscriptions',
              'Anything bought inside an app on an Apple device',
            ],
            [
              'Google Play',
              'Play Store → Payments & subscriptions',
              'Anything bought inside an Android app',
            ],
            [
              'PayPal',
              'Settings → Payments → Manage automatic payments',
              'Anything set up as an automatic payment',
            ],
            [
              'Amazon',
              'Account → Memberships & Subscriptions',
              'Prime, Audible, Kindle Unlimited, Prime Video Channels',
            ],
            [
              'The service itself',
              "The service's own account settings",
              'Browser signups, Stripe or Paddle billing, direct debits',
            ],
          ],
        },
      },
      {
        type: 'h2',
        text: 'Step 4: Cancel what you no longer need',
      },
      {
        type: 'p',
        text: 'Once you have a full list, go service by service. Most subscriptions can be cancelled from the account settings of the service itself. If you cannot find the cancellation page, search for "[service name] cancel subscription". Consumer protection rules in the EU require services to make cancellation as easy as signing up.',
      },
      {
        type: 'ul',
        items: [
          'Cancel before the next billing date, because you typically will not get a refund for a charge that already happened',
          'Download any content you want to keep before cancelling',
          'Check for a pause option if you might want to come back',
          'Screenshot the cancellation confirmation in case of a dispute',
        ],
      },
      {
        type: 'h2',
        text: 'Step 5: Keep track going forward',
      },
      {
        type: 'p',
        text: 'Subscriptions pile up slowly. A live list of every service, its cost, and its renewal date keeps them in view. Suprascribe gives you a free dashboard for this: add subscriptions manually, or let the email scanner keep the list updated.',
      },
      {
        type: 'p',
        text: 'Suprascribe keeps that list for you. Quick Unsubscribe then takes you straight to the cancel page for each service on it, so you do not have to hunt for the button.',
        links: [{ text: 'Quick Unsubscribe', href: '/free-subscription-manager' }],
      },
      {
        type: 'callout',
        text: 'Suprascribe is free for manual subscription management and needs no bank access. The email auto-discovery that finds forgotten subscriptions is a one-time PRO upgrade.',
      },
    ],
  },
  {
    slug: 'how-to-find-all-your-subscriptions',
    topics: ['discovery', 'cancel'],
    pillar: 'discovery',
    title: 'How to Automatically Find All Your Subscriptions (2026)',
    metaTitle: 'How to Find All Your Subscriptions',
    description:
      'How to automatically find all your subscriptions by scanning your inbox, plus the three manual methods, compared on time, coverage, and cost.',
    publishedAt: '2026-04-28',
    updatedAt: '2026-09-02',
    readingTimeMin: 9,
    intro:
      'The fastest way to find every subscription you pay for is to let a scanner read the receipts already in your inbox. Every subscription you have started sent you a receipt, so the record you need is already there and no bank connection is involved. Here is how automatic discovery works and how it compares to doing it by hand.',
    faqQuestions: [
      'How does auto-discovery work? Does it read all my emails?',
      'Is my data safe and private?',
      'Can I use Suprascribe without connecting my email?',
      'How do I find all my subscriptions?',
      'Can Suprascribe detect subscriptions from Gmail?',
      'Which email providers are supported?',
      'Is there a subscription tracker that does not require bank access?',
    ],
    relatedSlugs: [
      'how-to-find-hidden-subscriptions-bank-statement',
      'how-to-track-subscriptions-on-iphone-and-android',
      'what-is-a-subscription-tracker',
      'best-free-subscription-manager',
    ],
    relatedPageLinks: [
      { href: '/gmail-subscription-tracker', label: 'Gmail Subscription Tracker' },
      { href: '/free-subscription-tracker', label: 'Free Subscription Tracker' },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: To automatically find all your subscriptions, connect Gmail, Outlook, or iCloud to a subscription tracker that scans your inbox for billing emails. It takes a few minutes and needs no bank access. Every subscription you have started sent you a receipt, so your inbox already holds the full record, and a scanner reads it faster than you can. If you would rather not connect an inbox, the manual fallbacks are a keyword search of your email, a three-to-six-month bank statement review, and an audit of Apple Subscriptions, Google Play, and PayPal automatic payments.',
      },
      {
        type: 'p',
        text: 'Almost nobody can name every subscription they pay for. You remember the ones you use, like the streaming service you opened last night or the music app on your phone. The ones you forget are where the money goes: a trial that converted eleven months ago, an annual plan that renews on a date you have never thought about, a storage upgrade billed under a company name you would not recognise on a statement.',
      },
      {
        type: 'p',
        text: 'There are four ways to find them. One is automatic and takes minutes. The other three are manual, take between twenty minutes and a couple of hours, and each has its own blind spots. This guide covers all four, starting with the automatic one, including where each falls short.',
      },
      {
        type: 'h2',
        text: 'The four methods, compared',
      },
      {
        type: 'table',
        table: {
          headers: ['Method', 'Time', 'What it catches', 'Cost', 'Needs bank access'],
          rows: [
            [
              'Automatic email scanning',
              '2-5 min',
              'Anything that ever emailed you a receipt, including converted trials and annual plans',
              'Free tools exist',
              'No',
            ],
            [
              'Manual email search',
              '30-90 min',
              'The same emails, if you guess every keyword and check every folder',
              'Free',
              'No',
            ],
            [
              'Bank statement review',
              '30-60 min',
              'Charges hitting that one card. Misses app-store and PayPal billing',
              'Free',
              'Yes',
            ],
            [
              'App store and PayPal audit',
              '10-15 min',
              'Only subscriptions billed through those platforms',
              'Free',
              'No',
            ],
          ],
        },
      },
      {
        type: 'p',
        text: 'Only the two email-based methods see everything, because every subscription sends email no matter how it bills you. They differ only in how long you spend. The automatic route comes first below, then the three manual ones as fallbacks or as a double-check.',
      },
      {
        type: 'h2',
        text: 'Method 1: Automatic email scanning (the fastest route)',
      },
      {
        type: 'p',
        text: 'Automatic discovery means connecting your inbox to a tool that reads the billing emails for you and pulls the service name, amount, and renewal date into a list. Suprascribe does this for Gmail, Outlook, and iCloud, and for any other provider over IMAP. The whole process:',
        links: [{ text: 'Suprascribe does this for Gmail', href: '/gmail-subscription-tracker' }],
      },
      {
        type: 'ol',
        items: [
          'Create a free account. No credit card or bank details needed.',
          "Connect your inbox. Gmail and Outlook use OAuth, so you click through your provider's own consent screen and never hand over a password. iCloud and other providers use IMAP with an app-specific password you generate and can revoke.",
          'Start the scan. It runs against your billing and receipt history rather than your whole mailbox, and finishes in a few minutes.',
          'Review the results. You get a list of detected services with amounts and billing cycles. Confirm the ones that are right, delete anything misread, and add anything you know about that never sent an email.',
          'Cancel what you do not want, and set renewal reminders on what you keep.',
        ],
      },
      {
        type: 'image',
        image: {
          src: '/blog/autodiscovery-inbox-providers.png',
          alt: 'Provider picker for Gmail, Outlook and iCloud, noting only subject lines are read',
          caption:
            'Step 2: pick the inbox to scan. Gmail and Outlook go through OAuth; iCloud and anything else connect over IMAP with an app-specific password.',
          width: 712,
          height: 801,
        },
      },
      {
        type: 'p',
        text: 'Step 4 is where people usually get a surprise. A scan often turns up services the person had no memory of at all, and those are usually the ones that have been billing the longest.',
      },
      {
        type: 'image',
        image: {
          src: '/blog/autodiscovery-results.png',
          alt: 'Review screen listing scanned subscriptions with billing period, price, edit and reject buttons',
          caption:
            'Step 4: the review screen. Everything the scan found is listed with its dates and price, so you can correct a misread amount or reject a false positive before any of it is imported.',
          width: 636,
          height: 1160,
        },
      },
      {
        type: 'image',
        image: {
          src: '/blog/subscription-dashboard-auto-discovery.png',
          alt: 'Subscription dashboard listing inbox-discovered services with monthly and yearly totals',
          caption:
            'The result of a scan: every subscription found in the inbox, with its cost, billing cycle, and next renewal date.',
          width: 707,
          height: 1174,
        },
      },
      {
        type: 'h2',
        text: 'How automatic subscription discovery works',
      },
      {
        type: 'p',
        text: '"Connect your email" sounds more invasive than what happens. The scan runs in four stages:',
      },
      {
        type: 'ol',
        items: [
          'Scoped access. OAuth grants read-only access to mail, with no permission to send and no access to contacts, calendar, or files. You can revoke it from your Google or Microsoft account settings at any time without involving the tool.',
          'Pattern matching. The scanner looks for messages that look like billing: senders like billing@ and noreply@, and subjects containing receipt, invoice, renewal, payment confirmation, and your subscription. Messages that do not match are never opened.',
          'Extraction. For messages that do match, the subject, sender, and body are read once so the service name, amount, currency, and billing cycle can be pulled out.',
          'Discard. The extracted fields are saved to your account. The email content itself is not stored, so once the scan finishes there is no copy of your mail anywhere.',
        ],
      },
      {
        type: 'p',
        text: 'Check that last point before you trust any tool with an inbox, because a tool that scans your email and one that stores it are very different. Suprascribe is open source, so the scanning code is public and you can read what it does instead of relying on a privacy policy.',
        links: [{ text: 'open source', href: '/open-source-subscription-tracker' }],
      },
      {
        type: 'h2',
        text: 'What automatic scanning catches that a bank statement misses',
      },
      {
        type: 'p',
        text: 'Bank statements feel like the authoritative source, but they have a blind spot. Many consumer subscriptions are billed by an intermediary, so the line on your statement says "APPLE.COM/BILL" or "PAYPAL" and does not tell you which service it was. Email does not have this problem, because the service itself sends the receipt. Scanning finds:',
      },
      {
        type: 'ul',
        items: [
          'Free trials that converted to paid. The conversion notice is an email, and often the only warning you got',
          'Annual plans, which appear on a statement once every twelve months and are easy to miss in a three-month review',
          'App Store and Google Play billing, where the merchant name is Apple or Google rather than the actual service',
          'Anything charged to a card you no longer check, or to a second account',
          'Services billed under an unfamiliar parent-company or payment-processor name',
          'Subscriptions that changed price, because the increase notice is in your inbox even if you remember the old amount',
        ],
      },
      {
        type: 'p',
        text: 'Email scanning has its own blind spot: a subscription that has never emailed you, such as a legacy plan or a direct debit set up years ago, will not show up. That is what the statement review below is for.',
        links: [
          {
            text: 'statement review below',
            href: '/blog/how-to-find-hidden-subscriptions-bank-statement',
          },
        ],
      },
      {
        type: 'h2',
        text: 'Why email scanning beats bank linking',
      },
      {
        type: 'p',
        text: 'Most automatic subscription finders, including Rocket Money and PocketGuard, connect to your bank account through Plaid. To find a €9.99 charge, they take a copy of your entire transaction history: your salary, your rent, your medical payments, every purchase you have made.',
      },
      {
        type: 'p',
        text: 'Scanning receipts gets the same answer from far less data. The scanner sees billing emails and nothing else, and never touches your financial accounts. If a tool that scans email is breached, the exposure is a list of service names and prices. If a tool holding a Plaid connection is breached, the exposure is your complete financial history.',
      },
      {
        type: 'diagram',
        diagram: {
          kind: 'compare-columns',
          alt: 'Bank linking finds charges automatically but reads your entire transaction history and only sees the accounts you connect. Email scanning finds the same charges from billing receipts alone, across any card, but misses anything that never sent you an email.',
          data: {
            left: {
              title: 'Bank linking',
              points: [
                { text: 'Finds charges automatically', good: true },
                { text: 'Reads your entire transaction history', good: false },
                { text: 'Only sees the accounts you connect', good: false },
                { text: 'Shows "APPLE.COM/BILL", not the service name', good: false },
              ],
            },
            right: {
              title: 'Email scanning',
              points: [
                { text: 'Finds charges automatically', good: true },
                { text: 'Reads billing receipts and nothing else', good: true },
                { text: 'Catches charges on any card or account', good: true },
                { text: 'Misses anything that never emailed you', good: false },
              ],
            },
          },
        },
      },
      {
        type: 'p',
        text: "Email also covers more accounts. Bank linking only sees the accounts you connect, so subscriptions on a partner's card, a work card, or an old account are invisible. An inbox tends to collect receipts from all of them.",
        links: [
          {
            text: 'Bank linking only sees the accounts you connect',
            href: '/subscription-tracker-without-bank-account',
          },
        ],
      },
      {
        type: 'h2',
        text: 'Method 2: Manual email search',
      },
      {
        type: 'p',
        text: 'This uses the same source as automatic scanning, worked by hand. It costs nothing, works with any provider, and suits you if you would prefer not to connect an inbox to anything.',
      },
      {
        type: 'ol',
        items: [
          'Search your mail for each of these separately: "receipt", "invoice", "your subscription", "renewal", "billing", "payment confirmation", "thank you for subscribing", and "your trial ends".',
          'Repeat each search in Spam and Promotions. Gmail files a lot of billing mail under Promotions, and people rarely look in that folder.',
          'Search for "subscription" restricted to senders containing "noreply" and "billing". This catches receipts whose wording you did not guess.',
          'Widen the date range to at least eighteen months so annual renewals fall inside it.',
          'Write each service into a list as you find it, with the amount and the billing date. Do not trust yourself to remember one you saw two searches ago.',
        ],
      },
      {
        type: 'p',
        text: 'Budget thirty to ninety minutes depending on how old the mailbox is. Effort is not the limit here. You only find the receipts whose wording you thought to search for, and a service that phrases its emails unusually stays hidden however long you spend.',
      },
      {
        type: 'h2',
        text: 'Method 3: Bank and card statement review',
      },
      {
        type: 'p',
        text: 'Use this to catch anything that does not email you, and to confirm that what you found is still being charged.',
      },
      {
        type: 'ol',
        items: [
          'Download six to twelve months of statements for every card and account. A three-month window cannot see an annual renewal.',
          'Sort by merchant name rather than date. Recurring charges then group together; sorted by date they are scattered among ordinary spending.',
          'Look for amounts that repeat exactly, month after month. Subscription prices cluster at round numbers: 4.99, 9.99, 14.99, 19.99.',
          'Search any merchant name you do not recognise. The billing name is often different from the brand you signed up with.',
          'Check your PayPal and any stored-card accounts separately, since those charges appear on your statement as a single opaque merchant.',
        ],
      },
      {
        type: 'callout',
        text: 'Watch for charges that changed amount. After a price increase the same subscription can look like two different ones when you scan a statement quickly, and you may think you already counted it.',
      },
      {
        type: 'h2',
        text: 'Method 4: App store and PayPal audits',
      },
      {
        type: 'p',
        text: 'Many subscriptions never appear under their own name anywhere except inside the platform that bills them. Checking these takes ten minutes in total and is worth doing even if you used one of the methods above:',
      },
      {
        type: 'ul',
        items: [
          'Apple: Settings → your name → Subscriptions (or App Store → your profile → Subscriptions)',
          'Google Play: Play Store → profile icon → Payments & subscriptions → Subscriptions',
          'PayPal: Settings → Payments → Manage automatic payments',
          'Amazon: Account → Memberships & Subscriptions',
          "Your browser's saved payment methods, which sometimes reveal a signup you have no other record of",
        ],
        links: [
          { text: 'Apple', href: '/blog/cancel-subscriptions-iphone' },
          { text: 'Google Play', href: '/blog/cancel-subscriptions-android' },
        ],
      },
      {
        type: 'p',
        text: 'These screens only show subscriptions still active on that account. Something you were billed for last month that has since lapsed will not appear, so use them alongside an email or statement review.',
      },
      {
        type: 'h2',
        text: 'Keeping the list current without redoing this',
      },
      {
        type: 'p',
        text: 'Finding your subscriptions once covers this month. The list starts growing again the next time you start a trial and forget it, which is how the current list got built. Whatever method you used, keep the result somewhere that stays up to date, not in a note you never open.',
      },
      {
        type: 'p',
        text: 'A tracker holds the list with costs, billing cycles, and renewal dates so you can see the monthly total at a glance, and it re-scans your inbox periodically so new subscriptions get added without another audit. Renewal reminders arrive before a charge, so you decide whether to keep a subscription before you pay for it again.',
        links: [{ text: 'A tracker', href: '/free-subscription-tracker' }],
      },
      {
        type: 'callout',
        text: 'Suprascribe is free for manual subscription tracking, with no bank access at any tier. Automatic email discovery, which finds the subscriptions you have forgotten, is a one-time PRO purchase.',
      },
    ],
  },
  {
    slug: 'cancel-subscriptions-iphone',
    topics: ['cancel', 'mobile'],
    title: 'Cancel Subscriptions on iPhone: Find Every One in Settings',
    metaTitle: 'How to Cancel Subscriptions on iPhone',
    description:
      'How to cancel subscriptions on iPhone: every App Store subscription in Settings, plus the ones Apple never shows you because they are billed outside the App Store.',
    metaDescription:
      'Cancel every App Store subscription from iPhone Settings, and find the recurring charges Apple never shows because they are billed outside the App Store.',
    publishedAt: '2026-07-29',
    updatedAt: '2026-09-02',
    readingTimeMin: 6,
    intro:
      'Your iPhone has a single screen listing every subscription Apple bills you for. It works well, but it only covers half the picture, because anything charged directly to your card never appears there.',
    faqQuestions: [
      'How do I cancel a subscription on my iPhone?',
      'How do I find all my subscriptions?',
    ],
    faq: [
      {
        question: 'There is no Cancel button on the subscription - what does that mean?',
        answer:
          'It is already cancelled. An expiry date shown in red means the same thing: the subscription runs to the end of the paid period and then stops. Nothing further is needed.',
      },
      {
        question: 'Why is a subscription missing from my iPhone Subscriptions list?',
        answer:
          'Either it is on a different Apple Account, or Apple never billed it. Search your email for "receipt from Apple" to see which account was charged and sign in with that one. If the receipt is not from Apple at all, the subscription is billed directly by the company and has to be cancelled in that service\'s own account settings.',
      },
      {
        question: 'When should I cancel a free trial on iPhone?',
        answer:
          'At least 24 hours before it ends. Cancelling inside the final day is unreliable because the renewal may already be in flight. You keep access for the rest of the trial either way, so cancelling early costs you nothing.',
      },
    ],
    relatedSlugs: [
      'cancel-subscriptions-android',
      'cancel-chatgpt-subscription',
      'how-to-cancel-subscriptions',
    ],
    relatedPageLinks: [{ href: '/free-subscription-tracker', label: 'Free Subscription Tracker' }],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: Settings → [your name] → Subscriptions → tap the subscription → "Cancel Subscription". If there is no Cancel button, it is already cancelled. Cancel free trials at least 24 hours before they end. This screen only shows subscriptions billed through Apple, so anything charged straight to your card is invisible here.',
      },
      {
        type: 'h2',
        text: 'How to cancel a subscription on iPhone',
      },
      {
        type: 'ol',
        items: [
          'Open the Settings app',
          'Tap your name at the top of the screen',
          'Tap "Subscriptions"',
          'Tap the subscription you want to end',
          'Tap "Cancel Subscription" (you may need to scroll down to reach it)',
          'Confirm. Some bundles show "Cancel All Services" instead',
        ],
      },
      {
        type: 'p',
        text: 'A naming note, because it trips people up on older guides: from iOS 18 Apple renamed "Apple ID" to "Apple Account" throughout Settings. The path is the same (your name at the top of Settings, then Subscriptions), but the label may not match what an older article describes.',
      },
      {
        type: 'h2',
        text: 'When there is no Cancel button',
      },
      {
        type: 'p',
        text: 'If you open a subscription and there is no "Cancel" or "Cancel Subscription" button, the subscription is already cancelled. An expiry date shown in red text means the same thing: it will run to the end of the paid period and then stop. Nothing further is needed.',
      },
      {
        type: 'h2',
        text: 'When the subscription is not in the list at all',
      },
      {
        type: 'p',
        text: 'Two things cause this, and they need different fixes.',
      },
      {
        type: 'p',
        text: 'The first is that it is on a different Apple Account. Plenty of people have an old personal account and a newer one, or share a device history with a family member. Search your email for "receipt from Apple" or "invoice from Apple". The receipt shows which Apple Account was charged, so sign in with that one to cancel. If you need the subscription moved to a different Apple Account, only Apple Support can do it.',
      },
      {
        type: 'p',
        text: 'The second is that Apple was never the merchant. That case is more common, and the rest of this guide covers it.',
      },
      {
        type: 'h2',
        text: 'Free trials: the 24-hour rule',
      },
      {
        type: 'p',
        text: 'If you started a free or discounted trial and do not want it to convert, cancel at least 24 hours before the trial ends. Cancelling inside that final day is unreliable because the renewal may already be in flight. You keep access for the rest of the trial period either way, so there is no benefit to waiting.',
      },
      {
        type: 'h2',
        text: 'What the Subscriptions screen does not show you',
      },
      {
        type: 'p',
        text: 'Settings → Subscriptions lists only what is billed through Apple, meaning purchases made inside an app on your device. Everything below is billed directly by the company and will never appear on that screen:',
      },
      {
        type: 'table',
        table: {
          caption: 'What Apple does not show you, and where it is billed instead',
          rowHeaders: true,
          headers: ['What Apple does not show', 'Where it is billed instead'],
          rows: [
            ['Signups made in a browser', "The service's own account settings"],
            ['Software on Stripe, Paddle, or a company checkout', "The company's own billing page"],
            ['Gyms, insurance, storage units', 'Direct debit with the provider'],
            ['Subscriptions started on a computer', 'Wherever you signed up'],
            ['PayPal automatic payments', 'PayPal → Settings → Payments'],
          ],
        },
      },
      {
        type: 'p',
        text: 'For most people this second group is larger than the App Store one, and it is where the forgotten charges are, because there is no equivalent screen to scroll through. The subscriptions Apple lists are mostly ones you would have remembered anyway.',
      },
      {
        type: 'h2',
        text: 'How to find the rest',
      },
      {
        type: 'ol',
        items: [
          'Work through the four billing hubs: Settings → Subscriptions on iPhone, the Play Store if you also use Android, PayPal automatic payments, and Amazon Memberships & Subscriptions',
          'Search your email for "receipt", "invoice", "your subscription", "renewal", and "payment confirmation"',
          'Scan three months of bank and card statements for repeating amounts on repeating dates',
          'Write every charge into one list with its cost and renewal date, regardless of who bills it',
        ],
        links: [
          {
            text: 'the Play Store if you also use Android',
            href: '/blog/cancel-subscriptions-android',
          },
        ],
      },
      {
        type: 'h2',
        text: 'One list instead of four partial ones',
      },
      {
        type: 'p',
        text: 'Suprascribe works from your inbox instead of an app store. App Store receipts, Google Play receipts, Stripe invoices, and direct company billing all arrive as email, so you get a single list across all of them instead of four partial ones you have to remember to check.',
      },
      {
        type: 'p',
        text: 'Quick Unsubscribe then takes you straight to each service’s own cancel page. That helps most with subscriptions billed outside the App Store, where there is no central screen and finding the cancel button is the hard bit.',
        links: [{ text: 'Quick Unsubscribe', href: '/free-subscription-manager' }],
      },
      {
        type: 'callout',
        text: 'Suprascribe is free for manual tracking on iPhone and everywhere else, with no bank access required, and it installs as an app straight from the browser. PRO adds inbox auto-discovery, quick unsubscribe, renewal reminders and more as a one-time payment.',
      },
    ],
  },
  {
    slug: 'cancel-subscriptions-android',
    topics: ['cancel', 'mobile'],
    title: 'Cancel Subscriptions on Android: Google Play and Everything It Misses',
    metaTitle: 'How to Cancel Subscriptions on Android',
    description:
      'How to cancel subscriptions on Android: cancel, pause, or restore any Google Play subscription from the app or the web, and find the recurring charges Google Play never lists.',
    metaDescription:
      'Cancel, pause, or restore any Google Play subscription from the app or the web, and find the recurring Android charges Google Play never lists for you.',
    publishedAt: '2026-07-29',
    updatedAt: '2026-09-02',
    readingTimeMin: 6,
    intro:
      'Google Play lets Android users pause a subscription instead of cancelling it, which iPhone does not. It has the same blind spot as Apple, though: it only knows about the subscriptions Google itself bills.',
    faqQuestions: [
      'How do I cancel a subscription on Android?',
      'How do I find all my subscriptions?',
    ],
    faq: [
      {
        question: 'Does deleting an app cancel its subscription on Android?',
        answer:
          'No. Google states it directly: uninstalling the app does not cancel the subscription. The subscription lives in your Google account, not on the phone, and it keeps billing until you cancel it in the Play Store. This is the most common reason people keep paying for something they thought they had dealt with.',
      },
      {
        question: 'Can I pause a Google Play subscription instead of cancelling it?',
        answer:
          'Yes, and iPhone has no equivalent. In Google Play, open the subscription, tap Manage, then Pause payments, and set a period from one week to three months depending on the app. Your account, history and settings stay intact, and you can tap Resume to come back early.',
      },
      {
        question: 'What happens to my access after I cancel on Google Play?',
        answer:
          "You keep it until the period you paid for runs out. Google's own example: buy a one-year subscription on 1 January for $10 and cancel on 1 July, and you keep access to 31 December with no charge the following January. Past periods are generally not refundable, though an unused prepaid plan can be an exception.",
      },
    ],
    relatedSlugs: [
      'cancel-subscriptions-iphone',
      'cancel-chatgpt-subscription',
      'how-to-cancel-subscriptions',
    ],
    relatedPageLinks: [{ href: '/free-subscription-tracker', label: 'Free Subscription Tracker' }],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: Play Store → Subscriptions → select the subscription → "Cancel subscription". On a computer, go to subscriptions on play.google.com → "Manage" → "Cancel subscription" → pick a reason → "Continue". Uninstalling the app does not cancel anything. Play only lists Play-billed subscriptions, so direct card charges never show up there.',
      },
      {
        type: 'h2',
        text: 'How to cancel a subscription on Android',
      },
      {
        type: 'ol',
        items: [
          'Open the Play Store on your Android device',
          'Go to subscriptions (Profile → Payments & subscriptions → Subscriptions)',
          'Select the subscription you want to cancel',
          'Tap "Cancel subscription"',
          'Follow the instructions to confirm',
        ],
      },
      {
        type: 'h2',
        text: 'How to cancel from a computer',
      },
      {
        type: 'ol',
        items: [
          'On your computer, go to subscriptions in Google Play at play.google.com',
          'For the subscription you want to cancel, click "Manage"',
          'Click "Cancel subscription"',
          'In the confirmation pop-up, select a reason',
          'Click "Continue"',
        ],
      },
      {
        type: 'callout',
        text: 'Google states it directly: "When you uninstall the app, your subscription won’t cancel." Deleting an app removes it from your phone and nothing else, and it is the most common reason people keep getting charged for something they thought they had dealt with.',
      },
      {
        type: 'h2',
        text: 'What happens after you cancel on Android',
      },
      {
        type: 'p',
        text: 'You keep access for the time you have already paid for. Google’s own example: buy a one-year subscription on 1 January for $10 and cancel on 1 July, and you keep access until 31 December, with no charge the following January. Delaying the cancellation gains you nothing, so cancel as soon as you have decided and use what is left.',
      },
      {
        type: 'h2',
        text: 'Pause instead of cancel',
      },
      {
        type: 'p',
        text: 'iPhone has no equivalent of this, and few Android users know about it. If you want a break from a service without leaving for good, you can pause payments and keep your account, history, and settings intact:',
      },
      {
        type: 'ol',
        items: [
          'Go to subscriptions in Google Play',
          'Select the subscription you want to pause',
          'Tap "Manage", then "Pause payments"',
          'Set how long to pause, from one week to three months depending on the app',
          'Tap "Confirm"',
        ],
      },
      {
        type: 'p',
        text: 'To come back early, open the subscription and tap "Resume". If you already cancelled and changed your mind, the same screen offers "Resubscribe".',
      },
      {
        type: 'h2',
        text: 'When you cannot find the subscription',
      },
      {
        type: 'p',
        text: 'If a subscription is missing from the list, it usually belongs to a different Google Account. Sign in with the account that holds it and check again. Otherwise Google never billed it, which is covered below.',
      },
      {
        type: 'h2',
        text: 'Refunds on Google Play',
      },
      {
        type: 'p',
        text: 'Past subscription periods generally cannot be refunded, though Google’s refund policies allow exceptions. An unused prepaid plan is the clearest case where a refund may be available. This applies only to purchases Google processed. A subscription billed directly by the company falls under that company’s refund policy.',
      },
      {
        type: 'h2',
        text: 'What Google Play does not show you',
      },
      {
        type: 'p',
        text: 'The Play Store subscriptions screen lists only subscriptions billed through Google Play. Anything charged directly by the merchant is invisible there:',
      },
      {
        type: 'table',
        table: {
          caption: 'What Google Play does not show you, and where it is billed instead',
          rowHeaders: true,
          headers: ['What Google Play does not show', 'Where it is billed instead'],
          rows: [
            ['Signups made in a browser', "The service's own account settings"],
            ['Software on Stripe, Paddle, or a company checkout', "The company's own billing page"],
            ['PayPal automatic payments', 'PayPal → Settings → Payments'],
            ['Gyms, insurance, other direct debits', 'Direct debit with the provider'],
            ['Subscriptions started on iPhone or a work laptop', 'Wherever you signed up'],
          ],
        },
      },
      {
        type: 'p',
        text: 'Apple has the same gap. The two stores give you two partial lists and no combined view, and the charges people forget are almost always the ones outside both.',
      },
      {
        type: 'h2',
        text: 'One list instead of two partial ones',
      },
      {
        type: 'p',
        text: 'Suprascribe works from your inbox instead of an app store, so Google Play receipts, App Store receipts, Stripe invoices, and direct company billing all land in the same list. The list also survives a switch of phone, or using both platforms, because it was never tied to a store account.',
      },
      {
        type: 'p',
        text: 'Quick Unsubscribe then takes you straight to each service’s own cancel page. That helps most with merchant-billed charges, where there is no Play Store screen to fall back on.',
        links: [{ text: 'Quick Unsubscribe', href: '/free-subscription-manager' }],
      },
      {
        type: 'callout',
        text: 'Suprascribe is free for manual tracking with no bank access required, and installs as an app on Android straight from the browser. PRO adds inbox auto-discovery, quick unsubscribe, renewal reminders and more as a one-time payment.',
      },
    ],
  },
  {
    slug: 'how-to-track-subscriptions-on-iphone-and-android',
    topics: ['mobile', 'discovery', 'tools'],
    title: 'How to Track Subscriptions on iPhone and Android in 2026',
    metaTitle: 'Track Subscriptions on iPhone & Android',
    description:
      'Track subscriptions on your phone without app store limits or bank linking: the best cross-platform tools and built-in options for iPhone and Android.',
    publishedAt: '2026-08-18',
    updatedAt: '2026-09-02',
    readingTimeMin: 7,
    intro:
      'Your phone already has a subscription list in Settings or the Play Store, but it only shows a fraction of what you pay for. Here is how to track every subscription on iPhone and Android, including the ones Apple and Google do not bill.',
    faqQuestions: [
      'How do I cancel a subscription on my iPhone?',
      'How do I cancel a subscription on Android?',
      'How do I find all my subscriptions?',
    ],
    faq: [
      {
        question: "Why don't my phone's subscription settings show everything I pay for?",
        answer:
          'Because each store only lists what it bills. Settings on iPhone shows App Store purchases; Play Store shows Google Play purchases. Browser signups, Stripe and Paddle checkouts, streaming billed straight to your card, PayPal automatic payments and direct debits appear in neither, and for most people that second group is the larger one.',
      },
      {
        question: 'Can I track subscriptions on my phone without installing an app?',
        answer:
          'Yes. A web-based tracker installs as a PWA straight from the browser: on iPhone tap Share then Add to Home Screen, on Android use the Chrome install prompt. It gets an app icon and its own window, updates automatically, and is not tied to a store account, so the same list works if you switch between iPhone and Android.',
      },
    ],
    relatedSlugs: [
      'cancel-subscriptions-iphone',
      'cancel-subscriptions-android',
      'how-to-find-all-your-subscriptions',
    ],
    relatedPageLinks: [
      { href: '/free-subscription-tracker', label: 'Free Subscription Tracker' },
      {
        href: '/subscription-tracker-without-bank-account',
        label: 'Tracker With No Bank Linking',
      },
      { href: '/subscription-cost-calculator', label: 'Subscription Cost Calculator' },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: iPhone users can check Settings → [your name] → Subscriptions. Android users can check Play Store → Profile → Payments & subscriptions → Subscriptions. Both lists are incomplete because they only show App Store or Google Play billing. To track everything, including direct merchant charges and PayPal, use a cross-platform tracker like Suprascribe that scans your inbox.',
      },
      {
        type: 'p',
        text: 'Both phone platforms give you a clean list of the subscriptions they bill themselves and show nothing else. For a complete picture you have to look beyond the built-in screens.',
      },
      {
        type: 'h2',
        text: 'What your phone already shows you',
      },
      {
        type: 'h3',
        text: 'iPhone: Settings → Subscriptions',
      },
      {
        type: 'p',
        text: 'On iPhone, open Settings, tap your name at the top, then tap Subscriptions. This lists every subscription billed through your Apple Account, and you can cancel, change plans, or see renewal dates from here. Start here, but remember it only covers App Store purchases.',
      },
      {
        type: 'h3',
        text: 'Android: Play Store → Subscriptions',
      },
      {
        type: 'p',
        text: 'On Android, open the Play Store, tap your profile, then Payments & subscriptions → Subscriptions. Google Play also lets you pause payments for one to three months instead of cancelling. Again, this only covers subscriptions billed through Google Play.',
      },
      {
        type: 'callout',
        text: 'Deleting an app does not cancel its subscription, on either platform. Plenty of people assume it does and keep paying. The subscription lives in your Apple or Google account, not on your phone.',
      },
      {
        type: 'h2',
        text: 'What your phone hides',
      },
      {
        type: 'p',
        text: 'Most people have more subscriptions billed outside the app stores than inside them. The following will never appear in Settings or the Play Store:',
      },
      {
        type: 'table',
        table: {
          caption: 'What neither store shows you, and where it is billed instead',
          rowHeaders: true,
          headers: ['What your phone hides', 'Where it is billed instead'],
          rows: [
            ['Signups made in a browser', "The service's own account settings"],
            ['Software on Stripe, Paddle, or a company checkout', "The company's own billing page"],
            ['Streaming billed straight to your card', "The service's own account settings"],
            ['PayPal automatic payments', 'PayPal → Settings → Payments'],
            ['Gyms, insurance, other direct debits', 'Direct debit with the provider'],
          ],
        },
      },
      {
        type: 'p',
        text: 'So a phone-only audit usually misses the subscriptions that cost the most: the ones you signed up for and forgot.',
      },
      {
        type: 'h2',
        text: 'The best cross-platform trackers',
      },
      {
        type: 'p',
        text: 'If you use both iPhone and Android, or want one list that works everywhere, use a web-based tracker. The main options for phone users:',
      },
      {
        type: 'ul',
        items: [
          'Suprascribe: web-based, works as a PWA on iPhone and Android, email-based discovery, no bank linking',
          'Bobby: iOS-only, manual entry, polished interface',
          'Subby: mobile-only, manual entry, ad-supported unlimited free tier',
          'Rocket Money: cross-platform, but bank-linked and monthly fee',
        ],
      },
      {
        type: 'p',
        text: 'Of these, Suprascribe is the only one with automatic discovery on both platforms that does not ask for your bank login. It installs from the browser like a native app and works whether your next phone is an iPhone or Android.',
        links: [{ text: 'Suprascribe', href: '/free-subscription-tracker' }],
      },
      {
        type: 'h2',
        text: 'How to set up a universal tracker',
      },
      {
        type: 'ol',
        items: [
          'Open the tracker in your phone browser',
          'Add it to your home screen. On iPhone, tap Share then Add to Home Screen; on Android, use the install prompt in Chrome',
          'Connect the email account where your receipts arrive, or add subscriptions manually',
          'Review the list, set renewal reminders, and cancel anything unused',
        ],
      },
      {
        type: 'p',
        text: 'Once installed as a PWA, the tracker opens in its own window with an app icon and updates automatically. It behaves like an app without store restrictions or commission fees.',
      },
      {
        type: 'h2',
        text: 'Why web-based beats store-locked',
      },
      {
        type: 'p',
        text: 'A tracker tied to the App Store or Google Play only knows what that store knows. A web-based tracker works from your inbox, where every subscription leaves a trace regardless of platform, and it moves with you when you switch phones.',
      },
      {
        type: 'p',
        text: 'Store-locked apps also tend to bill through the store, which adds a commission that gets passed on to you. Staying web-first is part of why Suprascribe can keep PRO as a one-time payment.',
      },
      {
        type: 'h2',
        text: 'Keep the phone lists as a backup',
      },
      {
        type: 'p',
        text: 'The built-in iPhone and Android subscription screens are still useful. Check them quarterly, especially after a free trial, as one source among several. Pair them with a universal tracker and an occasional bank-statement scan and you will catch almost everything.',
      },
      {
        type: 'callout',
        text: 'Suprascribe works on iPhone, Android, and desktop from the same account. The free tier is unlimited for manual tracking, and PRO scans your inbox to find forgotten subscriptions for a one-time payment, with no monthly fee and no bank access.',
        links: [{ text: 'free tier', href: '/login?tab=signup' }],
      },
    ],
  },
]
