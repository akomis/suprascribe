import type { BlogPost } from '../types'

export const newsAndData: BlogPost[] = [
  {
    slug: 'how-much-americans-spend-on-subscriptions',
    topics: ['data', 'money'],
    title: 'How much do Americans spend on subscriptions? (2025 survey)',
    metaTitle: 'US Subscription Spending: 2025 Survey',
    description:
      'How much do Americans spend on subscriptions? A 2025 CNET survey puts it at about $1,080 a year, with roughly $200 of that wasted on services people barely use.',
    metaDescription:
      'A 2025 CNET survey puts US subscription spending at about $1,080 a year, with roughly $200 of that wasted on services people barely use.',
    publishedAt: '2026-06-24',
    updatedAt: '2026-09-02',
    subscriptionEra: true,
    landingTitle: 'People waste ~$200/yr on subscriptions they never use',
    landingBlurb:
      'In a 2025 survey, the average American spent $1,080 a year on subscriptions and barely used $200 worth of it.',
    source: 'CNET',
    sourceLogo: '/sources_logos/cnet.svg',
    sourceUrl: 'https://www.cnet.com/tech/services-and-software/subscription-survey-2025/',
    readingTimeMin: 6,
    intro:
      'The average American spends around $1,080 a year on subscriptions, and roughly $205 of that goes to services they rarely or never use. Those figures come from a 2025 CNET survey, and they match what most people suspect about their own small monthly charges.',
    faqQuestions: [
      'How do I cancel a subscription I forgot about?',
      'What is the best free app to track subscriptions?',
      'How do renewal reminders work?',
    ],
    faq: [
      {
        question: 'How much does the average American spend on subscriptions per year?',
        answer:
          'About $1,080 a year, or roughly $90 a month, according to the 2025 CNET survey conducted with YouGov, which covered 2,440 Americans of whom 1,932 had paid for at least one subscription in the previous year. Around $205 of that annual total goes to services the respondents said they rarely or never use.',
      },
      {
        question: 'Which subscription categories do most people pay for?',
        answer:
          'Streaming video leads by a wide margin at 61% of respondents, followed by e-commerce memberships such as Amazon Prime and Walmart+ at 37%, and streaming music at 33%. Each renews on its own schedule, so people rarely review the three together, and the combined total climbs without anyone deciding to spend more.',
      },
      {
        question: 'Are people actually cancelling subscriptions, or just saying they will?',
        answer:
          'Both. In the CNET survey, 61% of respondents said they were reconsidering at least one subscription and one in four said they had already cancelled one. What most people lack is a complete list of what they are paying for.',
      },
    ],
    relatedSlugs: ['how-to-save-money-fast', 'subscription-fatigue', 'how-to-cancel-subscriptions'],
    relatedPageLinks: [{ href: '/free-subscription-tracker', label: 'Free Subscription Tracker' }],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: According to a 2025 CNET survey conducted with YouGov, the average American spends about $90 a month (roughly $1,080 a year) on subscriptions, and around $17 of that monthly total (about $205 a year) goes to services they barely touch. Streaming video is the most common category.',
      },
      {
        type: 'p',
        text: 'Any single subscription is a few dollars a month, but almost nobody has just one. CNET surveyed 2,440 Americans in 2025 in partnership with YouGov, of whom 1,932 had paid for at least one subscription in the past year. The figures below come from that survey.',
      },
      {
        type: 'h2',
        text: 'What Americans spend',
      },
      {
        type: 'p',
        text: 'When CNET asked respondents to account for everything they pay for on a recurring basis, the averages came out like this:',
      },
      {
        type: 'table',
        table: {
          caption: 'Average American subscription spending, CNET/YouGov 2025',
          rowHeaders: true,
          headers: ['What', 'Per month', 'Per year'],
          rows: [
            ['All subscriptions', '~$90', '~$1,080'],
            ['Subscriptions rarely or never used', '~$17', '~$205'],
          ],
        },
      },
      {
        type: 'p',
        text: 'That second row is over $200 a year paid for services people say they rarely or never use, mostly because forgotten subscriptions keep renewing.',
      },
      {
        type: 'h2',
        text: 'Where the money goes',
      },
      {
        type: 'p',
        text: 'The survey also asked which categories people pay for. Streaming video led by a wide margin, followed by e-commerce memberships and music:',
      },
      {
        type: 'table',
        table: {
          caption: 'Most common subscription categories, by share of respondents',
          rowHeaders: true,
          headers: ['Category', 'Share of respondents'],
          rows: [
            ['Streaming video', '61%'],
            ['E-commerce memberships (Amazon Prime, Walmart+)', '37%'],
            ['Streaming music', '33%'],
          ],
        },
      },
      {
        type: 'p',
        text: 'These three categories account for a large share of the monthly total. Each one auto-renews on its own schedule, so they are rarely reviewed together, and the bill creeps up without anyone deciding to spend more.',
      },
      {
        type: 'h2',
        text: 'People are already cutting back',
      },
      {
        type: 'p',
        text: 'With household budgets under pressure, 61% of respondents said they were reconsidering at least one subscription, and one in four said they had already cancelled one. What most people lack is a complete picture of what they are paying for in the first place.',
      },
      {
        type: 'h2',
        text: 'How to audit your own subscriptions',
      },
      {
        type: 'p',
        text: 'The survey numbers are averages, and yours could be higher or lower. A short audit usually turns up at least one or two charges worth cutting. Work through it in order:',
      },
      {
        type: 'ol',
        items: [
          'List every recurring charge you have from email receipts and bank statements, or use a tracker so nothing slips through',
          'Convert each one to a monthly cost and add them up to get your real total',
          'For each subscription ask: did I use this in the last 30 days?',
          'For the ones you did not: will I realistically use it in the next 30 days?',
          'Cancel everything that fails both questions',
        ],
      },
      {
        type: 'callout',
        text: 'Be honest at step 3. "I might watch it one day" is not the same as using a service. If it sat untouched for a month, it will probably sit untouched for the next one too. Those are the charges behind the $205 a year in the CNET survey.',
      },
      {
        type: 'h2',
        text: 'Stop paying for the ones you forgot',
      },
      {
        type: 'p',
        text: 'Each subscription is easy to forget on its own, which is why the costs pile up. A single live list of every service, what it costs, and when it renews keeps the total visible and gives you a chance to decide before each charge. Suprascribe is free for manual tracking with no bank access required. The PRO upgrade adds automatic email discovery to find subscriptions you have forgotten, plus renewal reminders that email you before each charge so you can keep or cancel in time.',
      },
      {
        type: 'callout',
        text: 'Suprascribe PRO is a one-time payment. You should not need another recurring subscription to keep your other ones under control.',
      },
    ],
  },
  {
    slug: 'car-feature-subscriptions',
    topics: ['data', 'policy'],
    title: 'Car feature subscriptions: BMW dropped the heated-seat fee but kept the model',
    metaTitle: 'Car Feature Subscriptions Explained',
    description:
      'Car feature subscriptions arrived when BMW charged £15 a month to switch on heated seats already fitted to your car. BMW later dropped that fee but is still committed to selling car features after you have bought the car.',
    metaDescription:
      'BMW charged for heated seats already fitted to the car, then backed down. Car feature subscriptions are still spreading. Here is where they stand in 2026.',
    publishedAt: '2026-07-16',
    updatedAt: '2026-09-02',
    subscriptionEra: true,
    landingTitle: 'Even your car is becoming a subscription',
    landingBlurb:
      'BMW dropped the £15 a month heated seat fee but kept selling features after purchase, and the rest of the industry is heading the same way.',
    source: 'BBC',
    sourceLogo: '/sources_logos/bbc.svg',
    sourceUrl: 'https://www.bbc.com/news/technology-62142208',
    readingTimeMin: 6,
    intro:
      'BMW once offered UK drivers a £15 per month subscription to turn on the heated front seats already fitted to their cars. The backlash killed that fee, but the business model behind it is still there, and BMW is far from the only manufacturer using it.',
    faqQuestions: [
      'How do I find all my subscriptions?',
      'How do I cancel a subscription I forgot about?',
    ],
    faq: [
      {
        question: 'Does BMW still charge a subscription for heated seats?',
        answer:
          'No. BMW withdrew the £15-a-month UK heated-seat fee after the backlash, and heated seats are not sold as a subscription today. It kept the ConnectedDrive store behind it: BMW told The Drive it remains "fully committed" to selling features after a car has been purchased.',
      },
      {
        question: 'Which car features are commonly sold as subscriptions?',
        answer:
          'Tesla moved Full Self-Driving from a one-time upgrade to a subscription, GM has charged OnStar membership fees since the mid-1990s, and most manufacturers now bill monthly for semi-autonomous driving software after a free trial. Infotainment and concierge add-ons are going the same way across the industry.',
      },
      {
        question: "Why don't car subscriptions show up when I check my subscriptions?",
        answer:
          'Because they are billed by the manufacturer, not through an app store. They never appear in your Apple or Google Play subscription lists, which are the two places most people check, and they are often charged annually or bundled into a manufacturer account, so a three-month statement scan misses them too. They are also attached to a purchase you think of as finished, so you are not looking for them.',
      },
    ],
    relatedSlugs: [
      'subscription-fatigue',
      'how-much-americans-spend-on-subscriptions',
      'how-to-find-all-your-subscriptions',
    ],
    relatedPageLinks: [{ href: '/free-subscription-tracker', label: 'Free Subscription Tracker' }],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: BMW charged UK drivers £15 per month to activate heated front seats that were already installed in the car, sold through its ConnectedDrive online store. After the backlash it dropped that fee, and heated seats are not a subscription any more. But BMW told The Drive it remains "fully committed" to selling features after purchase through the same platform, and anything requiring a data package will likely carry a recurring charge. Tesla has moved Full Self-Driving to a subscription, GM has billed for OnStar since the 1990s, and most semi-autonomous driving software now comes with a monthly fee.',
      },
      {
        type: 'p',
        text: 'A car used to be the clearest example of something you buy once: you pay, and the hardware is yours. That is changing. The hardware still ships in the vehicle, but whether you can use it without a monthly payment is now up to the manufacturer.',
      },
      {
        type: 'h2',
        text: 'The fee that made everyone notice',
      },
      {
        type: 'p',
        text: 'BMW offered UK owners a £15 per month subscription to switch on their heated front seats, activated remotely through the ConnectedDrive online store with no dealer visit needed. The seats, the heating elements and the wiring all shipped in the car regardless. As The Verge put it at the time, owners already had every necessary component, and BMW had placed a software block on the functionality that buyers then paid to remove. The Register was blunter: it may feel like buying a mug and having to rent the handle.',
      },
      {
        type: 'p',
        text: 'BMW told the BBC that "where heated seats, or any feature available in the ConnectedDrive store have been purchased when a customer vehicle is ordered, no subsequent subscription or payment is necessary". It presented the store as flexibility: owners who change their minds after purchase can add features later, second-hand buyers can add features the original owner did not choose, and short-term trials let you test before committing.',
      },
      {
        type: 'p',
        text: 'The objection was about what the charge implied more than the £15 itself: a switch physically present in something you own could be disabled at the factory and rented back to you. Kurt Opsahl, then general counsel of the Electronic Frontier Foundation, put it as a repair question: a seat heater blocked by software is broken, and the owner should have the right to fix their seats.',
      },
      {
        type: 'h2',
        text: 'What BMW dropped, and what it kept',
      },
      {
        type: 'p',
        text: 'The backlash worked in a narrow sense. BMW backed down on heated seats, and they are not sold as a subscription today. But BMW only withdrew the one example that made the model impossible to ignore. The model itself stayed.',
      },
      {
        type: 'p',
        text: 'BMW has been explicit about that. "BMW remains fully committed to the ConnectedDrive environment as an essential part of the global BMW Aftersales strategy," a spokesperson told The Drive. "With these established digital offerings, we offer our customers even more comfort and flexibility in line with their individual wishes after they purchase a vehicle. This allows customers to opt for additional functions and services retroactively."',
      },
      {
        type: 'p',
        text: '"Retroactively" matters in that sentence. It means the feature set of your car is no longer settled at the point of sale and stays open, indefinitely, as a place to sell you something. BMW now draws the line at data: if a feature needs a data connection of some kind, it will probably carry a recurring fee. BMW says its customers are already comfortable subscribing to that sort of add-on.',
      },
      {
        type: 'p',
        text: 'The model has settled into that shape across the industry. Physical hardware held behind a paywall causes outrage, because people can point at a switch they already paid for. Connected features that depend on data do not, so the charge appears and keeps appearing with little complaint.',
      },
      {
        type: 'h2',
        text: 'It is not just BMW',
      },
      {
        type: 'p',
        text: 'Manufacturers and dealers have always made money after the sale, mostly through maintenance, and electric cars need far less of it. Recurring software revenue fills that gap, which is why the shift is industry-wide:',
      },
      {
        type: 'table',
        table: {
          caption: 'Car features sold as subscriptions',
          rowHeaders: true,
          headers: ['Carmaker', 'What became a subscription'],
          rows: [
            ['BMW', 'Heated front seats, £15/month in the UK (later withdrawn)'],
            ['Tesla', 'Full Self-Driving, previously sold as a one-time upgrade'],
            ['GM', 'OnStar membership fees, since the mid-1990s'],
            ['Most manufacturers', 'Semi-autonomous driving software, usually after a free trial'],
            ['Across the industry', 'Infotainment and concierge add-ons'],
          ],
        },
      },
      {
        type: 'p',
        text: 'When every major player moves the same way, you cannot avoid it by choosing a different brand.',
      },
      {
        type: 'h2',
        text: 'What this means for your monthly total',
      },
      {
        type: 'p',
        text: 'Recurring charges are now arriving from categories that never had them, and they are much harder to spot than the subscriptions you are used to. That matters more than the price of any one car feature.',
      },
      {
        type: 'ul',
        items: [
          'Car feature subscriptions do not appear in your Apple or Google Play subscription list, which are the two places most people think to check',
          'They are often billed annually or bundled into a manufacturer account, so they skip the monthly statement scan entirely',
          'They are attached to a purchase you mentally filed as finished years ago, so you are not looking for them',
          'The same logic is spreading to appliances, software and hardware you assumed you owned outright',
        ],
      },
      {
        type: 'p',
        text: 'Nobody sits down and decides to spend more every month. The total rises because each charge is small, easy to justify, and invisible from wherever you happen to be looking.',
      },
      {
        type: 'h2',
        text: 'Get the full picture back',
      },
      {
        type: 'p',
        text: 'You cannot opt out of an industry-wide shift in how products are sold, but you can keep track of what it costs you. That means one live list of every recurring charge, what it costs, and when it renews, so each renewal is a decision you make instead of a line you discover later. Suprascribe is free for manual tracking with no bank access required. The PRO upgrade scans your inbox for the charges you have forgotten, including ones that never show up in an app store, and reminds you before each renewal.',
      },
      {
        type: 'callout',
        text: 'Suprascribe will never be a subscription. PRO is a one-time payment, because paying a monthly fee to keep track of your monthly fees would be the same problem again.',
      },
    ],
  },
  {
    slug: 'netflix-price-increase-2026',
    topics: ['data', 'streaming'],
    title: 'The Netflix price increase in 2026: every plan went up again',
    metaTitle: 'Netflix Price Increase 2026: New Prices',
    description:
      'The Netflix price increase of March 2026 raised every US plan, the second hike in under two years. Here are the new prices and what repricing means for your subscription total.',
    metaDescription:
      'The March 2026 Netflix price increase raised every US plan, the second hike in under two years. The new prices, and what it does to your monthly total.',
    publishedAt: '2026-07-16',
    updatedAt: '2026-09-02',
    subscriptionEra: true,
    landingTitle: 'The price you signed up for was never the price',
    landingBlurb:
      'Netflix raised every US plan in March 2026, the second hike in under two years. Each rise is small enough to ignore.',
    source: 'CNBC',
    sourceLogo: '/sources_logos/cnbc.svg',
    sourceUrl:
      'https://www.cnbc.com/2026/03/26/netflix-raises-prices-across-all-streaming-plans.html',
    readingTimeMin: 5,
    intro:
      'In March 2026 Netflix raised the price of every US plan, the second increase in under two years. The price you agreed to when you signed up was a starting point, and Netflix can move it without asking you.',
    faqQuestions: [
      'How do renewal reminders work?',
      'How do I cancel a subscription I forgot about?',
    ],
    faq: [
      {
        question: 'What are the new Netflix prices after the March 2026 increase?',
        answer:
          'Standard with Ads went from $7.99 to $8.99, Standard from $17.99 to $19.99, and Premium from $24.99 to $26.99. The new rates applied to new subscribers from 26 March 2026; existing subscribers were notified ahead of their own billing cycles, so the charge landed at a different time for almost everyone.',
      },
      {
        question: 'How often does Netflix raise its prices?',
        answer:
          'The March 2026 increase was the second in under two years, following one in early 2025. There is no fixed schedule. A subscription is an open-ended agreement that can be repriced while you are inside it, and unless you act, you pay the new price.',
      },
      {
        question: 'What should I do when a subscription raises its price?',
        answer:
          'Ask one question: would you sign up today at the new price? If the answer is no, cancel. A price rise is a natural moment to re-evaluate, and the email announcing it is easy to skim past, so read it properly.',
      },
    ],
    relatedSlugs: [
      'how-to-cancel-netflix-subscription',
      'how-much-americans-spend-on-subscriptions',
      'subscription-fatigue',
    ],
    relatedPageLinks: [{ href: '/free-subscription-tracker', label: 'Free Subscription Tracker' }],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: On 26 March 2026 Netflix raised the price of every US plan. Standard with Ads went from $7.99 to $8.99, Standard from $17.99 to $19.99, and Premium from $24.99 to $26.99. The new rates applied to new subscribers immediately, with existing subscribers notified ahead of their billing cycles. It is the second increase in under two years, following one in early 2025.',
      },
      {
        type: 'p',
        text: 'Nobody cancels over two dollars, which is why small price rises work. On a service you already watch most evenings, the increase arrives as a notification you skim and forget. Across every subscription you hold, those small rises add up.',
      },
      {
        type: 'diagram',
        diagram: {
          kind: 'timeline',
          alt: 'Netflix raised US prices in early 2025 and again on 26 March 2026. Existing subscribers were charged the new rate from their own next billing date, which falls at a different time for almost everyone.',
          caption: 'Two increases in under two years, each arriving as a notification.',
          data: {
            events: [
              { date: 'Early 2025', label: 'The previous price increase' },
              {
                date: '26 March 2026',
                label: 'New prices take effect for new subscribers',
                detail: 'Every tier moved, including the ad-supported one.',
              },
              {
                date: 'Your next billing date',
                label: 'Existing subscribers start paying the new rate',
                detail:
                  'Notified in advance of their own cycle, so the charge lands at a different time for almost everyone.',
                emphasis: true,
              },
            ],
          },
        },
      },
      {
        type: 'h2',
        text: 'The new prices',
      },
      {
        type: 'p',
        text: 'Every tier moved, including the ad-supported one that was introduced as the affordable option:',
      },
      {
        type: 'table',
        table: {
          caption: 'US Netflix prices before and after 26 March 2026',
          rowHeaders: true,
          headers: ['Plan', 'Old price', 'New price', 'Change'],
          rows: [
            ['Standard with Ads', '$7.99', '$8.99', '+$1'],
            ['Standard (no ads, 2 devices)', '$17.99', '$19.99', '+$2'],
            ['Premium (no ads, 4 devices, Ultra HD)', '$24.99', '$26.99', '+$2'],
          ],
        },
      },
      {
        type: 'p',
        text: 'The changes took effect for new users on 26 March 2026. Existing subscribers were notified in advance of their own billing cycles, so the charge landed at a different time for almost everyone, and rarely when anyone was thinking about it.',
      },
      {
        type: 'h2',
        text: 'Twice in two years',
      },
      {
        type: 'p',
        text: 'This was the second Netflix price increase in less than two years, following an adjustment in early 2025. A subscription is an open-ended agreement, and the provider can reprice it while you are inside it.',
      },
      {
        type: 'p',
        text: 'With most purchases, if the price goes up next year, you decide whether to buy at the new price. A subscription works the other way: the new price is charged unless you act to stop it, and subscription businesses count on most people not acting.',
      },
      {
        type: 'h2',
        text: 'Why this keeps happening',
      },
      {
        type: 'p',
        text: 'Netflix has been spending heavily on content, expanding into live events and video podcasts, and is expected to spend roughly $20 billion on content in 2026. Those are real costs, and the price rise is a coherent response to them.',
      },
      {
        type: 'p',
        text: 'As long as revenue can be raised by adjusting a number that millions of people have already agreed to pay indefinitely, that number will keep going up. Every subscription service you hold has the same incentive, and most of them will act on it.',
      },
      {
        type: 'h2',
        text: 'How small rises add up',
      },
      {
        type: 'p',
        text: 'A $2 rise on one service barely matters. But most people hold a dozen or so services, each raising prices on its own schedule, and each rise is too small to trigger a reaction.',
      },
      {
        type: 'p',
        text: 'A few dollars a month across a dozen services is a few hundred dollars a year, and nobody ever chose to spend it. The same mechanism produces the roughly $205 a year that the average American spends on subscriptions they barely use.',
      },
      {
        type: 'h2',
        text: 'What to do about it',
      },
      {
        type: 'p',
        text: 'You cannot stop services from repricing, but you can make sure you hear about a price rise in time to decide, instead of spotting it on a statement months later:',
      },
      {
        type: 'ol',
        items: [
          'List every recurring charge you have, with its current price (not the price you remember signing up at)',
          'Add them up. The total is almost always higher than the number in your head',
          'For each one, ask whether you would sign up today at the price you are now paying',
          'Set a reminder before each renewal date so you get to decide before the charge',
          'Cancel anything that failed step three. A price rise is a natural moment to re-evaluate',
        ],
      },
      {
        type: 'p',
        text: 'Suprascribe is free for manual tracking, with no bank access required. The PRO upgrade scans your inbox to find the subscriptions you have forgotten and sends renewal reminders before each charge, so you catch a price rise while you can still act on it.',
      },
      {
        type: 'callout',
        text: 'Suprascribe PRO is a one-time payment and will never be a subscription, so there is no recurring price for us to raise.',
      },
    ],
  },
  {
    slug: 'ftc-click-to-cancel-rule-2026',
    topics: ['policy', 'cancel'],
    title: 'The FTC "Click-to-Cancel" rule in 2026: what protects you now',
    metaTitle: 'FTC Click-to-Cancel Rule: 2026 Status',
    description:
      'The FTC Click-to-Cancel rule was finalized, struck down, and revived. Here is where it stands in 2026 and how to force a cancellation a company is stalling.',
    metaDescription:
      'The FTC Click-to-Cancel rule was finalized, struck down, and revived. Where it stands in 2026, and how to force a cancellation a company is stalling.',
    publishedAt: '2026-07-26',
    updatedAt: '2026-09-02',
    source: 'FTC',
    sourceUrl:
      'https://www.ftc.gov/news-events/news/press-releases/2024/10/federal-trade-commission-announces-final-click-cancel-rule-making-it-easier-consumers-end-recurring',
    readingTimeMin: 6,
    intro:
      'Click-to-Cancel says cancelling should be as easy as signing up. The rule was finalized, then struck down before it ever took effect, and is now being revived. Here is what it means for you in 2026 and what protects you today.',
    faqQuestions: [
      'How do I cancel a subscription I forgot about?',
      'Is there a subscription tracker that does not require bank access?',
    ],
    faq: [
      {
        question: 'Is the FTC Click-to-Cancel rule in effect in 2026?',
        answer:
          "Not as a standalone rule. The FTC finalized it in October 2024, a federal appeals court vacated it in 2025 before enforcement began, and in March 2026 the FTC restarted the process with an Advance Notice of Proposed Rulemaking. The protections that do apply today come from ROSCA, the FTC's general authority over unfair and deceptive practices, and state auto-renewal laws.",
      },
      {
        question: 'Why was the Click-to-Cancel rule struck down?',
        answer:
          'On procedural grounds. The court found the FTC had skipped a required economic-impact analysis. It did not rule that companies are entitled to obstructive cancellation flows, which is why the FTC could restart the process with the analysis the court demanded.',
      },
      {
        question: 'What can I do if a company refuses to let me cancel?',
        answer:
          'Put it in writing. Email a dated cancellation request citing the FTC Negative Option Rule (16 CFR Part 425) and your state auto-renewal law, state that you are revoking authorization for future charges from that date, and keep every reply. If charges continue, dispute them with your card issuer and attach the written request, then report the company at reportfraud.ftc.gov and to your state attorney general.',
      },
    ],
    relatedSlugs: [
      'how-to-cancel-subscriptions',
      'how-much-americans-spend-on-subscriptions',
      'car-feature-subscriptions',
    ],
    relatedPageLinks: [{ href: '/free-subscription-tracker', label: 'Free Subscription Tracker' }],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: The FTC finalized the Click-to-Cancel rule in October 2024, but a federal appeals court vacated it in 2025 before enforcement began, on procedural grounds. In March 2026 the FTC began the process of reviving it. It is not currently enforceable as a standalone rule, but ROSCA, the FTC’s authority over deceptive practices, and state auto-renewal laws still protect you.',
      },
      {
        type: 'p',
        text: 'You have probably hit the pattern the rule was written to stop: a service you joined in two clicks that suddenly wants a phone call, a retention agent, and a "call during business hours" wall before you can leave. Click-to-Cancel was the federal answer to that, and its bumpy path says a lot about the state of subscription regulation.',
      },
      {
        type: 'h2',
        text: 'What the rule was meant to do',
      },
      {
        type: 'p',
        text: 'The core principle was symmetry: cancelling had to be at least as easy as signing up. If you could subscribe online without talking to anyone, you had to be able to cancel the same way, without a phone-only process, a maze of retention screens or a hidden cancel page. It also required clear consent and upfront disclosure of terms before billing.',
      },
      {
        type: 'h2',
        text: 'The timeline: finalized, vacated, revived',
      },
      {
        type: 'diagram',
        diagram: {
          kind: 'timeline',
          alt: 'The Click-to-Cancel rule was finalized in October 2024, vacated by a federal appeals court in 2025 on procedural grounds before enforcement began, and revived by the FTC in March 2026 with an Advance Notice of Proposed Rulemaking.',
          data: {
            events: [
              {
                date: 'October 2024',
                label: 'The FTC finalizes Click-to-Cancel',
                detail: 'An amendment to the Negative Option Rule.',
              },
              {
                date: '2025',
                label: 'A federal appeals court vacates it',
                detail:
                  'Before enforcement began, on the grounds that the FTC skipped a required economic-impact analysis. The defect was procedural, and the court did not reject the idea.',
                emphasis: true,
              },
              {
                date: 'March 2026',
                label: 'The FTC restarts the process',
                detail:
                  'An Advance Notice of Proposed Rulemaking, with the analysis the court demanded.',
              },
            ],
          },
        },
      },
      {
        type: 'callout',
        text: 'The rule fell on procedure. The court did not say companies are allowed to trap you; it said the FTC had to show its economic analysis first.',
      },
      {
        type: 'h2',
        text: 'What protects you right now',
      },
      {
        type: 'p',
        text: 'Even without Click-to-Cancel in force, several overlapping rules still apply:',
      },
      {
        type: 'table',
        table: {
          caption: 'What still protects you without Click-to-Cancel in force',
          rowHeaders: true,
          headers: ['What applies', 'What it covers'],
          rows: [
            ['ROSCA', 'Online negative-option sign-ups: clear disclosure and simple cancellation'],
            [
              'FTC authority over unfair and deceptive practices',
              'Deliberately obstructive cancellation flows',
            ],
            [
              'State auto-renewal laws (California, New York, Illinois)',
              'Sometimes stricter than the federal rule; require easy online cancellation',
            ],
          ],
        },
      },
      {
        type: 'h2',
        text: 'How to force a cancellation a company is stalling',
      },
      {
        type: 'p',
        text: 'If a service is making it deliberately hard to leave, put it in writing. A formal cancellation request that cites the relevant rules tends to move faster than a support-chat loop:',
      },
      {
        type: 'ol',
        items: [
          'Email a clear, dated cancellation request that references the FTC Negative Option Rule (16 CFR Part 425) and your state auto-renewal law',
          'State that you are revoking authorization for any future charges as of that date',
          'Keep every reply and a copy of your request',
          'If charges continue, dispute them with your bank or card issuer and attach your written cancellation',
          'Report the company to the FTC at reportfraud.ftc.gov and your state attorney general',
        ],
      },
      {
        type: 'h2',
        text: 'Why tracking still matters',
      },
      {
        type: 'p',
        text: 'The law will not save you on a predictable schedule, and easy cancellation is still not guaranteed, so noticing the charge is still your job. The subscriptions that cost you the most are the ones you forgot you had, because you never reach the cancellation flow at all.',
      },
      {
        type: 'callout',
        text: 'Suprascribe is free for manual subscription tracking and needs no bank access. PRO, a one-time payment, scans your inbox to find the subscriptions you have forgotten and reminds you before each renewal, so you know a charge exists before it renews.',
      },
    ],
  },
  {
    slug: 'subscription-fatigue-statistics',
    topics: ['data', 'money'],
    title: 'Subscription fatigue statistics 2026: why people are cancelling more',
    metaTitle: 'Subscription Fatigue Statistics 2026',
    description:
      'Subscription fatigue statistics for 2026: 41% of consumers report it, 74% say recurring charges are easy to forget, and video streaming has the highest cancellation rate. What the numbers mean for your own bills.',
    metaDescription:
      'Subscription fatigue statistics for 2026: 41% report it, 74% say recurring charges are easy to forget, and streaming leads cancellations.',
    publishedAt: '2026-12-02',
    source: 'TechRT',
    sourceUrl: 'https://techrt.com/subscription-fatigue-statistics/',
    readingTimeMin: 8,
    intro:
      'About four in ten consumers now say they have subscription fatigue, and nearly three in four say recurring charges are easy to forget. These figures come from TechRT’s 2026 roundup of subscription fatigue statistics, which pulls together surveys from CivicScience, Omni Calculator, Cleeng, Frisbii and others. Here are the numbers that matter for your own bills.',
    faqQuestions: [
      'How much does the average person spend on subscriptions?',
      'How do I find all my subscriptions?',
      'How do I cancel a subscription I forgot about?',
    ],
    faq: [
      {
        question: 'What percentage of people have subscription fatigue?',
        answer:
          'About 41% of consumers report subscription fatigue, according to the figures collected in TechRT’s 2026 roundup. The share is far higher among younger streaming subscribers: the same roundup puts it at 87% for Gen Z streaming users, though it does not say which survey that figure comes from.',
      },
      {
        question: 'Which subscriptions do people cancel most often?',
        answer:
          'Video streaming, by a clear margin. The roundup reports a 39% cancellation rate for video streaming, followed by fitness apps at 31%, gaming at 27%, music streaming at 24% and SaaS or productivity tools at 22%. Streaming is also where people hold the most overlapping services, at an average of 2.9 paid services per US streaming household.',
      },
      {
        question: 'Why do people keep subscriptions they say they are tired of?',
        answer:
          'Mostly because they use them. In Omni Calculator research cited by TechRT, 57% of people said daily or near-daily use was the main reason they stayed subscribed, and only 13% named cost savings. The subscriptions that cause fatigue tend to be the ones that are not used daily, which are also the easiest to forget.',
      },
      {
        question: 'How reliable are subscription fatigue statistics?',
        answer:
          'Treat single averages with caution. Roundups like TechRT’s combine surveys with different samples, countries and definitions of a subscription, and some figures conflict: the same page puts US monthly subscription spending anywhere from $219 to over $300. Percentages from a named survey, such as the CivicScience or Frisbii figures, are more dependable than unattributed totals.',
      },
    ],
    relatedSlugs: [
      'subscription-fatigue',
      'how-much-americans-spend-on-subscriptions',
      'netflix-price-increase-2026',
      'track-subscriptions-automatically',
    ],
    relatedPageLinks: [
      { href: '/subscription-cost-calculator', label: 'Subscription Cost Calculator' },
      { href: '/free-subscription-tracker', label: 'Free Subscription Tracker' },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: TechRT’s 2026 roundup puts subscription fatigue at 41% of consumers. 74% say recurring charges are easy to forget, 42% are paying for a subscription they no longer use, and 31% have lost track of at least one. Video streaming has the highest cancellation rate at 39%. People keep the services they use daily and drop the rest, but only once they notice them.',
      },
      {
        type: 'p',
        text: 'Subscription fatigue is the point where the number of recurring charges stops feeling manageable. The statistics below show how common that has become, which services people drop first, and why so many charges keep running after people have stopped using them. Most figures come from TechRT’s 2026 roundup; where the roundup credits a named study, that study is named here too.',
      },
      {
        type: 'h2',
        text: 'Subscription fatigue at a glance',
      },
      {
        type: 'table',
        table: {
          caption: 'Headline subscription fatigue statistics, TechRT 2026 roundup',
          rowHeaders: true,
          headers: ['Statistic', 'Share of consumers'],
          rows: [
            ['Report subscription fatigue', '41%'],
            ['Say recurring charges are easy to forget', '74%'],
            ['Cancelled at least one subscription in the past year', '47%'],
            ['Cancel after a price increase', '44%'],
            ['Pay for a subscription they no longer use', '42%'],
            ['Have lost track of at least one active subscription', '31%'],
            ['Subscribed to at least one service by accident', 'About 29%'],
          ],
        },
      },
      {
        type: 'p',
        text: 'The gap between the second and last rows is the interesting part. Almost three quarters of people say charges are easy to forget, but under a third admit to having lost track of one. People who have forgotten a subscription usually do not know it yet, so the true share is probably higher than 31%.',
      },
      {
        type: 'callout',
        text: 'The roundup also reports 52% for the share of people who cancelled a subscription in the past year, and US monthly subscription spending anywhere from $219 to over $300. Surveys define a subscription differently, so treat any single average with caution. The 2025 CNET survey, which counts consumer subscriptions only, put it at about $90 a month.',
        links: [
          {
            text: 'The 2025 CNET survey',
            href: '/blog/how-much-americans-spend-on-subscriptions',
          },
        ],
      },
      {
        type: 'h2',
        text: 'Which subscriptions people cancel most',
      },
      {
        type: 'p',
        text: 'Cancellation rates differ a lot by category. Entertainment goes first, and work tools go last:',
      },
      {
        type: 'table',
        table: {
          caption: 'Subscription cancellation rate by category',
          rowHeaders: true,
          headers: ['Category', 'Cancellation rate'],
          rows: [
            ['Video streaming', '39%'],
            ['Fitness apps', '31%'],
            ['Gaming', '27%'],
            ['Music streaming', '24%'],
            ['SaaS and productivity tools', '22%'],
          ],
        },
      },
      {
        type: 'p',
        text: 'Streaming leads partly because people hold so many of them. The average US streaming household pays for 2.9 services, and 63% of US consumers say they feel overwhelmed by the number of streaming choices. When three services cover the same evening, one of them is easy to drop. Price rises add to it: 60% of streaming subscribers say a $5 increase would make them cancel.',
        links: [{ text: 'Price rises', href: '/blog/netflix-price-increase-2026' }],
      },
      {
        type: 'h2',
        text: 'What causes subscription fatigue',
      },
      {
        type: 'p',
        text: 'A Frisbii survey cited in the roundup asked people what frustrates them about subscriptions. Choice overload came first, but the next two answers are about control:',
      },
      {
        type: 'table',
        table: {
          caption: 'Reasons behind subscription fatigue, Frisbii survey',
          rowHeaders: true,
          headers: ['Reason', 'Share of respondents'],
          rows: [
            ['Too many subscriptions to choose from', '65%'],
            ['Cannot pause a subscription whenever they want', '50%'],
            ['Cannot manage all their subscriptions in one place', '46%'],
            ['Feel locked into their plan', '28%'],
          ],
        },
      },
      {
        type: 'p',
        text: 'Nearly half of respondents said they have no single place to see everything they pay for. That is a tooling problem more than a spending one. Subscriptions are billed through app stores, PayPal, cards and direct debits, and no bank or phone shows all of them together.',
      },
      {
        type: 'h2',
        text: 'Why people stay subscribed',
      },
      {
        type: 'p',
        text: 'Omni Calculator asked the opposite question: what keeps people paying? Daily use won by a long way in every generation, and saving money barely registered:',
      },
      {
        type: 'table',
        table: {
          caption: 'Top reasons for keeping a subscription, by generation (Omni Calculator)',
          rowHeaders: true,
          headers: ['Group', 'Use it daily or nearly daily', 'It saves money'],
          rows: [
            ['All respondents', '57%', '13%'],
            ['Gen Z', '67%', '10%'],
            ['Millennials', '60%', '13%'],
            ['Gen X', '51%', '14%'],
            ['Baby Boomers', '53%', '19%'],
          ],
        },
      },
      {
        type: 'diagram',
        diagram: {
          kind: 'compare-columns',
          alt: 'What drives people to cancel subscriptions compared with what keeps them subscribed. Cancelling is driven by choice overload (65%), not being able to pause (50%), having no single place to manage subscriptions (46%) and price increases (44% cancel after one). Staying is driven by daily or near-daily use (57%) and cost savings (13%).',
          caption:
            'People keep what they use every day. Everything else is at risk, once they notice it.',
          data: {
            left: {
              title: 'What pushes people to cancel',
              points: [
                { text: 'Too many services to choose from (65%)', good: false },
                { text: 'Cannot pause when they want (50%)', good: false },
                { text: 'No single place to manage them (46%)', good: false },
                { text: 'A price increase (44% cancel after one)', good: false },
              ],
            },
            right: {
              title: 'What keeps people subscribed',
              points: [
                { text: 'They use it daily or nearly daily (57%)', good: true },
                { text: 'It saves them money (13%)', good: true },
                { text: 'A household member depends on it (10% of Gen X)', good: true },
              ],
            },
          },
        },
      },
      {
        type: 'p',
        text: 'Taken together, the two surveys explain where the waste comes from. A service used every day defends itself. A service used once a month has no defender, and it keeps billing only because nobody has looked at it.',
      },
      {
        type: 'h2',
        text: 'Streaming churn by generation',
      },
      {
        type: 'p',
        text: 'Younger subscribers move in and out of streaming services far more than older ones. Cleeng data cited in the roundup looked at who both added and cancelled a paid streaming service within six months:',
      },
      {
        type: 'table',
        table: {
          caption: 'Added and cancelled a paid streaming service within six months (Cleeng)',
          rowHeaders: true,
          headers: ['Group', 'Share who added and cancelled'],
          rows: [
            ['All US consumers', '33%'],
            ['Millennials', '49%'],
            ['Gen Z', '46%'],
            ['Gen X', '36%'],
          ],
        },
      },
      {
        type: 'p',
        text: 'Older subscribers mostly sit still: 63% of Baby Boomers and 69% of the oldest group, Matures, made no change to their paid streaming over the same period. Rotating services in and out saves money, but it also means more sign-ups, more trials and more renewal dates to keep track of.',
      },
      {
        type: 'h3',
        text: 'Monthly streaming spend by age',
      },
      {
        type: 'p',
        text: 'CivicScience data shows that most people keep their streaming bill modest, and that the spending bracket shifts up for younger adults:',
      },
      {
        type: 'table',
        table: {
          caption: 'Most common monthly streaming spend by age (CivicScience)',
          rowHeaders: true,
          headers: ['Age group', 'Most common bracket', 'Share in that bracket'],
          rows: [
            ['18 to 29', '$26 to $50', '35%'],
            ['30 to 44', '$25 or less, and $26 to $50', '32% each'],
            ['45 to 64', '$25 or less', '41%'],
            ['65 and over', '$25 or less', '43%'],
          ],
        },
      },
      {
        type: 'h2',
        text: 'Businesses have the same problem',
      },
      {
        type: 'p',
        text: 'Fatigue is not limited to households. The roundup puts the average business at 112 SaaS applications, with 53% of companies paying for duplicate or underused software and 47% of IT leaders calling subscription sprawl a major operational problem. Only 39% of businesses audit their SaaS subscriptions every quarter.',
        links: [
          {
            text: 'audit their SaaS subscriptions',
            href: '/blog/how-to-track-company-software-subscriptions',
          },
        ],
      },
      {
        type: 'h2',
        text: 'How companies are responding',
      },
      {
        type: 'ul',
        items: [
          'Cheaper ad-supported tiers: 46% of US streaming subscribers now choose one',
          'Pausing instead of cancelling: 58% of consumers paused a subscription in the past year, and 75% of paused subscribers eventually return',
          'Bundles: bundled subscribers hold 6.2 subscriptions on average, 82% more than direct subscribers',
          'Easier cancellation: 82% of consumers say they are more likely to subscribe when cancelling is easy',
        ],
      },
      {
        type: 'p',
        text: 'Most of these responses keep the subscriber paying in some form. A pause that resumes billing on its own, or a bundle that adds three services to keep one, is another recurring charge to remember. Pausing makes sense only when you know which month you will come back.',
      },
      {
        type: 'h2',
        text: 'What the numbers mean for your own subscriptions',
      },
      {
        type: 'p',
        text: 'The statistics point at a practical fix. People cancel readily once they see a charge they are not using; 47% cancelled something last year. The hard part is the 74% who find charges easy to forget and the 46% with no single place to see them. Getting everything onto one list comes first, and the subscription audit takes care of the rest.',
        links: [{ text: 'the subscription audit', href: '/blog/subscription-fatigue' }],
      },
      {
        type: 'ol',
        items: [
          'List every recurring charge, including app-store, PayPal and annual subscriptions',
          'Mark each one: used daily, used this month, or not used',
          'Cancel the ones you have not used in 30 days',
          'Set a reminder before each annual renewal and each trial end date',
        ],
      },
      {
        type: 'p',
        text: 'Suprascribe builds that list from the receipts already in your inbox, so the subscriptions you have forgotten show up alongside the ones you remember. It needs no bank access, manual tracking is free, and PRO adds inbox discovery and renewal reminders for a one-time payment.',
        links: [
          {
            text: 'builds that list from the receipts',
            href: '/blog/how-to-find-all-your-subscriptions',
          },
        ],
      },
      {
        type: 'callout',
        text: 'Source: TechRT, "Subscription Fatigue Statistics 2026", last updated May 2026. TechRT compiles figures from several surveys; the CivicScience, Omni Calculator, Cleeng and Frisbii figures above are attributed to those studies in the roundup.',
      },
    ],
  },
]
