window.SCENARIO_FLIGHT_REFUND = {
  id: 'flight-refund',
  tabLabel: '✈ Flight Refund',

  merchant: {
    name: 'Indigo Airlines',
    subtitle: 'Customer Support',
    initials: 'IA',
    logo: 'assets/indigo-logo.svg',
    headerBg: 'linear-gradient(135deg, #1B3A6B 0%, #254F94 100%)',
    chatAgentName: 'Indigo Virtual Assistant',
  },

  messages: {
    user1: 'Hi, I need a cash refund for my cancelled flight 6E 1234.',
    bot1:  'Hello! I\'m sorry about the disruption to your travel plans. ' +
           'Let me look up your booking for flight 6E 1234 — just a moment.',
    user2: 'Yes please, I\'d like a full cash refund to my original payment method.',
    bot2:  'I\'ve found your booking. Flight 6E 1234 (Delhi → Mumbai, 28 May 2026) was ' +
           'cancelled due to operational reasons. You\'re eligible for ₹8,400. I can offer ' +
           'you an Indigo travel credit valid for 12 months, or a travel voucher redeemable ' +
           'on any future Indigo booking. Which would you prefer?',
    bot3:  'I understand you\'d prefer a cash refund to your payment method. I\'m sorry — ' +
           'cash refunds above ₹5,000 cannot be processed through this chat channel. You would ' +
           'need to raise a formal refund request through our website, and our refunds team ' +
           'will review it within 15–20 working days.',
  },

  introHtml: 'Indigo\'s chatbot confirmed it <strong>can\'t process your cash refund</strong> ' +
             'through this channel.<br><br>You\'re owed <strong>₹8,400</strong> back to your ' +
             'original payment method. Want me to take it from here?',

  letter: `To: Customer Relations Director
Indigo Airlines

Subject: FORMAL DEMAND — Full Cash Refund
Flight 6E 1234 | Booking Ref: IN-2805-8421

Dear Sir / Madam,

I write to formally demand a full cash refund of ₹8,400 for flight 6E 1234 (Delhi–Mumbai, 28 May 2026), cancelled by Indigo Airlines due to operational reasons.

Under DGCA Civil Aviation Requirements, Section 3, Series M, Part I, your airline is required to refund the full ticket amount in the original mode of payment within 7 working days of a carrier-initiated cancellation. Your virtual assistant has confirmed it cannot process this refund via chat — this does not discharge your statutory obligation.

I require by return:
  1. Full cash refund of ₹8,400 to my original payment instrument within 7 working days.
  2. Written acknowledgement of this demand within 48 hours.

Non-compliance will result in immediate escalation to the DGCA Consumer Grievance Portal and a chargeback instruction to my card issuer under RBI guidelines.

Yours faithfully,
[Passenger]`,

  steps: [
    {
      label: 'Reading the case',
      html:  'Flight <em>6E 1234</em> cancelled by carrier &nbsp;·&nbsp; <em>₹8,400</em> at stake &nbsp;·&nbsp; ' +
             'Chatbot confirmed cash refunds blocked on this channel &nbsp;·&nbsp; Travel voucher offered as substitute',
      pauseAfter: 2650,
    },
    {
      label: 'Rule found',
      html:  '<strong>DGCA Civil Aviation Requirements, Section 3, Series M, Part I</strong> — ' +
             'Airlines must refund the full fare in the <em>original payment mode</em> within ' +
             '7 working days of a carrier-initiated cancellation. A voucher is not a valid ' +
             'substitute without explicit written passenger consent.',
      pauseAfter: 2850,
    },
    {
      label: 'Channel decision',
      html:  'This chatbot has a hard policy block on cash refunds. ' +
             '<strong>Switching to email channel</strong> — drafting a formal demand letter ' +
             'to Indigo Customer Relations citing DGCA CAR statutory obligations.',
      pauseAfter: 2650,
    },
    {
      label: 'Drafting',
      html:  'Dispute letter composed — DGCA statutory refund obligation cited:',
      pauseAfter: 3100,
    },
    {
      label: 'Done',
      html:  'Letter ready to send. Case opened in your Owed dashboard — escalation timeline starts now.',
      badge: 'Email drafted · Channel switched · Case tracking active',
      pauseAfter: 0,
    },
  ],
};
