import { Article } from '../types';

const AUTHOR = { name: 'Wealth Authority Team', role: 'Editorial Staff' };
const PUBLISHED = '2026-12-03';

export const ADVISOR_CHECK_ARTICLES: Article[] = [
  {
    id: 'spoke-find-check-investor-gov',
    title: 'How to Check a Financial Advisor on Investor.gov',
    slug: 'check-advisor-investor-gov',
    hubId: 'find-wealth-manager',
    type: 'spoke',
    excerpt: 'Use the SEC’s free Investor.gov search, IAPD, and FINRA BrokerCheck to confirm an advisor is registered and to read any disciplinary history before you hire.',
    readTime: '9 min read',
    publishDate: PUBLISHED,
    lastUpdated: PUBLISHED,
    author: AUTHOR,
    primaryKeyword: 'how to check a financial advisor',
    metaDescription: 'Check a financial advisor on Investor.gov, IAPD, and BrokerCheck. Confirm SEC or state registration and read disciplinary history before you hire.',
    keyTakeaways: [
      'The SEC says unlicensed people commit much of the investment fraud in the United States. Check the license before you hire.',
      'Investor.gov’s free search sends you to IAPD. IAPD and BrokerCheck send you to each other when the other database has the record.',
      'Check the person and the firm. A clean person at an unregistered firm is not a clean result.',
      'SEC registration is required at $110 million in regulatory assets and is generally barred below $100 million, with a New York exception for mid-sized firms.',
      'A registration record is not a recommendation. Read fees, conflicts, and the Form ADV brochure next.',
    ],
    sections: [
      {
        type: 'text',
        title: 'Start with the free federal search',
        content: `
          <p>The U.S. Securities and Exchange Commission tells investors to check the background of any financial professional and to make sure the person is licensed. Its <a href="https://www.investor.gov/introduction-investing/getting-started/working-investment-professional/check-out-your-investment-professional">Check Out Your Investment Professional</a> page says unlicensed, unregistered people commit much of the investment fraud in the United States.</p>
          <p>Type the person’s name in that search. Investor.gov sends you to the SEC’s <a href="https://adviserinfo.sec.gov/">Investment Adviser Public Disclosure (IAPD)</a> site. There you can see whether the person and the firm are licensed with the SEC, with one or more states, and/or with FINRA. You can also see disciplinary history. If the record is a broker record, IAPD can send you to <a href="https://brokercheck.finra.org/">BrokerCheck</a>, which FINRA runs for broker-dealers.</p>
          <p>Use the legal name on the business card, plus the firm name. A nickname search often returns the wrong person or no person.</p>
          <h3 class="text-xl font-bold mt-8 mb-4">What each database is for</h3>
          <ul class="list-disc pl-6 space-y-2 my-4">
            <li><strong>Investor.gov search:</strong> the public front door. It redirects to IAPD.</li>
            <li><strong>IAPD:</strong> SEC-registered and state-registered investment advisers, and the people who work for them. Form ADV Part 1 and the brochure are public here.</li>
            <li><strong>BrokerCheck:</strong> individual brokers and brokerage firms, including exams, employment history, customer disputes, and regulatory events.</li>
          </ul>
          <p>A person can be both an adviser and a broker. If the first search only shows one license, open the other database before you decide the record is complete. The SEC’s <a href="https://www.investor.gov/introduction-investing/investing-basics/glossary/form-adv">Form ADV glossary</a> explains which filings you should then read.</p>
        `,
      },
      {
        type: 'text',
        title: 'Read the registration line, not the marketing line',
        content: `
          <p>An investment adviser is, in general, a person or company that is paid to give advice about securities. That definition comes from the SEC’s <a href="https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/investment-advisers">investment adviser guide</a>, last reviewed on September 9, 2026. Advice alone is not registration. The firm must register with the SEC or with a state unless an exemption applies.</p>
          <p>Regulatory assets under management (RAUM) decide the usual path:</p>
          <ul class="list-disc pl-6 space-y-2 my-4">
            <li><strong>Under $25 million:</strong> small adviser. Register with each state where the firm meets that state’s client threshold.</li>
            <li><strong>$25 million to $100 million:</strong> mid-sized adviser. Register with the states, unless the home state does not require registration or does not examine advisers. A mid-sized adviser whose principal office is in New York is not “subject to examination” there and must register with the SEC.</li>
            <li><strong>Above $100 million:</strong> SEC registration is permitted at $100 million and required at $110 million. The firm generally must leave SEC registration when RAUM falls below $90 million, unless it is a mid-sized firm that must stay with the SEC, such as the New York case above.</li>
          </ul>
          <p>So “not on the SEC list” is not automatically a red flag. A $40 million state-registered firm can be properly registered and still be absent from SEC registration. “On neither list” is the problem. Confirm the state record with the state securities regulator. The SEC links to <a href="https://www.nasaa.org/contact-your-regulator/">NASAA’s regulator directory</a> for that contact.</p>
          <p>Registration is a filing. It is not a rating and it is not a promise of skill. After the license check, read how the firm gets paid in our <a href="/article/fees">advisor fee guide</a> and the legal duty in <a href="/article/fiduciary-vs-suitability">fiduciary vs suitability</a>.</p>
        `,
      },
      {
        type: 'text',
        title: 'A short check you can finish before the first meeting',
        content: `
          <ol class="list-decimal pl-6 space-y-2 my-4">
            <li>Write down the person’s full legal name, the firm’s legal name, and the city of the office.</li>
            <li>Search that name on <a href="https://www.investor.gov/introduction-investing/getting-started/working-investment-professional/check-out-your-investment-professional">Investor.gov</a>.</li>
            <li>Open the full report. Confirm the firm name matches the firm that would hold or advise on your account.</li>
            <li>Note whether the firm is SEC-registered, state-registered, or a broker-dealer. If you expected one and see the other, ask why before you sign.</li>
            <li>Open every disciplinary disclosure. A blank section is not the same as a section you did not open.</li>
            <li>Download Form ADV Part 2, the brochure, and Part 3 if the firm serves retail clients. The next guide, <a href="/article/how-to-read-form-adv">how to read Form ADV</a>, shows what to mark.</li>
            <li>If the person also sells securities, repeat the name search on <a href="https://brokercheck.finra.org/">BrokerCheck</a>.</li>
          </ol>
          <p>Do this before you send account statements or tax returns. The search is public. You do not need the firm’s permission to run it.</p>
          <p>If the name is missing, the firm name does not match, or the person will not tell you the legal name on the filing, stop. Our <a href="/article/red-flags">advisor red flags</a> guide covers the other warning signs that show up after the database check. When the record is clean and the brochure matches what you need, you can compare firms on <a href="/hub/find-wealth-manager">the find-a-wealth-manager hub</a> or <a href="/find-advisor">request a match</a>.</p>
        `,
      },
      {
        type: 'text',
        title: 'Sources',
        content: `
          <ul class="list-disc pl-6 space-y-2 my-4">
            <li>U.S. Securities and Exchange Commission, <a href="https://www.investor.gov/introduction-investing/getting-started/working-investment-professional/check-out-your-investment-professional">Check Out Your Investment Professional</a>, Investor.gov.</li>
            <li>U.S. Securities and Exchange Commission, <a href="https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/investment-advisers">Investment Advisers</a>, last reviewed September 9, 2026.</li>
            <li>U.S. Securities and Exchange Commission, <a href="https://www.investor.gov/introduction-investing/investing-basics/glossary/form-adv">Form ADV</a>, Investor.gov glossary.</li>
            <li>FINRA, <a href="https://brokercheck.finra.org/">BrokerCheck</a>.</li>
            <li>North American Securities Administrators Association, <a href="https://www.nasaa.org/contact-your-regulator/">Contact Your Regulator</a>.</li>
          </ul>
          <p>This page is education, not a recommendation to hire or avoid any firm. Registration rules have exceptions. Confirm the current filing on IAPD before you rely on it.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'Where do I check if a financial advisor is registered?',
        answer: 'Start at Investor.gov’s Check Out Your Investment Professional search. It sends you to the SEC’s IAPD database. If the person is a broker, the search can send you to FINRA BrokerCheck. Also confirm a state-registered firm with that state’s securities regulator.',
      },
      {
        question: 'Is a financial advisor who is not on the SEC list unlicensed?',
        answer: 'No. Advisers with under $100 million in regulatory assets generally register with the states, not the SEC. SEC registration is required at $110 million. A firm that appears on neither IAPD nor the state regulator’s list is the record to treat as unregistered.',
      },
      {
        question: 'Should I check the person, the firm, or both?',
        answer: 'Check both. Investor.gov and IAPD show whether the investment professional and the firm are licensed with the SEC, a state, and/or FINRA, plus disciplinary history. A person’s name can match while the firm that would hold the account is a different legal entity.',
      },
      {
        question: 'What is the difference between IAPD and BrokerCheck?',
        answer: 'IAPD covers investment advisers and their representatives, including Form ADV. BrokerCheck covers brokers and brokerage firms, including exams, employment history, customer disputes, and regulatory events. Some people are in both. Check both when the person gives advice and sells products.',
      },
    ],
    bottomLine: 'Look up the person and the firm on Investor.gov before the first meeting. A missing record, a name that does not match, or an unread disciplinary section is a reason to pause, not a detail to settle after you transfer the account.',
  },
  {
    id: 'spoke-find-read-form-adv',
    title: 'How to Read Form ADV Before You Hire an Advisor',
    slug: 'how-to-read-form-adv',
    hubId: 'find-wealth-manager',
    type: 'spoke',
    excerpt: 'Form ADV is the public filing an investment adviser uses to disclose fees, conflicts, and disciplinary events. Here is what Part 1, the brochure, and the relationship summary actually tell you.',
    readTime: '10 min read',
    publishDate: PUBLISHED,
    lastUpdated: PUBLISHED,
    author: AUTHOR,
    primaryKeyword: 'how to read form adv',
    metaDescription: 'Read Form ADV before you hire an advisor. What Part 1, the Part 2 brochure, and the Part 3 relationship summary disclose about fees, conflicts, and discipline.',
    keyTakeaways: [
      'Form ADV is the uniform registration form for SEC and state investment advisers. Parts 1 and 2 are public on IAPD.',
      'Part 2 is the brochure. Firms must answer 18 items in the same order, so you can compare two firms heading by heading.',
      'The fee section must include the fee schedule, whether fees are negotiable, how often you are billed, and other costs such as custody and fund expenses.',
      'Certain disciplinary events are presumed material if they occurred in the last 10 years. Read that item even when the website says the firm has a clean record.',
      'Part 2B, the brochure supplement, covers the person who will actually advise you. Those supplements are not filed with the SEC. Ask for yours.',
    ],
    sections: [
      {
        type: 'text',
        title: 'Three parts, three jobs',
        content: `
          <p>Form ADV is the form investment advisers use to register with the SEC and with state securities authorities. The SEC’s <a href="https://www.investor.gov/introduction-investing/investing-basics/glossary/form-adv">glossary</a> splits it into three parts. You do not need to read it like a contract. You need to know which part answers which question.</p>
          <ul class="list-disc pl-6 space-y-2 my-4">
            <li><strong>Part 1</strong> is check-the-box. It covers the business, ownership, clients, employees, practices, affiliations, and disciplinary events of the firm or its employees. The SEC uses it to run exams. You can read the public filing on <a href="https://adviserinfo.sec.gov/">IAPD</a>.</li>
            <li><strong>Part 2</strong> is the brochure. It is a plain-English narrative of business practices, fees, conflicts of interest, and disciplinary information. It is the primary disclosure document, and the adviser must deliver it to advisory clients. It is also public on IAPD.</li>
            <li><strong>Part 3</strong> is the relationship summary. SEC-registered advisers that serve retail investors must give a short summary of services, fees, conflicts, the required standard of conduct, legal and disciplinary history, and questions to ask. Broker-dealers prepare a relationship summary too.</li>
          </ul>
          <p>If you have not confirmed the firm is the firm on the filing, do that first. The steps are in <a href="/article/check-advisor-investor-gov">how to check an advisor on Investor.gov</a>.</p>
        `,
      },
      {
        type: 'text',
        title: 'Read the brochure in the order the form uses',
        content: `
          <p>The SEC’s <a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-71">Investor Bulletin on Form ADV</a>, updated August 27, 2020, says Part 2A has 18 items. Advisers must answer them in the listed order and use the form’s headings. That is deliberate. You can put two brochures side by side and compare the same heading.</p>
          <p>You do not need all 18 items on the first pass. These are the ones that change the hiring decision:</p>
          <h3 class="text-xl font-bold mt-8 mb-4">Fees and compensation</h3>
          <p>The firm must describe how it is paid, give a fee schedule, and say whether fees are negotiable. It must say whether it bills you or deducts fees from the account, how often it assesses fees, and what other costs you may pay, including brokerage, custody, and fund expenses. A quoted “1%” that leaves out fund expenses and custody is not the full number. Compare that schedule with the ranges in our <a href="/article/fees">wealth manager fee guide</a>.</p>
          <h3 class="text-xl font-bold mt-8 mb-4">Performance fees and side-by-side accounts</h3>
          <p>If the firm or a supervised person takes a performance fee, it must say so. If it also manages accounts that do not pay a performance fee, it must explain the conflict of running both at once and how it handles that conflict. Ask which bucket your account would be in.</p>
          <h3 class="text-xl font-bold mt-8 mb-4">Strategy and risk of loss</h3>
          <p>The firm must describe its methods and strategies and must state that investing in securities involves a risk of loss you should be prepared to bear. If the main strategy trades often, it must explain how that trading can affect performance. Unusual or significant risks need more detail, not a slogan.</p>
          <h3 class="text-xl font-bold mt-8 mb-4">Disciplinary information</h3>
          <p>The firm must disclose material facts about any legal or disciplinary event that matters to your evaluation of the business or of management’s integrity. The bulletin says certain disciplinary events are presumed material if they occurred within the last 10 years. The firm must also send clients updated disciplinary information promptly when it adds an event or changes material facts about one. If the website says “no complaints” and Item 9 is not empty, believe the filing.</p>
          <h3 class="text-xl font-bold mt-8 mb-4">Personal trading and brokerage</h3>
          <p>The firm must describe its code of ethics and say a copy is available on request. It must disclose when it or a related person recommends, buys, or sells securities in which the firm has a material financial interest, and when it trades the same securities it recommends to you, including at or around the same time. On brokerage, it must describe how it picks brokers, soft-dollar research, client referrals paid with your trades, directed brokerage, and trade aggregation. Each of those is a conflict. The filing should say how the firm addresses it.</p>
        `,
      },
      {
        type: 'text',
        title: 'Ask for the supplement on the person you will meet',
        content: `
          <p>Part 2A describes the firm. Part 2B, the brochure supplement, describes the supervised person who formulates advice for you and has direct contact, or who makes discretionary decisions for your assets even with no direct contact. The bulletin says the supplement covers that person’s background and disciplinary information, other compensation such as a sales award, and how the firm supervises them, including the supervisor’s name, title, and phone number.</p>
          <p>Brochure supplements are not filed with the SEC. You will not always find Part 2B as a public PDF. Ask for the supplement for the person assigned to you. If more than five people share the advice, the firm only has to give supplements for the five with the most significant day-to-day responsibility. IAPD still lets the public see disciplinary information on advisory personnel, so use both: the public report and the supplement the firm hands you.</p>
          <p>Part 3, when the firm must deliver it, is the short version. It should tell you the fees, the conflicts, the standard of conduct, and whether the firm or its people have reportable legal or disciplinary history, plus where to research those events. Read Part 3 for the questions it tells you to ask. Read Part 2 for the answers with numbers.</p>
          <p>The bulletin is staff guidance. It is not a rule, and the SEC has neither approved nor disapproved it. The filing itself is the document that controls. If a heading is missing, or the order does not match the form, ask the firm to point you to the current brochure on IAPD before you sign.</p>
          <p>A clear brochure still does not tell you whether the standard is fiduciary at all times. That distinction is in <a href="/article/fiduciary-vs-suitability">fiduciary vs suitability</a>. Credential abbreviations on the supplement are decoded in <a href="/article/credentials-explained">credentials explained</a>.</p>
        `,
      },
      {
        type: 'text',
        title: 'Sources',
        content: `
          <ul class="list-disc pl-6 space-y-2 my-4">
            <li>U.S. Securities and Exchange Commission, <a href="https://www.investor.gov/introduction-investing/investing-basics/glossary/form-adv">Form ADV</a>, Investor.gov glossary.</li>
            <li>U.S. Securities and Exchange Commission, Office of Investor Education and Advocacy, <a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-71">Investor Bulletin: Form ADV – Investment Adviser Brochure and Brochure Supplement</a>, June 24, 2016, updated August 27, 2020.</li>
            <li>U.S. Securities and Exchange Commission, <a href="https://adviserinfo.sec.gov/">Investment Adviser Public Disclosure</a>.</li>
          </ul>
          <p>This page is education. It is not legal advice and it is not a statement of SEC policy. If a filing and a sales conversation disagree, use the filing.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'What is Form ADV?',
        answer: 'Form ADV is the uniform form investment advisers use to register with the SEC and state securities authorities. Part 1 is a factual filing. Part 2 is the plain-English brochure on fees, conflicts, and discipline. Part 3 is a short relationship summary for retail clients of SEC-registered advisers.',
      },
      {
        question: 'Where can I read an advisor’s Form ADV for free?',
        answer: 'Parts 1 and 2 are public on the SEC’s Investment Adviser Public Disclosure website, adviserinfo.sec.gov. You can reach that site from the Investor.gov investment-professional search. Part 2B brochure supplements are not filed with the SEC, so ask the firm for the supplement on the person who will advise you.',
      },
      {
        question: 'What should I look for in the fee section?',
        answer: 'The brochure must give a fee schedule, say whether fees are negotiable, say whether the firm bills you or deducts fees from the account, say how often it charges, and describe other costs such as brokerage, custody, and fund expenses.',
      },
      {
        question: 'Does a clean website mean the firm has no disciplinary history?',
        answer: 'No. The brochure must disclose material legal or disciplinary events, and certain events are presumed material if they occurred in the last 10 years. Read that item on the current IAPD filing. Do not rely on the marketing page.',
      },
    ],
    bottomLine: 'Open the current Form ADV on IAPD before you hire. Compare the fee schedule, the disciplinary item, and the conflicts headings with what the firm told you. If they do not match, do not transfer the account until they do.',
  },
];
