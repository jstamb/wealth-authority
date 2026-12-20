import { Article } from '../types';

const author = { name: 'Wealth Authority Team', role: 'Editorial Staff' };

export const SEO_OVERNIGHT_ARTICLES: Article[] = [
  {
    id: 'spoke-retirement-2027-limits',
    title: '2027 Retirement Contribution Limits: 401(k), IRA, and Catch-Up Amounts',
    slug: '2027-retirement-contribution-limits',
    hubId: 'retirement-planning',
    type: 'spoke',
    excerpt: 'The IRS raised the 2027 401(k) employee deferral limit to $25,500. The IRA limit stays $7,500. Here are the catch-up amounts, income phase-outs, and SIMPLE limits from Notice 2026-66.',
    readTime: '8 min read',
    publishDate: '2026-12-20',
    lastUpdated: '2026-12-20',
    author,
    primaryKeyword: '2027 401k contribution limit',
    metaDescription: '2027 401(k) limit is $25,500. IRA stays $7,500. See catch-up amounts, Roth income ranges, and SIMPLE limits from IRS Notice 2026-66.',
    keyTakeaways: [
      'The 2027 employee deferral limit for 401(k), 403(b), governmental 457(b), and the Thrift Savings Plan is $25,500, up from $24,500',
      'The IRA contribution limit stays $7,500. The age-50 IRA catch-up stays $1,100',
      'The age-50 workplace catch-up rises to $8,500. Ages 60 to 63 can use $11,750 instead',
      'Participants age 50 and older can generally contribute up to $34,000 in those workplace plans in 2027',
      'Set the payroll election before the first 2027 paycheck. A missed deferral cannot be added from a bank account after year-end',
    ],
    sections: [
      {
        type: 'text',
        title: 'What the IRS changed for 2027',
        content: `
          <p>On November 12, 2026, the IRS published the 2027 retirement-plan dollar limits in <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500" class="text-emerald-700 underline">IR-2026-136</a> and <a href="https://www.irs.gov/pub/irs-drop/n-26-66.pdf" class="text-emerald-700 underline">Notice 2026-66</a>. The employee deferral limit rises by $1,000. The IRA dollar limit does not rise.</p>
          <p class="mt-4">These figures are the annual caps in the tax code. Your plan may set a lower cap. An employer match does not count toward the $25,500 employee deferral limit. It does count toward the separate overall defined-contribution limit in the IRS notice.</p>
          <p class="mt-4">This page is a planning guide. It is not tax advice. Confirm the number your payroll system will accept before you rely on it.</p>
        `,
      },
      {
        type: 'table',
        title: '2027 contribution limits',
        tableData: {
          headers: ['Plan', 'Under age 50', 'Age 50 and older', 'Ages 60 to 63'],
          rows: [
            ['401(k), 403(b), governmental 457(b), TSP deferral', '$25,500', '$25,500 plus $8,500 catch-up', '$25,500 plus $11,750 catch-up'],
            ['Combined employee deferral', '$25,500', '$34,000', '$37,250'],
            ['Traditional or Roth IRA', '$7,500', '$8,600', 'No extra super catch-up'],
            ['SIMPLE, standard deferral', '$17,500', '$17,500 plus $4,000 catch-up', '$17,500 plus $5,250 catch-up'],
            ['SIMPLE, higher SECURE 2.0 amount', '$19,100', 'Higher base, plus the plan catch-up', 'Higher base, plus $5,250'],
          ],
        },
      },
      {
        type: 'text',
        title: 'How to read the catch-up columns',
        content: `
          <p>The IRS stated the age-50 total in plain language. Workers age 50 and older in most 401(k), 403(b), governmental 457, and TSP plans can contribute up to <strong>$34,000</strong> in 2027. That is the $25,500 deferral plus the $8,500 catch-up. The 2026 catch-up was $8,000.</p>
          <p class="mt-4">Workers who are age 60, 61, 62, or 63 get a higher catch-up of <strong>$11,750</strong> instead of $8,500. The $37,250 figure on this page is the sum of the $25,500 deferral and that $11,750 catch-up. It is not a separate IRS total. The IRS notice states the $11,750 catch-up itself.</p>
          <p class="mt-4">You must reach the stated age by the end of the calendar year. A person who turns 50 on December 31, 2027 can use the age-50 catch-up for 2027. A person who turns 64 in 2027 drops back to the standard age-50 catch-up. The higher amount is only for ages 60, 61, 62, and 63.</p>
          <p class="mt-4">A plan can omit the higher catch-up even though the statute allows it. Ask the plan administrator before you set payroll to $37,250. See the <a href="/article/catch-up-contributions" class="text-emerald-700 underline">catch-up contributions guide</a> for the mechanics, and <a href="/article/roth-vs-traditional" class="text-emerald-700 underline">Roth vs traditional</a> for which tax bucket to use.</p>
        `,
      },
      {
        type: 'table',
        title: '2027 IRA income phase-outs',
        tableData: {
          headers: ['Rule', '2026 range', '2027 range'],
          rows: [
            ['Traditional IRA deduction, single, covered by a workplace plan', '$81,000–$91,000', '$83,000–$93,000'],
            ['Traditional IRA deduction, joint, contributor covered by a plan', '$129,000–$149,000', '$133,000–$153,000'],
            ['Traditional IRA deduction, joint, contributor not covered but spouse is', '$242,000–$252,000', '$250,000–$260,000'],
            ['Traditional IRA deduction, married filing separately, covered by a plan', '$0–$10,000', '$0–$10,000'],
            ['Roth IRA contribution, single or head of household', '$153,000–$168,000', '$158,000–$173,000'],
            ['Roth IRA contribution, married filing jointly', '$242,000–$252,000', '$250,000–$260,000'],
            ['Roth IRA contribution, married filing separately', '$0–$10,000', '$0–$10,000'],
          ],
        },
      },
      {
        type: 'text',
        title: 'If your income blocks a direct Roth IRA',
        content: `
          <p>The Roth IRA phase-out for joint filers starts at $250,000 of modified adjusted gross income in 2027. Above $260,000, a direct Roth IRA contribution is not allowed. A traditional IRA contribution can still be made. The deduction may be reduced or gone if you or your spouse is covered by a workplace plan.</p>
          <p class="mt-4">If neither you nor your spouse is covered by a workplace plan, the traditional IRA deduction phase-out does not apply. That rule is unchanged.</p>
          <p class="mt-4">High earners often use a backdoor Roth IRA: a non-deductible traditional IRA contribution, then a conversion to Roth. The pro-rata rule taxes the conversion based on all traditional, SEP, and SIMPLE IRA balances, not just the new contribution. Read the <a href="/article/401k-vs-ira" class="text-emerald-700 underline">401(k) vs IRA comparison</a> before you move pre-tax IRA money.</p>
          <p class="mt-4">The Saver's Credit income limits for 2027, for contributions made to ABLE accounts after December 31, 2026, are $83,000 for joint filers, $62,250 for heads of household, and $41,500 for single filers and married people filing separately.</p>
        `,
      },
      {
        type: 'steps',
        title: 'Set the 2027 election before the first payroll',
        items: [
          'Confirm the plan type: 401(k), 403(b), governmental 457(b), TSP, or SIMPLE. The dollar caps are not the same.',
          'Decide pre-tax vs Roth for the base deferral. Read the plan rules before you assume the catch-up can stay pre-tax.',
          'Divide $25,500 by the number of paychecks you will receive in 2027. Add the catch-up only if you will be 50 or older by year-end.',
          'If you will be 60, 61, 62, or 63 in 2027, ask whether the plan has adopted the $11,750 catch-up.',
          'Raise the election in the payroll portal before the first 2027 pay date. A late start cannot always be cured, because deferrals must come from pay.',
          'Recheck in June. A bonus-only election or a job change can leave you short of the cap.',
        ],
      },
      {
        type: 'mistake',
        mistakes: [
          {
            mistake: 'Leaving the 2026 deferral of $24,500 in place for all of 2027',
            explanation: 'The 2027 employee limit is $25,500. An election that was never updated leaves $1,000 uncontributed. You cannot add that $1,000 from a checking account after year-end.',
          },
          {
            mistake: 'Assuming the age 60 to 63 catch-up is automatic',
            explanation: 'The IRS allows $11,750. The plan document has to permit it. Ask whether the higher catch-up is coded for ages 60, 61, 62, and 63.',
          },
          {
            mistake: 'Funding a Roth IRA above the phase-out',
            explanation: 'An excess Roth IRA contribution can draw a 6% excise tax for each year it stays in the account. Check the 2027 income ranges before you fund the IRA.',
          },
        ],
      },
      {
        type: 'text',
        title: 'Related guides',
        content: `
          <ul class="list-disc pl-5 space-y-2">
            <li><a href="/article/catch-up-contributions" class="text-emerald-700 underline">Catch-up contributions</a></li>
            <li><a href="/article/roth-vs-traditional" class="text-emerald-700 underline">Roth vs traditional accounts</a></li>
            <li><a href="/article/401k-vs-ira" class="text-emerald-700 underline">401(k) vs IRA</a></li>
            <li><a href="/article/social-security-cola-2027" class="text-emerald-700 underline">Social Security COLA for 2027</a></li>
            <li><a href="/hub/retirement-planning" class="text-emerald-700 underline">Retirement planning hub</a></li>
          </ul>
          <p class="mt-4 text-sm">Sources: IRS IR-2026-136 (Nov. 12, 2026) and IRS Notice 2026-66. The 2026 comparison figures in the phase-out table are the figures the IRS printed in that release.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'What is the 401(k) contribution limit for 2027?',
        answer: 'The employee deferral limit is $25,500 for 401(k), 403(b), governmental 457(b), and Thrift Savings Plan participants. That is up from $24,500 in 2026. Source: IRS IR-2026-136.',
      },
      {
        question: 'Did the IRA limit increase for 2027?',
        answer: 'No. The IRA contribution limit remains $7,500. The catch-up for people age 50 and older remains $1,100, for a combined $8,600.',
      },
      {
        question: 'How much can someone age 61 contribute to a 401(k) in 2027?',
        answer: 'The IRS set the higher catch-up for ages 60, 61, 62, and 63 at $11,750 for 2027, instead of the $8,500 catch-up. Added to the $25,500 deferral, that is $37,250 if the plan allows the higher catch-up.',
      },
    ],
    bottomLine: 'The 2027 employee deferral cap is $25,500. The IRA cap stays $7,500. The age-50 workplace catch-up is $8,500, and ages 60 to 63 can use $11,750 if the plan allows it. Update payroll before the first 2027 paycheck, and check the IRA income phase-outs before you fund a Roth IRA.',
  },
  {
    id: 'spoke-retirement-cola-2027',
    title: 'Social Security COLA 2027: The 3.6% Increase and the New Earnings Limits',
    slug: 'social-security-cola-2027',
    hubId: 'retirement-planning',
    type: 'spoke',
    excerpt: 'Social Security benefits rise 3.6% for 2027. The taxable wage base becomes $192,300. Here are the earnings-test limits, the maximum benefit, and the average checks from the SSA fact sheet.',
    readTime: '8 min read',
    publishDate: '2026-12-20',
    lastUpdated: '2026-12-20',
    author,
    primaryKeyword: 'Social Security COLA 2027',
    metaDescription: 'Social Security benefits rise 3.6% in 2027. See the $192,300 wage base, earnings-test limits, and average monthly benefits from the SSA fact sheet.',
    keyTakeaways: [
      'The 2027 Social Security cost-of-living adjustment is 3.6%',
      'The Social Security taxable maximum rises from $184,500 in 2026 to $192,300 in 2027',
      'The earnings test under full retirement age rises to $25,560 a year. In the year you reach full retirement age it rises to $67,920',
      'The estimated average retired-worker benefit rises from $2,095 to $2,170 a month',
      'The maximum benefit for a worker retiring at full retirement age rises from $4,152 to $4,188 a month',
    ],
    sections: [
      {
        type: 'text',
        title: 'The 2027 increase',
        content: `
          <p>Social Security beneficiaries and Supplemental Security Income recipients get a <strong>3.6%</strong> cost-of-living adjustment for 2027. The Social Security Administration based that figure on the rise in the Consumer Price Index for Urban Wage Earners and Clerical Workers from the third quarter of 2025 through the third quarter of 2026.</p>
          <p class="mt-4">The agency announced the increase on October 14, 2026. The <a href="https://www.ssa.gov/news/en/cola/factsheets/2027.html" class="text-emerald-700 underline">2027 COLA fact sheet</a> shows the dollar figures used on this page. The estimated average benefits in that sheet are payable in January 2027.</p>
          <p class="mt-4">A COLA raises the gross benefit. It does not promise a 3.6% increase in the amount that hits your bank account. Medicare premiums, tax withholding, and other deductions can take part of the raise. This page does not state a 2027 Medicare Part B premium. The COLA fact sheet does not print one.</p>
        `,
      },
      {
        type: 'table',
        title: 'Average monthly benefits, before and after the 3.6% COLA',
        tableData: {
          headers: ['Beneficiary', 'Before 3.6% COLA', 'After 3.6% COLA'],
          rows: [
            ['All retired workers', '$2,095', '$2,170'],
            ['Aged couple, both receiving benefits', '$3,238', '$3,355'],
            ['Aged widow or widower alone', '$1,936', '$2,005'],
            ['Widowed mother and two children', '$3,932', '$4,074'],
            ['All disabled workers', '$1,642', '$1,701'],
            ['Disabled worker, spouse, and one or more children', '$2,970', '$3,077'],
          ],
        },
      },
      {
        type: 'text',
        title: 'Wage base and tax rates',
        content: `
          <p>The employee tax rate stays 7.65%. That is 6.2% for Social Security (OASDI) plus 1.45% for Medicare. The self-employed rate stays 15.30%. Those rates did not change.</p>
          <p class="mt-4">The Social Security taxable maximum rises from <strong>$184,500</strong> in 2026 to <strong>$192,300</strong> in 2027. Earnings above that cap are not subject to the 6.2% Social Security tax. Medicare tax still applies to all earnings. People with earned income above $200,000, or $250,000 for a married couple filing jointly, also pay the extra 0.9% Medicare tax. That extra tax has been in place since 2013. The rates in the fact sheet do not include it.</p>
          <p class="mt-4">A quarter of coverage in 2027 requires $1,970 of earnings, up from $1,890 in 2026.</p>
        `,
      },
      {
        type: 'table',
        title: '2027 earnings test and other dollar limits',
        tableData: {
          headers: ['Rule', '2026', '2027'],
          rows: [
            ['Earnings test, under full retirement age', '$24,480 a year ($2,040 a month)', '$25,560 a year ($2,130 a month)'],
            ['Withholding under full retirement age', '$1 of benefits per $2 over the limit', 'Same $1 per $2 rule'],
            ['Earnings test, year you reach full retirement age', '$65,160 a year ($5,430 a month)', '$67,920 a year ($5,660 a month)'],
            ['Withholding in the year you reach full retirement age', '$1 of benefits per $3 over the limit, for months before that age', 'Same $1 per $3 rule'],
            ['Earnings test after full retirement age', 'None', 'None'],
            ['Maximum benefit, worker retiring at full retirement age', '$4,152 a month', '$4,188 a month'],
            ['SSI federal payment, individual', '$994 a month', '$1,029 a month'],
            ['SSI federal payment, couple', '$1,491 a month', '$1,544 a month'],
            ['SSI resource limit, individual / couple', '$2,000 / $3,000', '$2,000 / $3,000'],
          ],
        },
      },
      {
        type: 'text',
        title: 'Who the earnings test affects',
        content: `
          <p>The earnings test applies only before full retirement age, and only to earnings. It does not apply to pension income, IRA withdrawals, or investment income. Once you reach full retirement age, the test stops. Benefits withheld under the test are not a pure loss. Social Security recalculates the benefit later to credit months when a check was withheld.</p>
          <p class="mt-4">In 2027, a person under full retirement age can earn $25,560 before the test withholds benefits. Above that, $1 is withheld for every $2 of earnings. In the year you reach full retirement age, the higher limit is $67,920, and the withholding rate is $1 for every $3. That higher limit applies only to earnings in months before you reach full retirement age.</p>
          <p class="mt-4">Claiming age is a separate decision from the COLA. Delaying a claim still raises the monthly benefit. The COLA then applies to whatever benefit you have earned. Read <a href="/article/social-security-strategies" class="text-emerald-700 underline">Social Security strategies</a> before you file, and <a href="/article/retirement-tax-planning" class="text-emerald-700 underline">retirement tax planning</a> if the higher check will push more of the benefit into taxable income.</p>
        `,
      },
      {
        type: 'text',
        title: 'Disability thresholds',
        content: `
          <p>The fact sheet also updates disability figures. Substantial gainful activity for 2027 is $1,770 a month for non-blind workers, up from $1,690, and $2,950 a month for blind workers, up from $2,830. The trial work period amount is $1,270 a month, up from $1,210.</p>
          <p class="mt-4">Those figures are work tests for disability benefits. They are not retirement earnings-test limits. Do not use one in place of the other.</p>
        `,
      },
      {
        type: 'mistake',
        mistakes: [
          {
            mistake: 'Expecting the bank deposit to rise by a full 3.6%',
            explanation: 'The COLA applies to the gross benefit. Medicare premiums and tax withholding can absorb part of the increase. Compare the new award notice with the old one before you rewrite a budget.',
          },
          {
            mistake: 'Using the 2026 earnings-test limit of $24,480 in 2027',
            explanation: 'The 2027 limit under full retirement age is $25,560. Using the old number can make a part-time job look like it costs more benefits than it does.',
          },
          {
            mistake: 'Treating the earnings test as a tax on pensions or IRA withdrawals',
            explanation: 'The test looks at earnings from work. Pension income, IRA withdrawals, and investment income do not count toward the $25,560 or $67,920 limits.',
          },
        ],
      },
      {
        type: 'text',
        title: 'Related guides',
        content: `
          <ul class="list-disc pl-5 space-y-2">
            <li><a href="/article/social-security-strategies" class="text-emerald-700 underline">Social Security claiming strategies</a></li>
            <li><a href="/article/2027-retirement-contribution-limits" class="text-emerald-700 underline">2027 retirement contribution limits</a></li>
            <li><a href="/article/required-minimum-distributions" class="text-emerald-700 underline">Required minimum distributions</a></li>
            <li><a href="/article/medicare-planning" class="text-emerald-700 underline">Medicare planning</a></li>
            <li><a href="/hub/retirement-planning" class="text-emerald-700 underline">Retirement planning hub</a></li>
          </ul>
          <p class="mt-4 text-sm">Sources: SSA 2027 Cost-of-Living Adjustment fact sheet and the SSA announcement of October 14, 2026. Figures are the ones printed on that fact sheet.</p>
        `,
      },
    ],
    faqs: [
      {
        question: 'How much is the Social Security COLA for 2027?',
        answer: '3.6%. Social Security and SSI benefits increase by that percentage for 2027. The SSA fact sheet shows the estimated average retired-worker benefit rising from $2,095 to $2,170 a month.',
      },
      {
        question: 'What is the Social Security wage base for 2027?',
        answer: 'The taxable maximum for Social Security is $192,300 in 2027, up from $184,500 in 2026. The 6.2% Social Security tax stops at that cap. Medicare tax does not.',
      },
      {
        question: 'What is the 2027 earnings limit if I work before full retirement age?',
        answer: 'You can earn $25,560 in 2027 before the earnings test withholds benefits. Above that, $1 of benefits is withheld for every $2 of earnings. In the year you reach full retirement age, the limit is $67,920 and the rate is $1 for every $3, for months before that birthday.',
      },
    ],
    bottomLine: 'The 2027 COLA is 3.6%. The wage base is $192,300. The earnings test under full retirement age starts at $25,560. Check the new award notice before you spend the raise, because deductions can shrink the deposit.',
  },
];
