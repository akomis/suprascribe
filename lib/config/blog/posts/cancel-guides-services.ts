import type { BlogPost } from '../types'

const CHECKED = '2027-01-02'

/** Cancel guides drafted with the workflow in docs/BLOG.md. Each one links its official sources. */
export const serviceCancelGuides: BlogPost[] = [
  {
    slug: 'how-to-cancel-crunchyroll',
    topics: ['cancel', 'streaming'],
    title: 'Cancel Crunchyroll Premium (Web, Apple, Google Play, Roku, Amazon)',
    metaTitle: 'How to Cancel Crunchyroll Premium',
    description:
      'Find out who bills your Crunchyroll Premium membership, cancel it in the right place, and keep watching until the paid period ends.',
    publishedAt: CHECKED,
    readingTimeMin: 3,
    intro:
      'Crunchyroll can only cancel memberships it bills itself. If Apple, Google Play, Amazon or Roku takes the payment, you have to cancel with that company.',
    faqQuestions: [
      'How do I cancel a subscription on my iPhone?',
      'How do I cancel a subscription on Android?',
    ],
    faq: [
      {
        question: 'Do I lose Crunchyroll Premium as soon as I cancel?',
        answer:
          'No. Premium keeps working through the period you have already paid for, and then the membership stops renewing.',
      },
      {
        question: 'Why does my Crunchyroll charge land on a different day each month?',
        answer:
          'Crunchyroll counts its billing cycles in days: 30, 90 or 360. Calendar months vary in length, so the charge date drifts. Check the next billing date in your account before you decide how long you can wait to cancel.',
      },
      {
        question: 'Why is there no cancel button for Crunchyroll in my Apple subscriptions?',
        answer:
          'If you subscribed through the Crunchyroll Apple TV Channel and the button is missing, or you see expiry text in red, the subscription is already cancelled.',
      },
    ],
    relatedSlugs: [
      'how-to-cancel-subscriptions',
      'subscription-cycling-streaming-software',
      'cancel-subscriptions-android',
      'how-to-cancel-hulu',
    ],
    relatedPageLinks: [{ href: '/free-subscription-tracker', label: 'Free Subscription Tracker' }],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: If Crunchyroll bills you, cancel from the membership page in your account settings. If Apple, Google Play, Amazon or Roku bills you, cancel there. Premium stays on until the paid period ends.',
      },
      { type: 'h2', text: 'Check who bills you' },
      {
        type: 'p',
        text: 'Look at the last Crunchyroll receipt in your inbox or the merchant name on your card statement. A charge from Apple, Google, Amazon or Roku means the subscription lives in that account.',
      },
      {
        type: 'diagram',
        diagram: {
          kind: 'cancel-path',
          alt: 'Where to cancel Crunchyroll: in your Crunchyroll account if it bills you directly, otherwise with Apple, Google Play, Amazon or Roku.',
          data: {
            question: 'Who charges you for Crunchyroll?',
            branches: [
              {
                condition: 'Crunchyroll',
                action: 'Open your Crunchyroll membership page',
                href: 'https://www.crunchyroll.com/account/membership',
              },
              {
                condition: 'Apple',
                action: 'Cancel in iPhone or iPad Settings',
                href: '/blog/cancel-subscriptions-iphone',
              },
              {
                condition: 'Google Play',
                action: 'Cancel in the Play Store',
                href: '/blog/cancel-subscriptions-android',
              },
              { condition: 'Amazon or Roku', action: 'Cancel in that account' },
            ],
          },
        },
      },
      { type: 'h2', text: 'Cancel a membership billed by Crunchyroll' },
      {
        type: 'p',
        text: 'Sign in on the web and open the Crunchyroll membership page in your account settings. Cancel from there and check that the page no longer shows an upcoming renewal. If you cannot find a cancel option and no store bills you, contact Crunchyroll support.',
        links: [
          {
            text: 'Crunchyroll membership page',
            href: 'https://www.crunchyroll.com/account/membership',
          },
        ],
      },
      { type: 'h2', text: 'Cancel the Crunchyroll Apple TV Channel' },
      {
        type: 'p',
        text: 'The channel inside the Apple TV app is an Apple subscription, separate from a Crunchyroll account. Cancel it on your iPhone or iPad:',
      },
      {
        type: 'ol',
        items: [
          'Open Settings and tap your name',
          'Tap Subscriptions',
          'Choose Crunchyroll',
          'Tap Cancel Subscription',
        ],
      },
      { type: 'h2', text: 'Refunds' },
      {
        type: 'p',
        text: 'Apple handles refund requests for its own charges at reportaproblem.apple.com. Google Play requests start from the order history in your Google Play account. If Crunchyroll charged you twice, report it to Crunchyroll support.',
      },
      { type: 'h2', text: 'Official sources' },
      {
        type: 'ul',
        items: [
          'Crunchyroll: cancelling Premium',
          'Crunchyroll: moving from another billing service',
          'Crunchyroll: Apple TV Channel',
        ],
        links: [
          {
            text: 'Crunchyroll: cancelling Premium',
            href: 'https://help.crunchyroll.com/hc/en-us/articles/46070271612820-How-can-I-cancel-my-Premium-Membership',
          },
          {
            text: 'Crunchyroll: moving from another billing service',
            href: 'https://help.crunchyroll.com/hc/en-us/articles/43729295188116-How-do-I-move-my-Crunchyroll-subscription-from-another-service',
          },
          {
            text: 'Crunchyroll: Apple TV Channel',
            href: 'https://help.crunchyroll.com/hc/en-us/articles/46192117514132-Crunchyroll-Apple-TV-Channel',
          },
        ],
      },
      {
        type: 'callout',
        text: 'Suprascribe lists your subscriptions and their renewal dates in one place. Manual tracking is free and needs no bank access.',
      },
    ],
  },
  {
    slug: 'how-to-cancel-claude',
    topics: ['cancel', 'software'],
    title: 'Cancel Claude Pro or Max (Web, Desktop, iPhone, Android)',
    metaTitle: 'How to Cancel Claude Pro or Max',
    description:
      'Cancel a paid Claude plan on the web, iPhone or Android, avoid the next charge, and see what happens to refunds and unused usage credits.',
    publishedAt: CHECKED,
    readingTimeMin: 4,
    intro:
      'You cancel Claude on the platform where you subscribed. Do it at least 24 hours before the next billing date, and spend any usage credits before the plan ends.',
    faqQuestions: [
      'How do I cancel a subscription on my iPhone?',
      'How do renewal reminders work?',
    ],
    faq: [
      {
        question: 'Does deleting the Claude app cancel my subscription?',
        answer:
          'No. If you have already deleted the app, cancel from the subscriptions list in your Apple or Google Play account. For a plan bought on the web, sign in at claude.ai and cancel under Billing.',
      },
      {
        question: 'Do I get unused Claude usage credits back?',
        answer:
          'Cancelling does not refund them. The credits stay on your account, but you need an active paid plan to use them.',
      },
      {
        question: 'Does asking Apple for a refund also cancel Claude?',
        answer:
          'No. The refund request and the cancellation are separate. Cancel the subscription as well, or it will renew.',
      },
    ],
    relatedSlugs: [
      'cancel-chatgpt-subscription',
      'ai-tools-cloud-storage-subscription-creep',
      'how-to-cancel-grammarly',
      'how-to-cancel-subscriptions',
    ],
    relatedPageLinks: [
      { href: '/subscription-cost-calculator', label: 'Subscription Cost Calculator' },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: On the web, go to Settings → Billing and click Cancel. On a phone, open Billing in the Claude app and follow the link to Apple or Google Play. Cancel at least 24 hours before the billing date. Paid access lasts until the period ends.',
      },
      { type: 'h2', text: 'Cancel on the web or desktop app' },
      {
        type: 'ol',
        items: [
          'Sign in at claude.ai or open Claude Desktop',
          'Click your name or initials in the lower-left corner and choose Settings',
          'Open Billing',
          'Click Cancel and confirm',
        ],
        links: [{ text: 'claude.ai', href: 'https://claude.ai/settings/billing' }],
      },
      { type: 'h2', text: 'Cancel a plan bought in the app' },
      {
        type: 'table',
        table: {
          caption: 'Cancelling Claude from a phone',
          rowHeaders: true,
          headers: ['Phone', 'In the Claude app', 'If you deleted the app'],
          rows: [
            [
              'iPhone or iPad',
              'Side menu → gear or initials → Billing → Manage subscription',
              'Settings → your name → Subscriptions → Claude',
            ],
            [
              'Android',
              'Side menu → gear, initials or photo → Billing → Manage subscriptions',
              'Google Play → Payments & subscriptions → Subscriptions',
            ],
          ],
        },
      },
      { type: 'h2', text: 'Refunds depend on where you paid' },
      {
        type: 'p',
        text: 'Anthropic treats payments as non-refundable, with exceptions for its Consumer Terms, legal requirements and fraud. Customers in the EEA and UK may qualify within 14 days of purchase, with the amount reduced for usage.',
      },
      {
        type: 'ul',
        items: [
          'Web: open your name menu, choose Help, then Get help, and send "Claude Refund Request" in the messenger',
          'iPhone: ask Apple at reportaproblem.apple.com, because only Apple can refund App Store purchases',
          'Android: contact Claude support, and include your GPA order number if the subscription has already ended',
        ],
      },
      { type: 'h2', text: 'Before the plan ends' },
      {
        type: 'p',
        text: 'Use the credits you have bought, since they are locked without a paid plan. If someone gave you the subscription as a gift, you keep access until the gift runs out and then move to the free plan.',
      },
      { type: 'h2', text: 'Official sources' },
      {
        type: 'ul',
        items: ['Claude Help Center: cancel a plan', 'Claude Help Center: request a refund'],
        links: [
          {
            text: 'Claude Help Center: cancel a plan',
            href: 'https://support.claude.com/en/articles/8325617-cancel-your-pro-max-or-ultra-subscription',
          },
          {
            text: 'Claude Help Center: request a refund',
            href: 'https://support.claude.com/en/articles/12386328-request-a-refund-for-a-paid-claude-plan',
          },
        ],
      },
      {
        type: 'callout',
        text: 'Paying for more than one assistant? Add them to Suprascribe to see the combined monthly cost and each renewal date. Manual tracking is free.',
      },
    ],
  },
  {
    slug: 'how-to-cancel-grammarly',
    topics: ['cancel', 'software'],
    title: 'Cancel Grammarly Pro or a Free Trial Before It Renews',
    metaTitle: 'How to Cancel Grammarly',
    description:
      'Cancel Grammarly Pro or a free trial from your account page, and check the strict refund policy before the next renewal date.',
    publishedAt: CHECKED,
    readingTimeMin: 3,
    intro:
      'Grammarly says it gives refunds only where the law requires them, so cancel before the renewal date. The button is at the bottom of the Subscription page.',
    faqQuestions: [
      'How do I stop free trials from turning into paid subscriptions?',
      'How do renewal reminders work?',
    ],
    faq: [
      {
        question: 'Can I get a refund if Grammarly renewed by mistake?',
        answer:
          "Grammarly's policy is to refund only when the law requires it, and its terms give no credit for unused time. If you bought the plan in the App Store, Apple decides, so send the request to Apple.",
      },
      {
        question: 'Can I cancel Grammarly from my phone?',
        answer:
          'Yes. For a plan bought from Grammarly, open account.grammarly.com in your mobile browser. A plan bought in the App Store has to be cancelled in your Apple subscriptions.',
      },
      {
        question: 'What happens to my individual plan if my company buys Grammarly?',
        answer:
          'An admin who buys a team plan with the same email gets the unused part of their individual plan back automatically. Other team members can use "Request a refund" on the Subscription page.',
      },
    ],
    relatedSlugs: [
      'how-to-cancel-free-trial-before-charged',
      'how-to-cancel-canva',
      'how-to-cancel-adobe',
      'how-to-cancel-subscriptions',
    ],
    relatedPageLinks: [
      {
        href: '/subscription-tracking-for-students',
        label: 'Subscription Tracking for Students',
      },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: Sign in at account.grammarly.com, open Subscription and choose Cancel Subscription at the bottom of the page. App Store purchases are cancelled with Apple. Paid features last until the billing period ends.',
      },
      { type: 'h2', text: 'Cancel on the Grammarly website' },
      {
        type: 'ol',
        items: [
          'Sign in and open your Grammarly subscription page',
          'If you start from the main app, choose Account, then Your account, then Subscription',
          'Scroll down and click Cancel Subscription',
          'Click Continue in the popup',
          'Pick a reason and click Cancel Subscription again',
        ],
        links: [
          {
            text: 'Grammarly subscription page',
            href: 'https://account.grammarly.com/subscription',
          },
        ],
      },
      {
        type: 'p',
        text: 'Finish every step and check that the page no longer shows a renewal date.',
      },
      { type: 'h2', text: 'Cancel a free trial' },
      {
        type: 'p',
        text: 'A trial uses the same Cancel Subscription button. Cancel before the trial ends and you are not charged; the account moves to the free version when the trial expires.',
      },
      { type: 'h2', text: 'Bought in the App Store' },
      {
        type: 'p',
        text: 'Grammarly cannot cancel an Apple subscription. On your iPhone, open Settings, tap your name, then Subscriptions, and cancel Grammarly there. Our iPhone cancellation guide covers a subscription that does not appear in the list.',
        links: [{ text: 'iPhone cancellation guide', href: '/blog/cancel-subscriptions-iphone' }],
      },
      { type: 'h2', text: 'If you use the Superhuman suite' },
      {
        type: 'p',
        text: 'Grammarly accounts can be linked to a Superhuman subscription. Cancelling through the linked Grammarly account applies to the whole suite, so check which products you still use first.',
      },
      { type: 'h2', text: 'Official sources' },
      {
        type: 'ul',
        items: [
          'Grammarly: cancel your subscription',
          'Grammarly: refunds',
          'Grammarly: cancel a free trial',
        ],
        links: [
          {
            text: 'Grammarly: cancel your subscription',
            href: 'https://support.grammarly.com/hc/en-us/articles/115000090172-How-to-cancel-your-subscription',
          },
          {
            text: 'Grammarly: refunds',
            href: 'https://support.grammarly.com/hc/en-us/articles/360049189071-Can-I-get-a-refund',
          },
          {
            text: 'Grammarly: cancel a free trial',
            href: 'https://support.grammarly.com/hc/en-us/articles/4408004016781-How-do-I-cancel-my-free-trial',
          },
        ],
      },
      {
        type: 'callout',
        text: 'An annual plan is easy to forget for eleven months. Suprascribe PRO emails you before each renewal, for a one-time payment.',
      },
    ],
  },
  {
    slug: 'how-to-cancel-nordvpn',
    topics: ['cancel', 'software'],
    title: 'Cancel NordVPN and Get a Refund Within 30 Days',
    metaTitle: 'How to Cancel NordVPN (and Get a Refund)',
    description:
      'Turn off NordVPN auto-renewal, avoid the charge that arrives 14 days early on longer plans, and request a refund within 30 days.',
    publishedAt: CHECKED,
    readingTimeMin: 4,
    intro:
      'NordVPN charges yearly and multi-year plans 14 days before the new term starts. Turn off auto-renewal before that earlier date. If you want money back, you have to ask for it separately.',
    faqQuestions: ['How do renewal reminders work?', 'How do I find all my subscriptions?'],
    faq: [
      {
        question: 'Does cancelling NordVPN refund me automatically?',
        answer:
          'No. Cancelling turns off future renewals. For a refund, contact NordVPN support or use the Refund button if your Nord Account shows one next to the payment.',
      },
      {
        question: 'Can I get a refund on a NordVPN renewal?',
        answer:
          'The 30-day guarantee covers the first purchase. Nord makes an exception for customers in Germany, the Netherlands and the UK whose plan is longer than one month: they can get a full refund within 30 days of the renewal charge, or a partial one later. Other local laws may also apply.',
      },
      {
        question: 'Does NordVPN stop working when I cancel?',
        answer: 'No. The VPN works until the end of the term you paid for.',
      },
    ],
    relatedSlugs: [
      'how-to-cancel-subscriptions',
      'subscription-dark-patterns-virtual-cards',
      'how-to-cancel-dropbox',
      'how-to-cancel-microsoft-365',
    ],
    relatedPageLinks: [{ href: '/free-subscription-tracker', label: 'Free Subscription Tracker' }],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: In Nord Account, open Billing, click Cancel next to Auto-renewal and confirm. On plans longer than a month, do it more than 14 days before the term ends. Refunds are a separate request, within 30 days of the first purchase.',
      },
      { type: 'h2', text: 'Turn off auto-renewal' },
      {
        type: 'ol',
        items: [
          'Sign in to Nord Account',
          'Open Billing',
          'Click Cancel next to Auto-renewal',
          'Click Cancel auto-renewal to confirm',
          'Check that the status says "off" and keep the confirmation email',
        ],
        links: [{ text: 'Nord Account', href: 'https://my.nordaccount.com/subscriptions/' }],
      },
      { type: 'h2', text: 'The charge comes before the renewal date' },
      {
        type: 'table',
        table: {
          caption: 'When NordVPN charges for the next term',
          rowHeaders: true,
          headers: ['Plan', 'When you are charged', 'When to cancel'],
          rows: [
            ['Monthly', 'On the renewal day', 'Before the renewal day'],
            [
              'Longer than one month',
              '14 days before the new term starts',
              'At least 15 days before the term ends',
            ],
          ],
        },
      },
      {
        type: 'p',
        text: 'Cancelling early costs you nothing, since the VPN keeps running to the end of the term. You can turn off auto-renewal the day you subscribe.',
      },
      { type: 'h2', text: 'Ask for a refund' },
      {
        type: 'p',
        text: 'You have 30 days from the first purchase. Contact support by live chat, which NordVPN says is fastest, or email support@nordvpn.com. The agent sends a link to file the request in your account. NordVPN quotes up to 10 business days for the money to arrive.',
      },
      { type: 'h2', text: 'Bought through Apple, Google Play or Amazon' },
      {
        type: 'p',
        text: "The Nord Account steps only work for plans bought from NordVPN. A store purchase is cancelled in the store, and the store's own terms decide any refund.",
      },
      { type: 'h2', text: 'Official sources' },
      {
        type: 'ul',
        items: [
          'NordVPN: cancel auto-renewal',
          'NordVPN: cancellation and refund process',
          'Nord Account: subscription terms',
        ],
        links: [
          {
            text: 'NordVPN: cancel auto-renewal',
            href: 'https://support.nordvpn.com/hc/en-us/articles/19556844985489-How-to-cancel-auto-renewal-for-your-NordVPN-subscription',
          },
          {
            text: 'NordVPN: cancellation and refund process',
            href: 'https://nordvpn.com/blog/nordvpn-cancellation-and-refund-process/',
          },
          {
            text: 'Nord Account: subscription terms',
            href: 'https://my.nordaccount.com/legal/terms-of-service/subscription/',
          },
        ],
      },
      {
        type: 'callout',
        text: 'If you track NordVPN in Suprascribe, enter the charge date instead of the term end date, so the reminder arrives before the money leaves.',
      },
    ],
  },
  {
    slug: 'how-to-cancel-peloton',
    topics: ['cancel', 'fitness'],
    title: 'Cancel or Pause a Peloton Membership (All-Access and App)',
    metaTitle: 'How to Cancel a Peloton Membership',
    description:
      'Cancel a Peloton All-Access or App Membership, or pause All-Access for up to three months, and know which charges you can dispute.',
    publishedAt: CHECKED,
    readingTimeMin: 4,
    intro:
      'Peloton has two kinds of membership with different cancel screens. All-Access can also be paused for one to three months, which helps if you plan to come back.',
    faqQuestions: [
      'How do I cancel a subscription I forgot about?',
      'How do renewal reminders work?',
    ],
    faq: [
      {
        question: 'Can I use my Peloton Bike after I cancel All-Access?',
        answer:
          'You keep the classes until the end of the billing period you paid for. After that the All-Access content is gone, since Peloton requires that membership for content on the Bike, Tread and Row.',
      },
      {
        question: 'Does Peloton refund part of a month?',
        answer:
          'Generally no. The US terms rule out a prorated refund when you cancel partway through a period. Some state and regional laws, including rules for certain New York and Canadian residents, can differ.',
      },
      {
        question: 'How do I switch from All-Access to the cheaper App Membership?',
        answer:
          'Peloton asks you to cancel All-Access before you buy an App Membership. Do it in that order to avoid paying for both.',
      },
    ],
    relatedSlugs: [
      'how-to-cancel-gym-membership',
      'how-to-cancel-planet-fitness',
      'how-to-cancel-subscriptions',
      'cancel-subscriptions-iphone',
    ],
    relatedPageLinks: [{ href: '/free-subscription-tracker', label: 'Free Subscription Tracker' }],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: Open My Memberships in your Peloton account. For All-Access, click Manage, then Pause or cancel. For an App Membership bought from Peloton, choose Cancel membership. If Apple, Google or another company bills you, cancel there.',
      },
      { type: 'h2', text: 'Cancel All-Access' },
      {
        type: 'ol',
        items: [
          'Sign in and open My Memberships',
          'Click Manage next to the All-Access subscription',
          'Click Pause or cancel',
          'Choose to cancel and finish the prompts',
        ],
        links: [{ text: 'My Memberships', href: 'https://account.onepeloton.com/mymembership' }],
      },
      {
        type: 'p',
        text: 'Classes stay available until the current billing period ends. You can reactivate later from the equipment or the website.',
      },
      { type: 'h2', text: 'Pause or cancel?' },
      {
        type: 'table',
        table: {
          caption: 'Pausing and cancelling Peloton All-Access',
          rowHeaders: true,
          headers: ['Question', 'Pause', 'Cancel'],
          rows: [
            ['How long?', '1, 2 or 3 months', 'Until you reactivate'],
            ['When does it start?', 'Next billing cycle', 'End of the current period'],
            ['Can you take classes?', 'No, on the equipment or in the app', 'No, once it ends'],
            ['Does billing restart by itself?', 'Yes', 'No'],
          ],
        },
      },
      {
        type: 'p',
        text: 'If you pause, put the restart date in your calendar, because the charges resume without any action from you. Peloton itself suggests cancelling for breaks longer than three months.',
      },
      { type: 'h2', text: 'Cancel a Peloton App Membership' },
      {
        type: 'p',
        text: 'For a membership bought on the Peloton website, open the same My Memberships page, choose Cancel membership, pick a reason and confirm. If you subscribed through Apple, Google, Amazon or Verizon, that company has to stop the billing.',
      },
      { type: 'h2', text: 'If a charge is wrong' },
      {
        type: 'p',
        text: 'Tell Peloton within 60 days of the billing date. After that it will not issue a refund or credit unless the law requires it. In the US you can call 866-679-9129 or use the chat on the support site.',
      },
      { type: 'h2', text: 'Official sources' },
      {
        type: 'ul',
        items: [
          'Peloton: manage All-Access',
          'Peloton: manage an App Membership',
          'Peloton: membership terms',
        ],
        links: [
          {
            text: 'Peloton: manage All-Access',
            href: 'https://support.onepeloton.com/s/article/Peloton-Membership-How-to-Manage-Your-All-Access-Membership',
          },
          {
            text: 'Peloton: manage an App Membership',
            href: 'https://support.onepeloton.com/s/article/Peloton-Membership-How-To-Manage-Your-App-Membership',
          },
          {
            text: 'Peloton: membership terms',
            href: 'https://www.onepeloton.com/membership-terms',
          },
        ],
      },
      {
        type: 'callout',
        text: 'Suprascribe keeps gym, app and equipment memberships in one list with their renewal dates. Manual tracking is free and needs no bank access.',
      },
    ],
  },
  {
    slug: 'how-to-cancel-duolingo',
    topics: ['cancel', 'mobile', 'software'],
    title: 'Cancel Super Duolingo Without Losing Your Streak',
    metaTitle: 'How to Cancel Super Duolingo',
    description:
      'Cancel Super Duolingo on the web, iPhone or Android, keep your streak and progress, and find out where to ask for a refund.',
    publishedAt: CHECKED,
    readingTimeMin: 3,
    intro:
      'Cancelling Super Duolingo leaves your streak and progress alone. Deleting the app, or even your whole account, does not stop the billing.',
    faqQuestions: [
      'How do I cancel a subscription on my iPhone?',
      'How do I cancel a subscription on Android?',
    ],
    faq: [
      {
        question: 'Will I lose my Duolingo streak if I cancel Super?',
        answer:
          'No. Duolingo says your streak and learning progress are not affected. You also keep the Super features until the paid period ends.',
      },
      {
        question: 'I deleted my Duolingo account. Am I still being charged?',
        answer:
          'You could be. Deleting the account does not cancel the subscription. If you subscribed on a phone, check the subscriptions list in your Apple or Google Play account.',
      },
      {
        question: 'Does Duolingo refund the unused part of a year?',
        answer:
          'Duolingo does not prorate fees when you cancel. You can still ask for a refund, and local law may give you a right to one.',
      },
    ],
    relatedSlugs: [
      'cancel-subscriptions-iphone',
      'cancel-subscriptions-android',
      'how-to-cancel-free-trial-before-charged',
      'how-to-cancel-subscriptions',
    ],
    relatedPageLinks: [
      {
        href: '/subscription-tracking-for-students',
        label: 'Subscription Tracking for Students',
      },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: If you subscribed in the app, tap the Super icon, then the gear, then Manage subscription. If you subscribed on the web, go to Settings → Super Duolingo → Cancel subscription. Your streak stays.',
      },
      {
        type: 'p',
        text: 'The steps follow how you first subscribed, even if you now use Duolingo somewhere else.',
      },
      { type: 'h2', text: 'If you subscribed in the app' },
      {
        type: 'ol',
        items: [
          'Open Duolingo and tap the Super icon at the top of the home screen',
          'Tap the gear icon',
          'Tap Manage subscription',
          'Choose Cancel subscription',
          'Confirm in the App Store, Google Play or Alipay',
        ],
      },
      {
        type: 'p',
        text: 'The store makes the final change, so wait for its confirmation screen before you close the app.',
      },
      { type: 'h2', text: 'If you subscribed on the web' },
      {
        type: 'ol',
        items: [
          'Sign in at duolingo.com on a computer',
          'Click your profile picture and choose Settings',
          'Select Super Duolingo',
          'Click Cancel subscription and confirm',
        ],
        links: [{ text: 'duolingo.com', href: 'https://www.duolingo.com/settings/subscription' }],
      },
      { type: 'h2', text: 'Where to ask for a refund' },
      {
        type: 'table',
        table: {
          caption: 'Super Duolingo refund requests, by where you paid',
          rowHeaders: true,
          headers: ['Where you paid', 'Who to ask'],
          rows: [
            ['App Store', 'Apple, because Duolingo cannot access App Store purchases'],
            ['Duolingo website', 'Duolingo support'],
            [
              'Google Play',
              'Duolingo support under "Purchase Issue", then Google Play if they redirect you',
            ],
          ],
        },
      },
      {
        type: 'p',
        text: "Duolingo's own pages disagree about Google Play. The help page sends you to Duolingo support, while the terms say Google handles those refunds.",
      },
      { type: 'h2', text: 'Official sources' },
      {
        type: 'ul',
        items: ['Duolingo: cancel Super', 'Duolingo: request a refund', 'Duolingo: terms'],
        links: [
          {
            text: 'Duolingo: cancel Super',
            href: 'https://www.duolingo.com/help/cancel-my-super-duolingo-subscription',
          },
          {
            text: 'Duolingo: request a refund',
            href: 'https://www.duolingo.com/help/6/how-do-I-request-a-refund',
          },
          { text: 'Duolingo: terms', href: 'https://www.duolingo.com/terms' },
        ],
      },
      {
        type: 'callout',
        text: 'App subscriptions are spread across Apple, Google and individual websites. Suprascribe puts them in one list, free for manual tracking.',
      },
    ],
  },
  {
    slug: 'how-to-cancel-playstation-plus',
    topics: ['cancel', 'streaming'],
    title: 'Cancel PlayStation Plus on PS5, PS4 or the Web',
    metaTitle: 'How to Cancel PlayStation Plus',
    description:
      'Cancel PlayStation Plus on PS5, PS4 or the web, see which games you lose, and check whether the 14-day refund applies to you.',
    publishedAt: CHECKED,
    readingTimeMin: 4,
    intro:
      'You can cancel PlayStation Plus from the console or a browser. Monthly games stop working when the paid period ends, and the 14-day refund covers only your first payment.',
    faqQuestions: [
      'How do I stop free trials from turning into paid subscriptions?',
      'How do renewal reminders work?',
    ],
    faq: [
      {
        question: 'Do I keep my PlayStation Plus monthly games after cancelling?',
        answer:
          'No. They become unavailable when the subscription ends. Games you bought at a PlayStation Plus discount, along with packs and avatars you redeemed, are yours to keep.',
      },
      {
        question: 'Can I get a refund for a PlayStation Plus auto-renewal?',
        answer:
          "Usually not. Sony's refund page limits the 14-day right to the first payment and excludes recurring fees. Local consumer law may give you more.",
      },
      {
        question: 'Can I undo a PlayStation Plus cancellation?',
        answer:
          'Yes. Choose Reactivate Subscription before the next payment date and the subscription continues as before.',
      },
    ],
    relatedSlugs: [
      'how-to-cancel-xbox-game-pass',
      'how-to-cancel-free-trial-before-charged',
      'subscription-cycling-streaming-software',
      'how-to-cancel-subscriptions',
    ],
    relatedPageLinks: [
      { href: '/subscription-tracking-for-families', label: 'Subscription Tracking for Families' },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: On the web, open Account Management → Subscription and cancel PlayStation Plus. On PS5, go to Settings → Users and Accounts → Account → Payment and Subscriptions. Benefits last until the paid period ends.',
      },
      { type: 'h2', text: 'Cancel in a browser' },
      {
        type: 'ol',
        items: [
          'Sign in to PlayStation Account Management',
          'Select Subscription in the left menu',
          'Select Cancel Subscription next to PlayStation Plus',
        ],
        links: [
          {
            text: 'PlayStation Account Management',
            href: 'https://store.playstation.com/subscriptions',
          },
        ],
      },
      { type: 'h2', text: 'Cancel on the console' },
      {
        type: 'table',
        table: {
          caption: 'Cancelling PlayStation Plus on PS5 and PS4',
          rowHeaders: true,
          headers: ['Console', 'Path'],
          rows: [
            [
              'PS5',
              'Settings → Users and Accounts → Account → Payment and Subscriptions → Subscriptions → PlayStation Plus → Cancel Subscription',
            ],
            ['PS4', 'PlayStation Plus → Manage Membership → Subscription → Cancel Subscription'],
          ],
        },
      },
      { type: 'h2', text: 'What you lose and what you keep' },
      {
        type: 'diagram',
        diagram: {
          kind: 'compare-columns',
          alt: 'After PlayStation Plus ends you keep discounted purchases and redeemed packs and avatars. You lose monthly games, online storage and online multiplayer.',
          data: {
            left: {
              title: 'You keep',
              points: [
                { text: 'Games bought at a PlayStation Plus discount', good: true },
                { text: 'Redeemed packs and avatars', good: true },
              ],
            },
            right: {
              title: 'You lose',
              points: [
                { text: 'Monthly games you claimed', good: false },
                { text: 'Online storage', good: false },
                { text: 'Online multiplayer included with the plan', good: false },
              ],
            },
          },
        },
      },
      {
        type: 'p',
        text: 'If your saves are only in online storage, copy them to the console before the subscription ends.',
      },
      { type: 'h2', text: 'The 14-day refund' },
      {
        type: 'p',
        text: 'Sony accepts refund requests within 14 days of signing up, and may reduce the amount for the time you used. Free trial days count: after a 7-day trial, you have about 7 days left. To ask, open the order details for the payment and select Request Refund.',
      },
      { type: 'h2', text: 'Official sources' },
      {
        type: 'ul',
        items: [
          'PlayStation: cancel PlayStation Plus',
          'PlayStation: request a refund',
          'PlayStation Store cancellation policy (US)',
        ],
        links: [
          {
            text: 'PlayStation: cancel PlayStation Plus',
            href: 'https://www.playstation.com/en-us/support/subscriptions/cancel-playstation-plus/',
          },
          {
            text: 'PlayStation: request a refund',
            href: 'https://www.playstation.com/en-us/support/store/ps-store-refund-request/',
          },
          {
            text: 'PlayStation Store cancellation policy (US)',
            href: 'https://www.playstation.com/en-us/legal/playstation-store-cancellation-policy/',
          },
        ],
      },
      {
        type: 'callout',
        text: 'Since renewals are rarely refunded, a reminder before the charge is worth setting. Suprascribe PRO sends them by email for a one-time payment.',
      },
    ],
  },
  {
    slug: 'how-to-cancel-dashpass',
    topics: ['cancel', 'mobile'],
    title: 'Cancel DoorDash DashPass (Paid, Free Trial or Card Perk)',
    metaTitle: 'How to Cancel DashPass',
    description:
      'Cancel DashPass in the DoorDash app or on the web, catch the 48-hour refund window after a trial, and check for a card perk that turned paid.',
    publishedAt: CHECKED,
    readingTimeMin: 4,
    intro:
      'DashPass takes a few taps to cancel. The timing depends on your plan: paid members keep their benefits to the end of the period, and free-trial members lose them straight away.',
    faqQuestions: [
      'How do I stop free trials from turning into paid subscriptions?',
      'How do I cancel a subscription I forgot about?',
    ],
    faq: [
      {
        question: 'Can I get a DashPass refund after my free trial converted?',
        answer:
          "Under DoorDash's US terms, yes, if you cancel within 48 hours of the first paid period starting. After that, expect to keep the benefits until the period ends with no refund.",
      },
      {
        question: 'Why am I being charged for DashPass when it came free with my card?',
        answer:
          'Many card offers are free for a fixed time and then renew at the normal price. Check the offer end date in your DoorDash account, then cancel DashPass there if you do not want to pay for it.',
      },
      {
        question: 'Does deleting the DoorDash app cancel DashPass?',
        answer:
          'Do not rely on it. Cancel under Manage DashPass and keep the confirmation email. You can do this on doordash.com if the app is already gone.',
      },
    ],
    relatedSlugs: [
      'how-to-cancel-uber-one',
      'how-to-cancel-free-trial-before-charged',
      'paying-twice-bundle-perks-audit',
      'how-to-cancel-subscriptions',
    ],
    relatedPageLinks: [
      { href: '/subscription-cost-calculator', label: 'Subscription Cost Calculator' },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: In the DoorDash app or on doordash.com, open your account, choose Manage DashPass, then Cancel Membership. Do it at least 24 hours before the billing date and keep the confirmation email.',
      },
      { type: 'h2', text: 'Cancel DashPass' },
      {
        type: 'ol',
        items: [
          'Open the DoorDash app or your DashPass membership page',
          'Tap the account icon and choose Manage DashPass',
          'Choose Cancel Membership',
          'Pick a reason and choose Cancel DashPass',
          'Look for the confirmation email',
        ],
        links: [
          {
            text: 'DashPass membership page',
            href: 'https://www.doordash.com/consumer/membership/',
          },
        ],
      },
      { type: 'h2', text: 'When to cancel' },
      {
        type: 'table',
        table: {
          caption: 'DashPass cancellation timing and refunds under the US terms',
          rowHeaders: true,
          headers: ['Your situation', 'What happens to benefits', 'Refund'],
          rows: [
            ['Free trial', 'They end immediately', 'Nothing to refund'],
            [
              'First 48 hours after a trial or promotion converts',
              'The membership ends',
              'Full refund of that payment',
            ],
            [
              'First 48 hours of a new paid plan',
              'Depends on the refund decision',
              "Possible at DoorDash's discretion, if you placed no eligible orders",
            ],
            [
              'Any later date',
              'They last until the period ends',
              'None, unless the law requires it',
            ],
          ],
        },
      },
      {
        type: 'p',
        text: 'If you want the whole trial, set a reminder for a day or two before it ends and cancel then.',
      },
      { type: 'h2', text: 'DashPass from a credit card or employer' },
      {
        type: 'p',
        text: 'Card perks differ. Some run for years, and others give you a few free months before the standard price starts. Read the end date on your own offer. If your employer provides DashPass and you were billed anyway, DoorDash asks you to email business-support@doordash.com before cancelling.',
      },
      { type: 'h2', text: 'Official sources' },
      {
        type: 'ul',
        items: [
          'DoorDash: cancel DashPass',
          'DoorDash: US consumer terms, sections 12 to 14',
          'DoorDash: DashPass for Chase cardmembers',
        ],
        links: [
          {
            text: 'DoorDash: cancel DashPass',
            href: 'https://help.doordash.com/en-us/consumers/article/how-do-i-cancel-my-dashpass-subscription',
          },
          {
            text: 'DoorDash: US consumer terms, sections 12 to 14',
            href: 'https://help.doordash.com/en-us/consumers/article/consumer-terms-and-conditions-us-english-section-12-14',
          },
          {
            text: 'DoorDash: DashPass for Chase cardmembers',
            href: 'https://help.doordash.com/en-us/consumers/article/chase-partnership',
          },
        ],
      },
      {
        type: 'callout',
        text: 'Add free perks to your subscription list too, with the date they turn paid. Suprascribe does this for free with manual tracking.',
      },
    ],
  },
  {
    slug: 'how-to-cancel-uber-one',
    topics: ['cancel', 'mobile'],
    title: 'Cancel Uber One Before the 48-Hour Cutoff',
    metaTitle: 'How to Cancel Uber One',
    description:
      'End an Uber One membership in the Uber app, avoid the next charge by cancelling 48 hours early, and see when a late charge is refunded.',
    publishedAt: CHECKED,
    readingTimeMin: 4,
    intro:
      'Uber asks you to cancel Uber One at least 48 hours before the billing day. If you miss that, you may still have options, but they depend on your country.',
    faqQuestions: [
      'How do I cancel a subscription I forgot about?',
      'How do renewal reminders work?',
    ],
    faq: [
      {
        question: 'What if my Uber One renewal is less than 48 hours away?',
        answer:
          'Contact support from the Uber One help page. In the US, the terms also say that if you cancel within 24 hours before the renewal day and the payment has already gone through, Uber refunds it automatically.',
      },
      {
        question: 'What happens to my Uber One credits when I cancel?',
        answer:
          'Under the US terms, you cannot use Uber One credits without an active membership. Spend them before the current period ends.',
      },
      {
        question: 'Does cancelling an Uber One free trial end it immediately?',
        answer:
          'Yes. Benefits stop as soon as you cancel a free trial or a paused membership. Paid members keep them until the end of the billing period.',
      },
    ],
    relatedSlugs: [
      'how-to-cancel-dashpass',
      'paying-twice-bundle-perks-audit',
      'how-to-cancel-free-trial-before-charged',
      'how-to-cancel-subscriptions',
    ],
    relatedPageLinks: [
      { href: '/subscription-cost-calculator', label: 'Subscription Cost Calculator' },
    ],
    sections: [
      {
        type: 'callout',
        text: 'TL;DR: In the Uber app, tap Account → Uber One → Manage Membership → End Membership. Do it at least 48 hours before your billing day. Paid members keep the benefits until the period ends.',
      },
      { type: 'h2', text: 'Cancel in the Uber app' },
      {
        type: 'ol',
        items: [
          'Tap Account',
          'Tap Uber One',
          'Scroll down and tap Manage Membership',
          'Tap End Membership',
          'Pick a reason and continue until the app confirms the cancellation',
        ],
      },
      {
        type: 'p',
        text: 'Pausing is a different choice and the membership comes back later, so check that the final screen says the membership will end.',
      },
      { type: 'h2', text: 'Uber One deadlines' },
      {
        type: 'table',
        table: {
          caption: 'What to expect when you cancel Uber One',
          rowHeaders: true,
          headers: ['When you cancel', 'What happens'],
          rows: [
            ['48 hours or more before billing', 'No further charge'],
            ['Less than 48 hours before billing', 'Uber asks you to contact support'],
            [
              'Within 24 hours before renewal, already charged (US terms)',
              'Automatic refund of the new charge',
            ],
            ['Partway through a paid period (US terms)', 'No prorated refund'],
            ['During a free trial', 'Benefits end immediately'],
          ],
        },
      },
      { type: 'h2', text: 'If you signed up by accident' },
      {
        type: 'p',
        text: 'Report it through Help in the app as soon as you notice. Refund rules vary by country and plan, and Uber publishes different windows for different regions, so read the terms for the country on your account. Unauthorized charges should be reported within 60 days under the US terms.',
      },
      { type: 'h2', text: 'If Uber One came with a card' },
      {
        type: 'p',
        text: 'Some payment cards cover part or all of the fee. When that benefit ends, the membership can carry on at your own cost, so check the offer terms and the payment method in Manage Membership.',
      },
      { type: 'h2', text: 'Official sources' },
      {
        type: 'ul',
        items: ['Uber: cancel Uber One', 'Uber: US membership terms'],
        links: [
          {
            text: 'Uber: cancel Uber One',
            href: 'https://help.uber.com/en/riders/article/how-do-i-cancel-my-uber-one-membership?nodeId=2748c138-d8b9-49a7-b6ee-3e2bb07bae28',
          },
          {
            text: 'Uber: US membership terms',
            href: 'https://www.uber.com/us/en/legal/renewable-passes-terms/',
          },
        ],
      },
      {
        type: 'callout',
        text: 'If you pay for both Uber One and DashPass, put them side by side in Suprascribe and compare what each costs over a year.',
      },
    ],
  },
]
