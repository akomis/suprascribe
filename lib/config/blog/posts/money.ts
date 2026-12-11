import type { BlogPost } from '../types'

export const moneyGuides: BlogPost[] = [
  {
    slug: 'subscription-fatigue',
    topics: ['money', 'discovery'],
    title: 'Subscription fatigue: how to audit and take back control',
    metaTitle: 'Subscription Fatigue: How to Audit & Fix',
    description:
      'Subscription fatigue is what happens when small recurring charges pile up. How to audit your subscriptions and stop paying for the ones you do not use.',
    metaDescription:
      'Subscription fatigue is what happens when small recurring charges pile up. How to audit your subscriptions and stop paying for the ones you do not use.',
    publishedAt: '2026-04-14',
    updatedAt: '2026-09-02',
    readingTimeMin: 6,
    intro:
      'A streaming service here, a cloud backup there. Each one is small, and together they add up to a monthly bill nobody ever agreed to. The fix starts with an audit.',
    faqQuestions: [
      'Is Suprascribe really free?',
      "What's the difference between Basic and PRO?",
      'How do renewal reminders work?',
    ],
    faq: [
      {
        question: 'How often should I audit my subscriptions?',
        answer:
          'Twice a year is enough for most people. Any less and annual renewals slip through unnoticed for a full billing cycle; any more and you are re-reading the same list. Pick two fixed dates you will remember, such as January and July, and do the whole audit in one sitting each time.',
      },
      {
        question: 'Should I pause a subscription instead of cancelling it?',
        answer:
          'Pause is a retention tool. It keeps your account, your payment method and your habit in place, and most pauses end automatically and billing starts again. Use it when you know which month you will come back. If you are pausing because you cannot decide, cancel: re-subscribing later takes about a minute, and you keep the money in the meantime.',
      },
    ],
    relatedSlugs: [
      'subscription-fatigue-statistics',
      'how-to-cancel-subscriptions',
      'how-to-save-money-fast',
      'best-free-subscription-manager',
    ],
    relatedPageLinks: [{ href: '/free-subscription-manager', label: 'Free Subscription Manager' }],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: Subscription fatigue is the cost and the hassle of paying for more recurring services than you use. The fix is an audit: list every active charge, add up the monthly total, and cancel anything you have not used in the past 30 days.',
      },
      {
        type: 'p',
        text: 'Subscription fatigue is the tiredness that comes from managing, and paying for, more recurring services than you use. It builds up from dozens of sign-ups that each looked reasonable at the time, until the total is a real monthly cost.',
      },
      {
        type: 'h2',
        text: 'Why subscriptions pile up',
      },
      {
        type: 'p',
        text: 'Subscription businesses make signing up easy and cancelling hard. Free trials convert to paid plans automatically, annual plans take a full year of payment up front, and "pause" buttons exist to keep you from cancelling.',
      },
      {
        type: 'p',
        text: 'So most people end up paying for more subscriptions than they can name from memory.',
      },
      {
        type: 'h2',
        text: 'How to run a subscription audit',
      },
      {
        type: 'p',
        text: 'An audit means listing every recurring charge, deciding what each one is worth to you, and keeping only the ones that pass. Five steps:',
      },
      {
        type: 'ol',
        items: [
          'List every subscription you have (use email search, bank statements, or a tool like Suprascribe to make sure the list is complete)',
          'Note the monthly cost in a single currency for easy comparison',
          'For each subscription, ask: "Did I use this in the last 30 days?"',
          'For ones you did not use: "Will I realistically use this in the next 30 days?"',
          'Cancel everything that fails both tests',
        ],
      },
      {
        type: 'callout',
        text: 'Be honest with yourself at step 3. "I might watch it one day" is not the same as "I actively use this." If a subscription sat unused for a month, it will probably sit unused for another month.',
      },
      {
        type: 'table',
        table: {
          caption: 'What to do with each answer',
          rowHeaders: true,
          headers: ['Your answer', 'What it means', 'What to do'],
          rows: [
            ['Used in the last 30 days', 'It is earning its cost', 'Keep it'],
            [
              'Not used, but I will in the next 30',
              'Dormant rather than dead',
              'Keep it and set a renewal reminder',
            ],
            ['Neither', 'This is the money leaving for nothing', 'Cancel it'],
          ],
        },
      },
      {
        type: 'h2',
        text: 'Set a subscription budget',
      },
      {
        type: 'p',
        text: 'After your audit, decide on a maximum monthly spend for all subscriptions combined. Treat it like a budget line item. When a new subscription tempts you, ask which existing one you would drop to make room for it.',
      },
      {
        type: 'p',
        text: 'A fixed budget stops the list from growing on its own, because every new sign-up now means cancelling something else.',
      },
      {
        type: 'h2',
        text: 'Use renewal reminders for annual plans',
      },
      {
        type: 'p',
        text: 'Annual subscriptions slip through audits most easily. You pay in January, forget about it, and the next charge arrives the following January before you have thought about it again. A reminder 7 to 14 days before each annual billing date gives you time to decide whether to renew or cancel before the charge.',
      },
      {
        type: 'p',
        text: 'Suprascribe PRO sends an email before each subscription renews, so a forgotten annual charge does not take you by surprise.',
      },
      {
        type: 'h2',
        text: 'What a subscription manager does',
      },
      {
        type: 'p',
        text: 'A subscription manager gives you one place to see what you pay and warns you before renewals. Suprascribe has a free dashboard for manual tracking. PRO adds automatic discovery from your inbox, a spending calendar and reminder emails.',
      },
    ],
  },
  {
    slug: 'how-to-find-hidden-subscriptions-bank-statement',
    topics: ['discovery', 'money'],
    title: 'How to find hidden subscriptions on your bank statement',
    metaTitle: 'Find Hidden Subscriptions on Statements',
    description:
      'How to find hidden subscriptions on your bank statement in a 30-minute audit: read the statement, decode labels like APPLE.COM/BILL and GOOGLE *, and check every app store.',
    metaDescription:
      'Find hidden subscriptions on your bank statement in a 30-minute audit: read the statement, decode labels like APPLE.COM/BILL, and check every app store.',
    publishedAt: '2026-07-26',
    updatedAt: '2026-09-02',
    readingTimeMin: 6,
    intro:
      'The subscriptions people forget are usually the ones hidden behind cryptic statement labels and app-store billing. This audit finds them in about half an hour.',
    faqQuestions: [
      'How do I find all my subscriptions?',
      'Is there a subscription tracker that does not require bank access?',
    ],
    faq: [
      {
        question: 'How many months of bank statements should I check?',
        answer:
          'Three months to find the monthly charges, then a full twelve to catch the annual ones. The twelve-month pass matters more than it sounds: annual subscriptions charge once and stay invisible for the other eleven months, and they are usually the largest single amounts on the list.',
      },
      {
        question: 'What does APPLE.COM/BILL mean on my bank statement?',
        answer:
          'It is an App Store or Apple subscription, but the statement does not say which one. Apple bills everything through the same descriptor, so a single APPLE.COM/BILL line could be iCloud storage, an app subscription, or Apple TV+. The only way to identify it is to open Settings, tap your name, and read the Subscriptions list directly.',
      },
      {
        question: 'Why do some subscriptions never show up on my bank statement?',
        answer:
          'Because the charge is settled somewhere else first. Anything paid from a PayPal balance, a stored card you have forgotten, a gift-card balance, or a second account will not appear on the statement you are reading. That is why you also have to open each billing hub (Apple, Google Play, PayPal, Amazon) and read what is listed there.',
      },
    ],
    relatedSlugs: [
      'how-to-find-all-your-subscriptions',
      'how-to-cancel-subscriptions',
      'best-free-subscription-manager',
    ],
    relatedPageLinks: [
      { href: '/free-subscription-tracker', label: 'Free Subscription Tracker' },
      { href: '/rocket-money-alternative', label: 'Rocket Money Alternative' },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: Review at least three months of bank and card statements, sorted by merchant, to spot repeating charges, then check 12 months for annual renewals. Decode cryptic labels: APPLE.COM/BILL is an App Store subscription, GOOGLE * is a Play Store one. Then audit each billing hub directly: Apple Subscriptions, Google Play, PayPal automatic payments, and Amazon Memberships.',
      },
      {
        type: 'p',
        text: 'Many recurring charges never appear under a name you would recognise. They are billed through an intermediary such as Apple, Google or PayPal and land on your statement as a code, which is a big reason people undercount their subscriptions.',
      },
      {
        type: 'h2',
        text: 'Step 1: Pull three months, sorted by merchant',
      },
      {
        type: 'p',
        text: 'Download at least three months of checking-account and credit-card statements. If your banking app can sort or group by merchant, use it, because recurring charges then sit together and are easy to spot. Look for repeated names and identical amounts, especially the round prices subscriptions favour ($4.99, $9.99, $14.99).',
      },
      {
        type: 'callout',
        text: 'Then repeat the scan across a full 12 months. Annual subscriptions only charge once a year, so a three-month window misses them entirely, and annual charges are usually the biggest.',
      },
      {
        type: 'h2',
        text: 'Step 2: Decode the cryptic labels',
      },
      {
        type: 'p',
        text: 'App-store and platform billing hides the real service behind a generic code. These are the ones that catch people out:',
      },
      {
        type: 'table',
        table: {
          caption: 'What cryptic statement labels actually mean',
          rowHeaders: true,
          headers: ['Statement label', 'What it actually is'],
          rows: [
            [
              'APPLE.COM/BILL',
              'An App Store or Apple subscription. The service name is not on the statement',
            ],
            ['GOOGLE *<name>', 'A Google Play charge. "GOOGLE *YouTube" is YouTube Premium'],
            ['PAYPAL *<name>', 'Billed through a PayPal automatic-payment agreement'],
            [
              'An unfamiliar company name',
              'A parent company or payment processor. Search the name online',
            ],
          ],
        },
      },
      {
        type: 'h2',
        text: 'Step 3: Check each billing hub directly',
      },
      {
        type: 'p',
        text: 'A statement tells you money left your account, but not always what for. Open each hub and read its subscription list:',
      },
      {
        type: 'ul',
        items: [
          'Apple: Settings → tap your name → Subscriptions (shows active and recently expired)',
          'Android / Google: Play Store → Profile → Payments & subscriptions → Manage subscriptions',
          'PayPal: paypal.com → Settings → Payments → Manage automatic payments',
          'Amazon: Account → Memberships & Subscriptions',
        ],
      },
      {
        type: 'h2',
        text: 'Step 4: Write down the full list',
      },
      {
        type: 'p',
        text: 'For every charge you confirm, record the service name, the amount, the billing cycle, and the next renewal date. With that list you can see what you pay each month and each year, which a pile of statement lines never shows you.',
      },
      {
        type: 'h2',
        text: 'A faster way: scan your inbox',
      },
      {
        type: 'p',
        text: 'The manual audit works, but it is slow and easy to abandon halfway. Your inbox holds a receipt or renewal notice for almost every subscription, so it is a more complete record than any single statement. You can automatically find your subscriptions by scanning that inbox and get the same list in minutes, without connecting your bank account.',
        links: [
          {
            text: 'automatically find your subscriptions',
            href: '/blog/how-to-find-all-your-subscriptions',
          },
        ],
      },
      {
        type: 'callout',
        text: 'Suprascribe finds subscriptions by scanning your email. It does not use Plaid or ask for access to any financial account. Manual tracking is free, and inbox auto-discovery is a one-time PRO upgrade.',
      },
    ],
  },
  {
    slug: 'how-to-save-money-fast',
    topics: ['money'],
    title: 'How to Save Money Fast: 5 Things That Work This Month',
    metaTitle: 'How to Save Money Fast: 5 Real Tactics',
    description:
      'How to save money fast: five ways to cut spending this month, starting with the recurring charges leaving your account for things you no longer use.',
    publishedAt: '2026-07-29',
    updatedAt: '2026-09-02',
    readingTimeMin: 7,
    intro:
      'Most saving advice asks you to change your habits and wait. These five take effect this month. The second one usually saves the most, because it stops money you are already spending on things you do not use.',
    faqQuestions: [
      'What is the fastest way to cut my monthly spending?',
      'How much does the average person spend on subscriptions?',
    ],
    faq: [
      {
        question: 'How much can I actually save by cancelling unused subscriptions?',
        answer:
          'The 2025 CNET/YouGov survey put average American subscription spending at about $90 a month, with roughly $17 of that on services people barely use, or around $205 a year. Your own figure may well be higher, because the forgotten charges are the ones you are not counting.',
      },
      {
        question: 'What is the fastest single thing I can do this month?',
        answer:
          'Cancel the recurring charges you are not using. The other tactics ask you to keep making better decisions in future. This one recovers money that is already leaving your account, takes one afternoon, and does not need repeating, because a cancelled subscription stays cancelled.',
      },
      {
        question: 'Is it worth calling to renegotiate a bill, or should I just switch?',
        answer:
          'Get the competitor quote first, then call. Retention teams respond to a number they can match, and a complaint without one gets you very little. Switching outright usually saves slightly more, but it costs an afternoon of setup, so for most people a matched offer on the existing phone, broadband or insurance plan is the better return per hour.',
      },
    ],
    relatedSlugs: [
      'how-to-cancel-subscriptions',
      'how-much-americans-spend-on-subscriptions',
      'subscription-fatigue',
    ],
    relatedPageLinks: [
      { href: '/subscription-cost-calculator', label: 'Subscription Cost Calculator' },
      { href: '/free-subscription-tracker', label: 'Free Subscription Tracker' },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: Put a 48-hour delay on non-essential purchases. Audit and clear out your recurring payments, which is the fastest single win. Renegotiate your three biggest fixed bills. Automate a transfer on payday before you can spend it. Run a 30-day no-buy on whichever category your statement says is worst.',
      },
      {
        type: 'p',
        text: 'The quickest savings come from spending you can stop without living any differently. Most budgeting advice asks you to want less, which takes time. These tips go after two things instead: purchases you have not made yet, and payments you are already making for nothing.',
      },
      {
        type: 'h2',
        text: '1. Put a 48-hour rule on non-essential purchases',
      },
      {
        type: 'p',
        text: 'Add anything non-essential to a list instead of a basket, and revisit it in two days. The delay costs nothing and takes the urgency out of online checkouts, with their limited-time banners, one-click buttons and saved cards.',
      },
      {
        type: 'p',
        text: 'Deciding later is much easier to stick to than a ban. Some of the list stops looking appealing by the time you come back to it, and whatever survives two days was probably worth buying.',
      },
      {
        type: 'h2',
        text: '2. Clear out your recurring payments',
      },
      {
        type: 'p',
        text: 'The other tips on this page change decisions you have not made yet. This one recovers money already leaving your account each month for services you do not use, so it is the only item here with a guaranteed, immediate return.',
      },
      {
        type: 'p',
        text: 'A 2025 CNET survey conducted with YouGov put average American subscription spending at about $90 a month, with roughly $17 of that going to services people barely touch. That is about $205 a year for nothing. Your own number may be higher or lower, and you will not know it until you add it up.',
      },
      {
        type: 'h3',
        text: 'Step 1: Build the complete list',
      },
      {
        type: 'p',
        text: 'Subscriptions get forgotten because no single place lists them all. You have to check four separate hubs, and even then you will miss the ones billed directly:',
      },
      {
        type: 'table',
        table: {
          caption: 'The four billing hubs to check',
          rowHeaders: true,
          headers: ['Where to check', 'Path'],
          rows: [
            ['iPhone', 'Settings → [your name] → Subscriptions'],
            ['Android', 'Play Store → Subscriptions'],
            ['PayPal', 'Settings → Payments → Automatic payments'],
            ['Amazon', 'Account → Memberships & Subscriptions'],
          ],
        },
      },
      {
        type: 'p',
        text: 'Then pull three months of bank and card statements and look for repeating amounts on repeating dates. Three months matters because it catches quarterly charges and gives you a second look at anything you might have written off as a one-off. Search your email for "receipt", "invoice", "renewal", and "your subscription" to catch the rest.',
      },
      {
        type: 'h3',
        text: 'Step 2: Sort the list',
      },
      {
        type: 'p',
        text: 'Write every charge into one list with its cost and renewal date, then mark each one: used this month, used this year, or not used. Be honest at that third category. "I might watch it one day" is not usage. If it sat untouched for a month it will probably sit untouched for the next one too, and these are the charges behind the roughly $200 a year the survey found.',
      },
      {
        type: 'h3',
        text: 'Step 3: Cancel in one sitting',
      },
      {
        type: 'p',
        text: 'Do the cancellations immediately, in one block, while the list is in front of you. Spread them across a week and the audit usually stalls: each cancellation is small enough to put off, and the ones you put off renew.',
      },
      {
        type: 'p',
        text: 'Watch for two things as you go. Anything billed through Apple or Google has to be cancelled in that store, because the company website cannot stop it. For annual plans, check the terms before you confirm: Adobe, for one, charges 50% of the remaining balance to leave an annual plan early.',
        links: [
          { text: 'billed through Apple', href: '/blog/cancel-subscriptions-iphone' },
          { text: 'Adobe', href: '/blog/how-to-cancel-adobe' },
        ],
      },
      {
        type: 'callout',
        text: 'Quick Unsubscribe takes you straight to the cancel page for each service in your list, so you do not have to hunt through account settings for a button the company has buried.',
        links: [{ text: 'Quick Unsubscribe', href: '/free-subscription-manager' }],
      },
      {
        type: 'h2',
        text: '3. Renegotiate your three biggest fixed bills',
      },
      {
        type: 'p',
        text: 'Phone, broadband, and insurance are priced on the assumption that you will not check. The best price goes to new customers, and existing customers roll onto a higher rate at the end of each contract term.',
      },
      {
        type: 'p',
        text: 'Get a competitor quote first, then call and ask to be matched. Say plainly that you are considering switching and name the number. It is one afternoon of unpleasant phone calls for a saving that repeats every month for a year, which makes it the highest hourly rate available to most people.',
      },
      {
        type: 'h2',
        text: '4. Move money out of reach on payday',
      },
      {
        type: 'p',
        text: 'Set up an automatic transfer to a separate savings account for the day after you are paid. Saving what is left at the end of the month rarely works, because spending grows to fill whatever balance you can see.',
      },
      {
        type: 'p',
        text: 'Start with an amount small enough that you will not reverse it in week three. A transfer you leave alone for six months beats an ambitious one you cancel in February.',
      },
      {
        type: 'h2',
        text: '5. Run a 30-day no-buy on one category',
      },
      {
        type: 'p',
        text: 'Pick one category and stop spending in it for 30 days. Keep it to one: broad restrictions tend to collapse within a fortnight, and when they do, people usually drop the rest of their plan too.',
      },
      {
        type: 'p',
        text: 'Choose the category from your statement. People often guess wrong about where their discretionary money goes, and the no-buy only helps if it targets the category that is actually largest, which may not be the one that feels most indulgent.',
      },
      {
        type: 'h2',
        text: 'Why start with the subscriptions',
      },
      {
        type: 'p',
        text: 'Tips 1, 3, 4, and 5 all need ongoing effort. Tip 2 takes one afternoon and then keeps paying out on its own, because a cancelled subscription stays cancelled. Do that one today.',
      },
      {
        type: 'p',
        text: 'You will need to repeat it eventually, because new subscriptions pile up. If you keep a live list of every recurring charge with its renewal date, you catch the next forgotten trial before it converts instead of eleven months later.',
      },
      {
        type: 'callout',
        text: 'Suprascribe is free for manual subscription tracking and never asks for bank access. PRO, a one-time payment, scans your inbox for recurring charges you have forgotten and emails you before each renewal.',
      },
    ],
  },
  {
    slug: 'how-to-get-finances-under-control',
    topics: ['money', 'tools'],
    title: 'How to Get Your Finances Under Control: A 7-Step Plan',
    metaTitle: 'How to Get Your Finances Under Control',
    description:
      'How to get your personal finances under control in seven steps: find your real monthly number, sort fixed, recurring and variable costs, deal with recurring payments first, then build a buffer, pay down debt and automate saving.',
    metaDescription:
      'Get your finances under control in seven steps: find your monthly number, fix recurring payments first, build a buffer, pay down debt, automate saving.',
    publishedAt: '2026-12-02',
    readingTimeMin: 9,
    intro:
      'Getting your finances under control starts with knowing where the money goes, and for most people that is less obvious than it sounds. Rent and bills are easy to name. The recurring charges, small purchases and annual fees around them are not. This plan takes about a month, starts with the quickest wins, and ends with a 20-minute monthly review that keeps it working.',
    faqQuestions: [
      'What is the fastest way to cut my monthly spending?',
      'How much does the average person spend on subscriptions?',
      'How do I calculate my total monthly subscription cost?',
    ],
    faq: [
      {
        question: 'What is the first step to getting my finances under control?',
        answer:
          'Find your real monthly number: take-home pay minus everything that leaves your account in a typical month. Use three months of bank and card statements, not memory, because the figure in your head usually leaves out annual fees, app-store charges and small recurring payments. Every other step depends on that number.',
      },
      {
        question: 'Should I pay off debt or build savings first?',
        answer:
          'Build a small buffer first, then focus on debt. Without any savings, the next car repair or broken phone goes on a credit card and undoes your progress. Many people aim for a starter buffer of around one month of essential costs, then put extra money toward high-interest debt before building the full emergency fund.',
      },
      {
        question: 'Which is better, the debt avalanche or the debt snowball?',
        answer:
          'The avalanche (highest interest rate first) costs less in total interest. The snowball (smallest balance first) clears whole debts sooner, which keeps some people motivated. If the interest rates on your debts are close, the snowball costs little extra. If one debt has a much higher rate, the avalanche usually wins.',
      },
      {
        question: 'How often should I review my finances?',
        answer:
          'Once a month for about 20 minutes, on a fixed date shortly after payday. Check that your savings transfer went through, look at the total for recurring payments, review any renewals coming up in the next month, and compare spending against last month. A short regular review is easier to keep up than an occasional big one.',
      },
    ],
    relatedSlugs: [
      'how-to-save-money-fast',
      'subscription-fatigue',
      'how-to-find-hidden-subscriptions-bank-statement',
      'open-source-personal-finance-tools',
    ],
    relatedPageLinks: [
      { href: '/subscription-cost-calculator', label: 'Subscription Cost Calculator' },
      { href: '/free-subscription-tracker', label: 'Free Subscription Tracker' },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: Work out what comes in and what goes out each month. Sort your costs into fixed, recurring and variable. Deal with recurring payments first, because cancelling what you do not use saves money every month with no further effort. Then build a small buffer, pick a debt payoff method, automate saving on payday, and review everything for 20 minutes once a month.',
      },
      {
        type: 'p',
        text: 'Most money advice starts with a budget. A budget is hard to stick to if you do not know what you already spend, so this plan starts by finding out, then fixes the easiest costs first. Each step builds on the one before it.',
      },
      {
        type: 'diagram',
        diagram: {
          kind: 'timeline',
          alt: 'The first 30 days of the plan: on day 1 you work out your monthly number, in the first week you sort costs and clear out recurring payments, in week two you set up a buffer and an automatic savings transfer, in week three you choose a debt method, and on day 30 you run your first monthly review.',
          caption:
            'Most of the work happens in the first two weeks. After that it is a monthly habit.',
          data: {
            events: [
              {
                date: 'Day 1',
                label: 'Work out your real monthly number',
                detail: 'Three months of statements, one total.',
              },
              {
                date: 'Week 1',
                label: 'Sort your costs and clear out recurring payments',
                detail: 'The step with the quickest payback.',
                emphasis: true,
              },
              { date: 'Week 2', label: 'Start a buffer and automate a payday transfer' },
              { date: 'Week 3', label: 'Choose a debt payoff method' },
              { date: 'Day 30', label: 'First 20-minute monthly review' },
            ],
          },
        },
      },
      {
        type: 'h2',
        text: 'Step 1: Find your real monthly number',
      },
      {
        type: 'p',
        text: 'Download three months of statements for every bank account and card you use. Three months smooths out one-off months and catches quarterly charges. Then fill in five lines:',
      },
      {
        type: 'table',
        table: {
          caption: 'Your one-page money snapshot',
          rowHeaders: true,
          headers: ['Line', 'Where to find it'],
          rows: [
            ['Take-home pay', 'Payslips, or the deposits on your bank statement'],
            ['Fixed bills', 'Rent or mortgage, insurance, loan payments, utilities'],
            ['Recurring payments', 'Subscriptions, memberships, app-store and PayPal charges'],
            ['Debt payments', 'Credit card and loan minimums, plus anything extra you pay'],
            ['Variable spending', 'Everything else, averaged over the three months'],
          ],
        },
      },
      {
        type: 'p',
        text: 'Take-home pay minus the other four lines is your monthly margin. If it is negative, the next three steps matter more. If it is positive but you never seem to have money left, the gap is usually in the recurring and variable lines.',
      },
      {
        type: 'h2',
        text: 'Step 2: Sort spending into fixed, recurring and variable',
      },
      {
        type: 'p',
        text: 'Each type of spending changes in a different way, so each needs a different fix:',
      },
      {
        type: 'table',
        table: {
          caption: 'Three types of spending and how to control each',
          rowHeaders: true,
          headers: ['Type', 'Examples', 'How it changes', 'How to control it'],
          rows: [
            [
              'Fixed',
              'Rent, mortgage, insurance, loans, phone and broadband contracts',
              'Rarely, usually at a contract renewal',
              'Renegotiate or switch when the contract ends',
            ],
            [
              'Recurring',
              'Streaming, software, gym, cloud storage, app subscriptions',
              'Whenever a trial converts, a price rises or you sign up for something',
              'Keep one list, cancel what you do not use, set renewal reminders',
            ],
            [
              'Variable',
              'Groceries, eating out, fuel, shopping',
              'Every week',
              'A spending limit per category and a delay on non-essential purchases',
            ],
          ],
        },
      },
      {
        type: 'p',
        text: 'Recurring payments are the category that grows without a decision. Nobody chooses to spend more on subscriptions each year. Trials convert, prices rise and the old ones keep running. That makes recurring payments the best place to start.',
      },
      {
        type: 'h2',
        text: 'Step 3: Get recurring payments under control first',
        badge: 'Fastest win',
      },
      {
        type: 'p',
        text: 'A 2025 CNET survey conducted with YouGov put average American subscription spending at about $90 a month, with roughly $17 of that, about $205 a year, going to services people rarely or never use. Cancelling an unused subscription takes a few minutes and keeps saving money every month after, which no other step on this list can claim.',
        links: [
          { text: 'A 2025 CNET survey', href: '/blog/how-much-americans-spend-on-subscriptions' },
        ],
      },
      {
        type: 'p',
        text: 'The hard part is finding them all. Subscriptions are billed through app stores, PayPal, cards and direct debits, and no single statement shows every one. There are a few ways to build the full list:',
      },
      {
        type: 'table',
        table: {
          caption: 'Ways to track your recurring payments',
          rowHeaders: true,
          headers: ['Method', 'Effort', 'What it catches', 'Cost'],
          rows: [
            [
              'Statement and app-store audit',
              'An hour or two, repeated a few times a year',
              'Charges on the accounts you check',
              'Free',
            ],
            [
              'Spreadsheet',
              'Setup plus an edit for every change',
              'Only what you remember to add',
              'Free',
            ],
            [
              'Bank-linked app',
              'A few minutes to link accounts',
              'Charges on connected accounts',
              'Usually a monthly fee, plus full access to your transactions',
            ],
            [
              'Suprascribe',
              'About ten minutes to scan and review',
              'Anything that emailed you a receipt, on any card or store',
              'Free for manual tracking; PRO is a one-time payment',
            ],
          ],
        },
      },
      {
        type: 'p',
        text: 'Suprascribe handles this whole category. It scans your inbox for subscription receipts and renewal notices, so it finds subscriptions billed through Apple, Google, PayPal or a card you rarely look at, without asking for bank access. You get one list with every recurring payment, its cost and its next renewal date. PRO adds an email before each renewal and Quick Unsubscribe, which takes you straight to each service’s cancel page.',
        links: [{ text: 'scans your inbox', href: '/blog/track-subscriptions-automatically' }],
      },
      {
        type: 'p',
        text: 'If you would rather do it by hand, the bank statement audit and the spreadsheet template both work. Whichever you choose, finish with a number: the monthly total of every recurring payment you decided to keep.',
        links: [
          {
            text: 'bank statement audit',
            href: '/blog/how-to-find-hidden-subscriptions-bank-statement',
          },
          { text: 'spreadsheet template', href: '/blog/subscription-tracker-spreadsheet-template' },
        ],
      },
      {
        type: 'h2',
        text: 'Step 4: Build a small buffer',
      },
      {
        type: 'p',
        text: 'Before attacking debt, put aside a starter buffer, often around one month of essential costs. Without it, the next car repair or broken laptop goes on a credit card and wipes out a month of progress. Keep it in a separate savings account you do not see every day.',
      },
      {
        type: 'p',
        text: 'Once high-interest debt is gone, keep building toward a full emergency fund. A common target is three to six months of essential costs; the right figure depends on how secure your income is and whether anyone else depends on it.',
      },
      {
        type: 'h2',
        text: 'Step 5: Pick a debt payoff method',
      },
      {
        type: 'p',
        text: 'Pay the minimum on every debt, then put every extra amount toward one debt at a time. The two standard methods differ only in which debt goes first:',
      },
      {
        type: 'diagram',
        diagram: {
          kind: 'compare-columns',
          alt: 'Debt avalanche compared with debt snowball. The avalanche pays the highest interest rate first and costs the least in interest, but the first debt can take a long time to clear. The snowball pays the smallest balance first and clears whole debts quickly, but usually costs more interest.',
          caption: 'Both work. The one you will stick with is the better choice.',
          data: {
            left: {
              title: 'Avalanche: highest interest rate first',
              points: [
                { text: 'Lowest total interest paid', good: true },
                { text: 'Usually debt-free slightly sooner', good: true },
                { text: 'The first debt can take a long time to clear', good: false },
              ],
            },
            right: {
              title: 'Snowball: smallest balance first',
              points: [
                { text: 'Clears whole debts quickly', good: true },
                { text: 'Fewer payments to manage sooner', good: true },
                { text: 'Usually costs more in interest', good: false },
              ],
            },
          },
        },
      },
      {
        type: 'p',
        text: 'If your interest rates are close together, the snowball costs little extra and the early wins help. If one debt, usually a credit card, charges far more than the others, pay that one first.',
      },
      {
        type: 'h2',
        text: 'Step 6: Automate saving on payday',
      },
      {
        type: 'p',
        text: 'Set up an automatic transfer to savings for the day after you are paid, and another for any extra debt payment. Money that leaves before you see it does not get spent. Start with an amount small enough that you will not cancel it in the third week of the month, and raise it as recurring and variable costs come down.',
        links: [{ text: 'Set up an automatic transfer', href: '/blog/how-to-save-money-fast' }],
      },
      {
        type: 'h2',
        text: 'Step 7: Review for 20 minutes a month',
      },
      {
        type: 'p',
        text: 'Pick a fixed date a few days after payday and go through the same checklist each time:',
      },
      {
        type: 'table',
        table: {
          caption: 'A 20-minute monthly money review',
          rowHeaders: true,
          headers: ['Check', 'Time', 'What you are looking for'],
          rows: [
            ['Savings and debt transfers', '2 min', 'Both went through on payday'],
            [
              'Recurring payments total',
              '5 min',
              'Anything new, anything more expensive, anything unused',
            ],
            [
              'Renewals in the next 30 days',
              '3 min',
              'Annual plans and trials to keep or cancel before they charge',
            ],
            ['Variable spending', '5 min', 'The category that grew most against last month'],
            ['Debt balances', '3 min', 'The target debt is shrinking'],
            ['One change for next month', '2 min', 'A single, specific adjustment'],
          ],
        },
      },
      {
        type: 'p',
        text: 'The renewals check is where a subscription tracker saves the most time. With every renewal date in one place, the next 30 days take a glance instead of a search through statements.',
      },
      {
        type: 'h2',
        text: 'Tools that help',
      },
      {
        type: 'p',
        text: 'Two tools cover most people: a budgeting app or spreadsheet for the monthly plan, and a subscription tracker for recurring payments. If you care about who can see your financial data, there are good open source options for both that you can read or host yourself.',
        links: [
          { text: 'good open source options', href: '/blog/open-source-personal-finance-tools' },
        ],
      },
      {
        type: 'callout',
        text: 'Suprascribe takes care of the recurring-payments part of your finances. It finds subscriptions from your inbox with no bank access, is free for manual tracking, and PRO adds renewal reminders and Quick Unsubscribe for a one-time payment.',
      },
    ],
  },
]
