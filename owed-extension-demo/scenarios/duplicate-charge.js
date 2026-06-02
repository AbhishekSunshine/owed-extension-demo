window.SCENARIO_DUPLICATE_CHARGE = {
  id: 'duplicate-charge',
  tabLabel: '💳 Duplicate Charge',

  merchant: {
    name: 'FirstBank Credit',
    subtitle: 'Card Support Chat',
    initials: 'FB',
    logo: 'assets/bank-logo.svg',
    headerBg: 'linear-gradient(135deg, #1A5C2A 0%, #2E7D46 100%)',
    chatAgentName: 'FirstBank Virtual Assistant',
  },

  messages: {
    user1: 'Hi, I was charged twice by Swiggy on May 28th — same amount, same day.',
    bot1:  'Thank you for reaching out. I can see your recent transactions. ' +
           'Let me look into the Swiggy charges on 28 May — one moment please.',
    user2: 'I only placed one order. Both charges are for ₹2,840. Please reverse the duplicate.',
    bot2:  'I can confirm I see two debits — TXN7829041A and TXN7829041B — both for ₹2,840 ' +
           'from SWIGGY*ORDER on 28 May 2026 at 14:32 IST. This does appear to be a duplicate ' +
           'processing event. I\'ve flagged it for our disputes team.',
    bot3:  'Our standard disputes investigation takes 10–15 working days. Once complete, ' +
           'if confirmed as a duplicate, the amount will be reversed. We\'re unable to ' +
           'expedite this process or guarantee a reversal timeline at this stage.',
  },

  introHtml: 'Same merchant, same amount, same timestamp — this is a <strong>textbook duplicate charge</strong>.<br><br>' +
             'The bank quoted 10–15 working days but <strong>RBI mandates 7</strong>. ' +
             'Want me to file a formal dispute and lock in that deadline?',

  letter: `To: Head — Customer Disputes
FirstBank Credit Cards

Subject: FORMAL DISPUTE — Duplicate Debit, SWIGGY*ORDER, 28 May 2026
Account: XXXX-XXXX-XXXX-4821

Dear Sir / Madam,

I write to formally dispute a duplicate debit of ₹2,840 charged by SWIGGY*ORDER on 28 May 2026. My account was debited twice for a single transaction — Ref. TXN7829041A and TXN7829041B — arising from a single order placed at 14:32 IST.

Under RBI Circular DPSS.CO.PD.No.564/02.01.003/2019-20, your bank is required to resolve disputes involving unauthorized or erroneous debits within 7 working days and restore the amount to my account. Your support agent has opened a general "investigation" with a 10–15 working day timeline, which does not satisfy your regulatory obligation in this case.

I require:
  1. Immediate reversal of the duplicate debit (₹2,840) within 7 working days.
  2. Written confirmation of the reversal within 48 hours of this letter.

Non-resolution within the statutory period will result in escalation to the Banking Ombudsman under the RBI Ombudsman Scheme 2021, and a formal complaint to the RBI.

Yours faithfully,
[Account Holder]`,

  steps: [
    {
      label: 'Reading the case',
      html:  'Two identical charges: <em>₹2,840 × 2</em> · Merchant: SWIGGY*ORDER · ' +
             'Same timestamp (14:32 IST, 28 May) · Bank acknowledged duplicate but ' +
             'refused to commit to a reversal timeline',
      pauseAfter: 2650,
    },
    {
      label: 'Rule found',
      html:  '<strong>RBI Circular DPSS.CO.PD.No.564/02.01.003/2019-20</strong> — Banks must resolve ' +
             'disputes involving erroneous or unauthorized debits within <em>7 working days</em>. ' +
             'Liability for delays beyond this period rests with the bank, not the customer.',
      pauseAfter: 2850,
    },
    {
      label: 'Channel decision',
      html:  'Chat support opened a generic investigation with no committed reversal. ' +
             '<strong>Switching to written dispute</strong> to create a formal paper trail ' +
             'and bind the bank to the 7-day statutory deadline.',
      pauseAfter: 2650,
    },
    {
      label: 'Drafting',
      html:  'Formal dispute letter composed — RBI circular cited, 7-day clock starts on delivery:',
      pauseAfter: 3100,
    },
    {
      label: 'Done',
      html:  'Dispute filed. Ombudsman escalation path on standby if bank misses the 7-day window.',
      badge: 'Dispute filed · RBI deadline set · Escalation path ready',
      pauseAfter: 0,
    },
  ],
};
