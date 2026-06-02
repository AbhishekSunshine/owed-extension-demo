window.SCENARIO_SUBSCRIPTION_TRAP = {
  id: 'subscription-trap',
  tabLabel: '🔁 Subscription Trap',

  merchant: {
    name: 'StreamPlus',
    subtitle: 'Help & Support',
    initials: 'SP',
    logo: 'assets/stream-logo.svg',
    headerBg: 'linear-gradient(135deg, #5B21B6 0%, #7C3AED 100%)',
    chatAgentName: 'StreamPlus Support Bot',
  },

  messages: {
    user1: 'I cancelled my subscription on April 1st but I\'ve been charged ₹599 twice since then.',
    bot1:  'I\'m sorry to hear that. Let me pull up your account. I can see charges ' +
           'on May 1 and June 1 for ₹599 each. Let me check your cancellation status.',
    user2: 'I have the cancellation confirmation email. These charges are unauthorized — ' +
           'I need both months refunded.',
    bot2:  'Thank you for waiting. I can see a cancellation request was submitted on ' +
           '1 April, but our records show it wasn\'t fully processed due to a system ' +
           'error on our end. We\'ve now cancelled the subscription going forward.',
    bot3:  'I\'m sorry, but we\'re unable to refund charges for the period when your ' +
           'account was technically active in our system. The subscription has been ' +
           'cancelled now. Is there anything else I can help you with?',
  },

  introHtml: 'StreamPlus is blaming their own <strong>system error</strong> to deny your refund — ' +
             'after admitting the cancellation was valid.<br><br>' +
             'You\'re owed <strong>₹1,198</strong> for two months of unauthorized charges. ' +
             'Want me to take this further?',

  letter: `To: Legal / Consumer Relations
StreamPlus India

Subject: FORMAL DEMAND — Refund of Unauthorised Subscription Charges
Account: [registered email]

Dear Sir / Madam,

I write to formally demand a refund of ₹1,198 (₹599 × 2 months: May and June 2026) charged to my account after a valid cancellation on 1 April 2026.

I hold a cancellation confirmation from StreamPlus dated 1 April 2026. Your support agent has acknowledged the cancellation request was submitted on that date but declined to reverse the charges, citing a failure in your internal systems. That failure is yours — not mine. I am not liable for charges arising from your operational errors.

Under the Consumer Protection Act 2019, Section 2(47)(ix), charging a consumer for services after a valid cancellation constitutes an unfair trade practice. Under Consumer Protection (E-Commerce) Rules 2020, Rule 5(3)(j), explicit renewed consent is required before each billing cycle. Neither was obtained.

I require:
  1. Full refund of ₹1,198 within 7 working days.
  2. Written confirmation of subscription termination, effective 1 April 2026.

Non-resolution will result in a complaint to the National Consumer Helpline (1800-11-4000), the District Consumer Forum, and a chargeback instruction to my card issuer.

Yours faithfully,
[Consumer]`,

  steps: [
    {
      label: 'Reading the case',
      html:  'Cancellation confirmed: <em>1 April 2026</em> · ₹599 charged on 1 May and 1 June · ' +
             'Merchant admitted system error caused the failure · Refund refused citing ' +
             '"technically active" account status',
      pauseAfter: 2650,
    },
    {
      label: 'Rule found',
      html:  '<strong>Consumer Protection Act 2019, Section 2(47)(ix)</strong> — charging after a ' +
             'valid cancellation is an unfair trade practice. ' +
             '<strong>E-Commerce Rules 2020, Rule 5(3)(j)</strong> — explicit renewed consent ' +
             'is required before each billing cycle. <em>Neither condition was met.</em>',
      pauseAfter: 2850,
    },
    {
      label: 'Channel decision',
      html:  'Chat escalation path closed — agent has final-answered with a denial. ' +
             '<strong>Switching to formal written complaint</strong> to Consumer Forum and ' +
             'card issuer chargeback, citing CPA 2019.',
      pauseAfter: 2650,
    },
    {
      label: 'Drafting',
      html:  'Formal demand letter composed — Consumer Protection Act cited, ₹1,198 recovery targeted:',
      pauseAfter: 3100,
    },
    {
      label: 'Done',
      html:  'Demand sent. Chargeback instruction prepared for card issuer as parallel track.',
      badge: 'Demand drafted · Chargeback ready · Consumer Forum on standby',
      pauseAfter: 0,
    },
  ],
};
