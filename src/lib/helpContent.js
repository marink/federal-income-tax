// Help content for each Form 1040 field.
// Sourced from: docs/03-line-instructions/** (IRS 2025 Form 1040 Instructions)

const help = {
  filingStatus: `**Filing Status** — Check only one box. If more than one status applies, choose the one giving you the lowest tax.

• **Single** — Never married, legally separated, or widowed before 1/1/2025.
• **Married Filing Jointly (MFJ)** — Married at end of 2025, or spouse died in 2025.
• **Married Filing Separately (MFS)** — You generally pay more tax. Several deductions/credits are restricted.
• **Head of Household (HOH)** — Unmarried and paid over half the cost of keeping a home for a qualifying person.
• **Qualifying Surviving Spouse (QSS)** — Spouse died in 2023 or 2024; you have a qualifying child.`,

  digitalAssets: `**Digital Assets** — Check "Yes" if at any time during 2025 you: received digital assets as payment/reward, sold or exchanged digital assets, received mining/staking income, or received a hard fork. Check "No" if you only held, transferred between your own wallets, or bought with cash. **Do not leave blank.**`,

  dependents: `**Dependents** — List each person you can claim. A qualifying child must be related to you, under 19 (or under 24 if a full-time student, or any age if permanently disabled), not provide over half their own support, and have lived with you more than half the year. Gross income limit for qualifying relatives: $5,200.`,

  line1a: `**Line 1a — W-2 Wages** — Enter the total from box 1 of all Form(s) W-2. If joint return, include spouse's W-2 wages. Do NOT include wages earned while incarcerated (→ Schedule 1, line 8u) or nonqualified deferred comp from box 11 (→ Schedule 1, line 8t).`,

  line1b: `**Line 1b — Household Employee Wages** — Wages as a household employee not reported on Form W-2 (employer paid you less than $2,800). See Tax Topic 756.`,

  line1c: `**Line 1c — Unreported Tip Income** — Tip income not reported on line 1a, including allocated tips from Form W-2 box 8, and the value of noncash tips. See Pub. 531. You may owe Social Security/Medicare tax via Form 4137.`,

  line1d: `**Line 1d — Medicaid Waiver Payments** — Medicaid waiver payments not on Form W-2 that you choose to include in earned income for EIC/credit purposes. Offset on Schedule 1, line 8s.`,

  line1e: `**Line 1e — Dependent Care Benefits** — Taxable employer-provided dependent care benefits from Form 2441, line 26. The exclusion limit is $5,000 ($2,500 if MFS).`,

  line1f: `**Line 1f — Adoption Benefits** — Taxable employer-provided adoption benefits from Form 8839, line 31. 2025 exclusion: up to $16,810 per eligible child.`,

  line1g: `**Line 1g — Form 8919 Wages** — If you believe you were an employee but were treated as an independent contractor, use Form 8919. Enter the amount from Form 8919, line 6.`,

  line1h: `**Line 1h — Other Earned Income** — Other earned income not elsewhere reported. Enter the type and amount. Examples: taxable scholarships not on W-2, disability pensions before minimum retirement age.`,

  line1z: `**Line 1z — Total Wages** — Sum of lines 1a through 1h. This is your total wage income.`,

  line2a: `**Line 2a — Tax-Exempt Interest** — Enter total tax-exempt interest (Form 1099-INT, box 8). Though not taxable, it is used to determine if your Social Security benefits are taxable and for other phase-out calculations. Private activity bond interest may trigger AMT (Form 6251).`,

  line2b: `**Line 2b — Taxable Interest** — Total taxable interest (Form 1099-INT, box 1; Form 1099-OID). Attach Schedule B if total exceeds $1,500 or if you have a foreign account/trust.`,

  line3a: `**Line 3a — Qualified Dividends** — Dividends eligible for 0%/15%/20% preferential tax rates (Form 1099-DIV, box 1b). Must meet holding period requirements. Cannot exceed line 3b.`,

  line3b: `**Line 3b — Ordinary Dividends** — Total dividends (Form 1099-DIV, box 1a). Attach Schedule B if total exceeds $1,500.`,

  line4a: `**Line 4a — IRA Distributions (Total)** — Gross IRA distribution from Form 1099-R, box 1. Check "Rollover" if you rolled over part or all of the distribution. Check "QCD" if you made a qualified charitable distribution (up to $108,000 excluded).`,

  line4b: `**Line 4b — IRA Distributions (Taxable)** — Taxable portion from Form 1099-R, box 2a. For traditional IRAs with nondeductible contributions, use Form 8606. For Roth IRA nonqualified distributions, calculate the taxable portion. Early distribution (before 59½) may add 10% penalty on Schedule 2.`,

  line5a: `**Line 5a — Pensions & Annuities (Total)** — Gross pension/annuity distribution from Form 1099-R, box 1. Check "Rollover" if applicable. Check "PSO" if you are a retired public safety officer excluding up to $3,000 for health insurance premiums.`,

  line5b: `**Line 5b — Pensions & Annuities (Taxable)** — Taxable portion. Use the Simplified Method Worksheet if your pension started after 11/18/1996. If you contributed nothing, the full amount is generally taxable.`,

  line6a: `**Line 6a — Social Security Benefits (Total)** — Total SS benefits from Form SSA-1099, box 5, or Form RRB-1099.`,

  line6b: `**Line 6b — Social Security Benefits (Taxable)** — Automatically calculated using the Social Security Benefits Worksheet. Up to 85% may be taxable based on your combined income (AGI + tax-exempt interest + ½ of SS benefits). Thresholds: Single/HOH $25,000/$34,000; MFJ $32,000/$44,000.`,

  line7a: `**Line 7a — Capital Gain or (Loss)** — Net capital gain or loss from Schedule D. If Schedule D is not required (only capital gain distributions in Form 1099-DIV box 2a), enter directly and check box 7b. Capital loss deduction limit: $3,000 ($1,500 if MFS). Excess carries forward. Long-term gains taxed at 0%/15%/20%.`,

  line8: `**Line 8 — Additional Income (Schedule 1)** — Other income from Schedule 1, line 10. Includes: taxable state/local tax refunds, alimony received (pre-2019 agreements), business income, unemployment compensation, gambling, canceled debt, digital asset income, etc.`,

  line9: `**Line 9 — Total Income** — Sum of lines 1z + 2b + 3b + 4b + 5b + 6b + 7a + 8. This is your gross income before above-the-line adjustments.`,

  line10: `**Line 10 — Adjustments to Income** — Amount from Schedule 1, line 26. Above-the-line deductions include: educator expenses (up to $300), HSA deduction, IRA deduction, student loan interest (up to $2,500), self-employment tax deduction, self-employed health insurance, alimony paid (pre-2019), and others.`,

  line11: `**Line 11 — Adjusted Gross Income (AGI)** — Line 9 minus Line 10. AGI is the key number that determines eligibility for many deductions, credits, and phase-outs. If zero or less, enter -0-.`,

  line12e: `**Line 12e — Standard Deduction or Itemized Deductions** — Take the larger of your standard deduction or Schedule A itemized deductions. 2025 Standard Deductions: Single $15,750 • MFJ/QSS $31,500 • HOH $23,625 • MFS $15,750. Add $2,000/condition (age 65+/blind) for Single/HOH; $1,600/condition for others. If someone claims you as a dependent, use the Standard Deduction Worksheet.`,

  line13a: `**Line 13a — Qualified Business Income Deduction (Section 199A)** — Deduct up to 20% of qualified business income from pass-through entities. Use Form 8995 if taxable income ≤ $197,300 (≤ $394,600 MFJ). Use Form 8995-A if above those thresholds.`,

  line13b: `**Line 13b — Additional Deductions (Schedule 1-A)** — New for 2025. Deductions for: qualified tips (up to $25,000), qualified overtime (up to $12,500/$25,000 MFJ), car loan interest (up to $10,000 on 2025 vehicle purchase), enhanced senior deduction (up to $6,000/$12,000 MFJ, born before 1/2/1961). See Schedule 1-A.`,

  line14: `**Line 14 — Total Deductions** — Sum of lines 12e + 13a + 13b.`,

  line15: `**Line 15 — Taxable Income** — Line 11b minus Line 14. This is the amount on which your tax is calculated. If zero or less, enter -0-.`,

  line16: `**Line 16 — Tax** — Figure using: Tax Table (if line 15 < $100,000) or Tax Computation Worksheet (if line 15 ≥ $100,000). Use Qualified Dividends & Capital Gain Tax Worksheet if you have qualified dividends or long-term capital gains. Also includes tax from Forms 8814 (child's income) and 4972 (lump-sum distribution).`,

  line17: `**Line 17 — Schedule 2, Line 3** — Additional taxes from Schedule 2 Part I: Alternative Minimum Tax (Form 6251) and excess advance premium tax credit repayment (Form 8962).`,

  line19: `**Line 19 — Child Tax Credit / Credit for Other Dependents** — From Schedule 8812. Maximum CTC: $2,200 per qualifying child under 17 with valid SSN. Credit for Other Dependents: $500 per qualifying dependent. Phase-out: $50 per $1,000 of AGI over $200,000 ($400,000 MFJ).`,

  line20: `**Line 20 — Schedule 3, Line 8** — Nonrefundable credits from Schedule 3: foreign tax credit, child & dependent care credit (Form 2441), education credits (Form 8863), retirement savings credit (Form 8880), residential clean energy credit, and others.`,

  line22: `**Line 22 — Tax After Credits** — Line 18 minus Line 21 (credits). Cannot go below zero from nonrefundable credits.`,

  line23: `**Line 23 — Other Taxes (Schedule 2, Line 21)** — From Schedule 2 Part II: self-employment tax (Schedule SE), Additional Medicare Tax (0.9%, Form 8959), Net Investment Income Tax (3.8%, Form 8960), additional tax on IRAs/qualified plans (Form 5329), household employment taxes (Schedule H), and others.`,

  line24: `**Line 24 — Total Tax** — Line 22 plus Line 23. This is your total federal tax liability for 2025.`,

  line25a: `**Line 25a — Federal Income Tax Withheld (W-2)** — Total of all amounts in box 2 of your Form(s) W-2. Attach W-2(s) to your return.`,

  line25b: `**Line 25b — Federal Income Tax Withheld (1099)** — Federal income tax withheld on Form(s) 1099-R (box 4), 1099-INT, 1099-DIV, SSA-1099 (box 6), and other 1099s. Attach 1099-R to front of return if tax was withheld.`,

  line25c: `**Line 25c — Federal Income Tax Withheld (Other)** — Tax withheld on Form(s) W-2G (gambling), Additional Medicare Tax withheld (Form 8959, line 24), and tax on Schedule K-1, Form 1042-S, or Form 8805.`,

  line26: `**Line 26 — Estimated Tax Payments** — Federal estimated tax payments made for 2025 (quarterly payments via Form 1040-ES), plus any 2024 overpayment applied to 2025. 2025 due dates: 4/15, 6/16, 9/15, 1/15/2026.`,

  line27a: `**Line 27a — Earned Income Credit (EIC)** — Refundable credit for workers with low-to-moderate income. 2025 income limits: $19,104/$26,214 (0 children), $50,434/$57,554 (1 child), $57,310/$64,430 (2 children), $61,555/$68,675 (3+ children). Investment income limit: $11,950. Cannot file MFS. Refunds for EIC claims: earliest mid-February 2026. Attach Schedule EIC if you have qualifying children.`,

  line28: `**Line 28 — Additional Child Tax Credit (ACTC)** — Refundable portion of the child tax credit. Maximum $1,700 per qualifying child. From Schedule 8812. Refunds: earliest mid-February 2026.`,

  line29: `**Line 29 — American Opportunity Credit** — 40% refundable (up to $1,000). Up to $2,500 credit for first 4 years of post-secondary education. From Form 8863, line 8.`,

  line30: `**Line 30 — Refundable Adoption Credit** — Up to $5,000 of the adoption credit is refundable for 2025. From Form 8839, line 13.`,

  line31: `**Line 31 — Schedule 3, Line 15** — Refundable credits from Schedule 3 Part II: net premium tax credit (Form 8962), amount paid with extension, excess SS tax withheld, credit for federal tax on fuels (Form 4136).`,

  line34: `**Line 34 — Amount Overpaid** — If total payments (line 33) exceed total tax (line 24), this is your overpayment. Choose to receive as refund (line 35a) or apply to 2026 estimated tax (line 36), or split between both.`,

  line37: `**Line 37 — Amount You Owe** — If total tax (line 24) exceeds total payments (line 33), this is the amount due. Pay by April 15, 2026 to avoid interest/penalties. Pay online at IRS.gov/Payments or by check payable to "United States Treasury."`,

  line38: `**Line 38 — Estimated Tax Penalty** — Penalty for underpaying estimated taxes. No penalty if: balance due < $1,000, payments ≥ 90% of 2025 tax, or payments ≥ 100% of 2024 tax (110% if 2024 AGI > $150,000). Use Form 2210 for exceptions or waivers.`,
};

export default help;
