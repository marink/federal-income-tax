'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { pdfPage } from './tocData';

// ─── Shared primitives ────────────────────────────────────────────────────────

export function SectionHeader({ title, subtitle, pdfP, badge }) {
  return (
    <Box sx={{ mb: 2, borderRadius: 1, overflow: 'hidden', border: '1px solid #0d2540' }}>
      {/* Navy title bar — matches form accordion headers */}
      <Box sx={{ bgcolor: '#1a3a5c', px: 2, py: 0.9, display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
        <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '0.88rem', flex: 1, lineHeight: 1.3 }}>
          {title}
        </Typography>
        {badge && (
          <Chip size="small" label={badge}
            sx={{ bgcolor: '#a5d6a7', color: '#1b5e20', fontSize: '0.6rem', fontWeight: 700, height: 18 }} />
        )}
        {pdfP && (
          <Box component="a" href={pdfPage(pdfP)} target="_blank" rel="noopener noreferrer"
            sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.3, fontSize: '0.65rem', color: '#90caf9', textDecoration: 'none', whiteSpace: 'nowrap', '&:hover': { color: '#fff', textDecoration: 'underline' } }}>
            <OpenInNewIcon sx={{ fontSize: 11 }} /> IRS PDF p.{pdfP}
          </Box>
        )}
      </Box>
      {/* Optional subtitle band */}
      {subtitle && (
        <Box sx={{ bgcolor: '#e8f0fe', px: 2, py: 0.5, borderTop: '1px solid #c5cae9' }}>
          <Typography variant="caption" sx={{ color: '#1a3a5c', fontSize: '0.72rem' }}>{subtitle}</Typography>
        </Box>
      )}
    </Box>
  );
}

export function SubHeader({ children }) {
  return (
    <Box sx={{ bgcolor: '#1a3a5c', px: 1.5, py: 0.5, borderRadius: '3px', mb: 1, mt: 2 }}>
      <Typography sx={{ color: '#90caf9', fontWeight: 700, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: 0.5 }}>
        {children}
      </Typography>
    </Box>
  );
}

export function Rule({ children }) {
  return (
    <Box sx={{ pl: 1.5, borderLeft: '3px solid #90caf9', mb: 1 }}>
      <Typography variant="body2" sx={{ fontSize: '0.82rem' }}>{children}</Typography>
    </Box>
  );
}

export function Note({ children, severity = 'info' }) {
  const colors = { info: ['#e3f2fd','#1565c0'], warn: ['#fff8e1','#e65100'], tip: ['#e8f5e9','#2e7d32'] };
  const [bg, fg] = colors[severity] || colors.info;
  return (
    <Box sx={{ bgcolor: bg, border: `1px solid ${fg}22`, borderRadius: 1, px: 1.5, py: 1, mb: 1.5 }}>
      <Typography variant="body2" sx={{ fontSize: '0.80rem', color: fg }}>{children}</Typography>
    </Box>
  );
}

export function DataTable({ headers, rows }) {
  return (
    <Box sx={{ border: '1px solid #e0e0e0', borderRadius: 1, overflow: 'hidden', mb: 1.5, fontSize: '0.78rem' }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: `repeat(${headers.length}, 1fr)`, bgcolor: '#1a3a5c' }}>
        {headers.map((h, i) => (
          <Box key={i} sx={{ px: 1.5, py: 0.6, color: '#fff', fontWeight: 700, fontSize: '0.72rem' }}>{h}</Box>
        ))}
      </Box>
      {rows.map((row, ri) => (
        <Box key={ri} sx={{ display: 'grid', gridTemplateColumns: `repeat(${headers.length}, 1fr)`, bgcolor: ri % 2 ? '#fafafa' : '#fff', borderTop: '1px solid #f0f0f0' }}>
          {row.map((cell, ci) => (
            <Box key={ci} sx={{ px: 1.5, py: 0.6, fontSize: '0.78rem', fontFamily: typeof cell === 'number' || String(cell).startsWith('$') ? 'monospace' : 'inherit' }}>{cell}</Box>
          ))}
        </Box>
      ))}
    </Box>
  );
}

function Placeholder({ title, pdfP }) {
  return (
    <Box>
      <SectionHeader title={title} pdfP={pdfP} />
      <Note severity="info">Content coming soon. See the official IRS instructions for full details.</Note>
    </Box>
  );
}

// ─── Section content map  (id → React element factory) ───────────────────────
// Each value is a *function* () => JSX so it's only rendered when needed.

export const SECTIONS = {

  // ── What's New ──────────────────────────────────────────────────────────────
  'whats-new-2025': () => (
    <Box>
      <SectionHeader title="What's New for 2025" pdfP={2}
        subtitle="Key changes affecting your 2025 federal income tax return (filed in 2026)" />

      <SubHeader>Schedule 1-A — Four New Above-the-Line Deductions</SubHeader>
      <Note severity="tip">
        Brand-new for 2025: Schedule 1-A introduces four additional deductions that reduce your
        Adjusted Gross Income before standard or itemized deductions apply.
      </Note>
      <DataTable
        headers={['Deduction', 'Maximum', 'Who Qualifies']}
        rows={[
          ['No Tax on Tips (Part II)',           'Up to $25,000',  'Employees in occupations customarily receiving tips with valid SSN'],
          ['No Tax on Overtime (Part III)',       'Up to $12,500 per spouse', 'Employees receiving FLSA-qualifying overtime pay with valid SSN'],
          ['No Tax on Car Loan Interest (Part IV)','Varies by loan','Interest on loans for new qualifying passenger vehicles with final assembly in the US'],
          ['Enhanced Deduction — Seniors 65+ (Part V)', 'Up to $6,000 per qualifying individual', 'Taxpayers age 65 or older with valid SSN and income below phase-out'],
        ]}
      />

      <SubHeader>Standard Deductions Increased</SubHeader>
      <DataTable
        headers={['Filing Status', '2025 Standard Deduction', 'Change from 2024']}
        rows={[
          ['Single',                    '$15,750', '+$400'],
          ['Married Filing Jointly',    '$31,500', '+$800'],
          ['Married Filing Separately', '$15,750', '+$400'],
          ['Head of Household',         '$23,625', '+$600'],
          ['Qualifying Surviving Spouse','$31,500','$+800'],
        ]}
      />
      <Note severity="info">
        Additional standard deduction for age 65+ or blind: <strong>$2,000</strong> per condition
        (Single / HOH) · <strong>$1,600</strong> per condition (MFJ / MFS / QSS).
      </Note>

      <SubHeader>Retirement Plan Contribution Limits</SubHeader>
      <DataTable
        headers={['Plan', '2025 Limit', 'Catch-Up (Age 50+)', 'Super Catch-Up (Age 60–63)']}
        rows={[
          ['401(k) / 403(b) / 457(b)', '$23,500', '+$7,500 → $31,000', '+$11,250 → $34,750 ¹'],
          ['SIMPLE IRA',               '$16,500', '+$3,500 → $20,000',  '+$5,250 → $21,750 ¹'],
          ['Traditional / Roth IRA',   '$7,000',  '+$1,000 → $8,000',   'N/A'],
        ]}
      />
      <Rule>¹ SECURE 2.0 Act super catch-up contributions apply to participants aged 60, 61, 62, or 63 only.</Rule>

      <SubHeader>Health Savings Account (HSA) Limits</SubHeader>
      <DataTable
        headers={['Coverage Type', '2025 Contribution Limit']}
        rows={[
          ['Self-only HDHP coverage',  '$4,300'],
          ['Family HDHP coverage',     '$8,550'],
          ['Catch-up contribution (55+)', '+$1,000 additional'],
        ]}
      />

      <SubHeader>Other Key 2025 Figures</SubHeader>
      <DataTable
        headers={['Item', '2025 Amount']}
        rows={[
          ['Social Security wage base (FICA 6.2%)',      '$176,100'],
          ['Child Tax Credit per qualifying child',       '$2,200'],
          ['EIC investment income disqualifier',          '$11,950'],
          ['Qualifying relative gross income limit',      '$5,050'],
          ['Household employee wages threshold (Sched H)','$2,700'],
          ['Kiddie tax threshold (unearned income)',      '$2,600'],
        ]}
      />

      <Note severity="warn">
        The four Schedule 1-A deductions (tips, overtime, car loan interest, senior enhanced
        deduction) are new legislation effective for tax year 2025 only. Eligibility rules and
        phase-outs apply — see each Part's instructions for details.
      </Note>
    </Box>
  ),
  'reminders': () => (
    <Box>
      <SectionHeader title="Reminders — Key Items for Tax Year 2025" pdfP={3} />
      <SubHeader>Before You File</SubHeader>
      <Rule>Use the correct <strong>Social Security numbers</strong> for yourself, your spouse, and all dependents. An incorrect SSN is one of the most common causes of processing delays.</Rule>
      <Rule><strong>Sign and date</strong> your return. An unsigned return is invalid. Both spouses must sign a joint return.</Rule>
      <Rule>Attach <strong>Copy B of all W-2 forms</strong> (and Form 1099-R if federal tax was withheld) when filing a paper return.</Rule>
      <Rule>Report all income — including freelance, gig economy, tips, barter, and foreign income — even if you did not receive a 1099.</Rule>
      <Rule>If you owe tax, pay by April 15, 2026 even if you file an extension, to avoid interest and late-payment penalties.</Rule>
      <SubHeader>New for 2025 Returns</SubHeader>
      <Rule><strong>Schedule 1-A</strong> is new for 2025. It covers four new exclusions: no tax on tips, no tax on overtime pay, no tax on qualifying car loan interest, and an enhanced deduction for seniors 65+. See the Schedule 1-A sections in these instructions.</Rule>
      <Rule>Standard deductions increased: Single $15,750 · MFJ $31,500 · HOH $23,625.</Rule>
      <Rule>Child Tax Credit increased to <strong>$2,200</strong> per qualifying child.</Rule>
      <SubHeader>Record Keeping</SubHeader>
      <Rule>Keep copies of your return and supporting documents for at least <strong>3 years</strong> from the due date (6 years if you underreported income by more than 25%, indefinitely if fraud is involved).</Rule>
      <Note severity="tip">E-filing with direct deposit is the fastest way to get your refund — typically within 21 days. Paper returns can take 6–8 weeks or longer.</Note>
    </Box>
  ),
  'helpful-hints': () => (
    <Box>
      <SectionHeader title="Helpful Hints at a Glance" pdfP={4} />
      <SubHeader>Filing &amp; Payment</SubHeader>
      <DataTable
        headers={['Situation', 'Hint']}
        rows={[
          ['AGI ≤ $84,000', 'Use IRS Free File at IRS.gov/freefile — free federal return preparation'],
          ['Expect a refund', 'E-file with direct deposit — fastest possible refund (usually ≤ 21 days)'],
          ['Can\'t pay in full', 'File on time anyway to stop the failure-to-file penalty, then pay as much as possible'],
          ['Need more time', 'File Form 4868 by April 15 — extends filing deadline to Oct 15 (payment still due April 15)'],
          ['Self-employed', 'Pay Q4 2025 estimated tax (1040-ES) by Jan 15, 2026 to avoid underpayment penalty'],
        ]}
      />
      <SubHeader>Common Errors to Avoid</SubHeader>
      <Rule>Double-check all SSNs — transposed digits delay your return and can deny credits like EIC and CTC.</Rule>
      <Rule>Don't forget interest from savings accounts, money market funds, and Treasury bills (1099-INT).</Rule>
      <Rule>Report cryptocurrency sales — every crypto-to-crypto exchange and crypto-to-cash sale is a taxable event.</Rule>
      <Rule>Check the digital assets question — even if you only held (didn't sell) crypto, the box asks about receipt as pay or reward.</Rule>
      <Rule>Don't miss above-the-line deductions: HSA contributions, student loan interest, IRA contributions — you don't need to itemize to claim them.</Rule>
      <SubHeader>Useful IRS Tools</SubHeader>
      <Rule><strong>Where's My Refund?</strong> at IRS.gov — check refund status 24 hours after e-filing.</Rule>
      <Rule><strong>IRS Withholding Estimator</strong> at IRS.gov/W4App — adjust your W-4 to match your expected liability.</Rule>
      <Rule><strong>EITC Assistant</strong> at IRS.gov/EITCAssistant — determine EIC eligibility step-by-step.</Rule>
      <Note severity="tip">If your return is simple (only W-2 income, standard deduction), the IRS Free File Fillable Forms are the fastest path to an accurate e-filed return at no cost.</Note>
    </Box>
  ),

  // ── Filing Requirements ──────────────────────────────────────────────────────
  'who-must-file': () => (
    <Box>
      <SectionHeader title="Who Must File" pdfP={7}
        subtitle="Chart A — For most people. You must file if your gross income meets or exceeds these thresholds." />

      <SubHeader>Gross Income Filing Thresholds — 2025</SubHeader>
      <Note severity="info">
        <strong>Gross income</strong> includes all income you received in the form of money, goods,
        property, and services that is not exempt from tax. For most filers, if your gross income
        is below the threshold for your filing status and age, you are not required to file — but
        you should still file to claim a refund of withheld taxes or refundable credits.
      </Note>
      <DataTable
        headers={['Filing Status', 'Under 65', '65 or Older']}
        rows={[
          ['Single',                     '$15,750', '$17,750'],
          ['Married Filing Jointly — both spouses under 65', '$31,500', '—'],
          ['Married Filing Jointly — one spouse 65+',        '$33,100', '—'],
          ['Married Filing Jointly — both spouses 65+',      '$34,700', '—'],
          ['Married Filing Separately (any age)',             '$5',      '$5'],
          ['Head of Household',          '$23,625', '$25,625'],
          ['Qualifying Surviving Spouse','$31,500', '$33,100'],
        ]}
      />
      <Rule>
        "65 or older" means you were born before January 2, 1961 for the 2025 tax year.
        The higher threshold reflects the additional standard deduction for age.
      </Rule>

      <SubHeader>You Must File Regardless of Income if You</SubHeader>
      <DataTable
        headers={['Situation', 'Threshold / Condition']}
        rows={[
          ['Had net self-employment (SE) income',                         '≥ $400'],
          ['Had wages from a church or church-controlled organization',   '≥ $108.28'],
          ['Had wages as a household employee (paid by an employer)',     '≥ $2,700'],
          ['Received advance payments of the Premium Tax Credit',         'Any amount'],
          ['Owe Alternative Minimum Tax (AMT)',                           'Any amount'],
          ['Owe recapture of education credits, first-time homebuyer credit, or other credits', 'Any amount'],
          ['Owe 10% additional tax on early retirement distributions',    'Any amount'],
          ['Owe Social Security / Medicare tax on unreported tip income', 'Any amount'],
          ['Owe Additional Medicare Tax on wages, RRTA, or SE income',   'Any amount'],
          ['Owe Net Investment Income Tax (NIIT)',                        'Any amount'],
          ['Had a Health Savings Account (HSA) and owe tax',             'Any amount'],
        ]}
      />

      <SubHeader>Chart B — Children and Other Dependents</SubHeader>
      <Note severity="warn">
        Different rules apply if someone can claim you as a dependent. Your filing threshold is
        lower and is based on a worksheet comparing your earned income, unearned income, and the
        minimum filing threshold of <strong>$1,350</strong> (2025).
      </Note>
      <DataTable
        headers={["Dependent's Income Type", 'Must File If …']}
        rows={[
          ['Unearned income only (interest, dividends)',          'Unearned income > $1,350'],
          ['Earned income only (wages, self-employment)',         'Earned income > $15,750'],
          ['Both earned and unearned',                           'Gross income > larger of $1,350 or (earned income + $450), up to $15,750'],
          ['Blind dependent — unearned only',                    '> $2,150'],
          ['Blind dependent — earned only',                      '> $17,750'],
        ]}
      />

      <SubHeader>Should You File Even If Not Required?</SubHeader>
      <Note severity="tip">
        File a return even if not required if: (1) federal income tax was withheld from your pay
        and you want a refund; (2) you qualify for the Earned Income Credit (EIC); (3) you qualify
        for the Additional Child Tax Credit; (4) you qualify for the American Opportunity Credit;
        or (5) you qualify for the Premium Tax Credit.
      </Note>
    </Box>
  ),
  'when-where': () => (
    <Box>
      <SectionHeader title="When and Where to File" pdfP={11} />
      <SubHeader>Due Date</SubHeader>
      <Rule>Your 2025 federal income tax return is due by <strong>April 15, 2026</strong>. If April 15 falls on a weekend or legal holiday, the deadline shifts to the next business day.</Rule>
      <Rule>If you live outside the United States and Puerto Rico on April 15, you receive an automatic 2-month extension to <strong>June 15, 2026</strong> — but interest accrues on any tax owed from April 15.</Rule>
      <SubHeader>Extensions</SubHeader>
      <Rule>File <strong>Form 4868</strong> by April 15 for an automatic 6-month extension to October 15, 2026. This extends the time to <em>file</em>, not the time to <em>pay</em>.</Rule>
      <Rule>Pay any estimated tax owed by April 15 to minimize interest and the late-payment penalty (0.5% per month).</Rule>
      <SubHeader>Where to File (Paper Returns)</SubHeader>
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1, lineHeight: 1.6 }}>
        The correct IRS mailing address depends on your state and whether you are enclosing a payment. See the "Where Do You File?" table on the IRS website or inside the Form 1040 instructions for your state's address.
      </Typography>
      <Note severity="info">
        <strong>E-filing is strongly recommended.</strong> It is more secure, generates a confirmation receipt, and reduces processing time significantly compared to paper returns. Over 90% of returns are now filed electronically.
      </Note>
      <SubHeader>Fiscal Year Filers</SubHeader>
      <Rule>If you use a fiscal year (not calendar year), your return is due by the 15th day of the 4th month after your fiscal year ends.</Rule>
    </Box>
  ),
  'extension': () => (
    <Box>
      <SectionHeader title="Extension of Time to File — Form 4868" pdfP={11} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        If you cannot file by April 15, 2026, you can get an automatic 6-month extension by filing
        <strong> Form 4868</strong>. This moves your filing deadline to <strong>October 15, 2026</strong>.
      </Typography>
      <SubHeader>Key Rules</SubHeader>
      <Rule>An extension gives you more time to <em>file</em> — it does <strong>not</strong> give you more time to <em>pay</em>. Taxes owed are still due by April 15, 2026.</Rule>
      <Rule>Estimate your tax liability and pay any balance due with Form 4868 to avoid penalties and interest.</Rule>
      <Rule>You do not need to explain why you need the extension — it is automatic when you file Form 4868 on time.</Rule>
      <Rule>File Form 4868 electronically through IRS Free File, or mail it postmarked by April 15, 2026.</Rule>
      <SubHeader>Penalties for Late Filing vs. Late Payment</SubHeader>
      <DataTable
        headers={['Penalty Type', 'Rate', 'Maximum']}
        rows={[
          ['Failure to file', '5% of unpaid tax per month', '25% of unpaid tax'],
          ['Failure to pay', '0.5% of unpaid tax per month', '25% of unpaid tax'],
          ['Both penalties in same month', 'Net 5% combined', '—'],
        ]}
      />
      <Note severity="warn">
        The failure-to-file penalty is 10× larger than the failure-to-pay penalty. If you can't
        pay, still file on time (or get an extension) to avoid the larger penalty.
      </Note>
      <SubHeader>Special Situations</SubHeader>
      <Rule><strong>Combat zone:</strong> Military members in designated combat zones receive automatic extensions of at least 180 days after leaving the zone.</Rule>
      <Rule><strong>Outside the U.S.:</strong> Automatic 2-month extension to June 15 if living abroad on April 15; Form 4868 extends further to October 15.</Rule>
    </Box>
  ),

  // ── Filing Status ────────────────────────────────────────────────────────────
  'fs-single': () => (
    <Box>
      <SectionHeader title="Filing Status — Single" pdfP={16} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        Choose <strong>Single</strong> if, on December 31, 2025, you were unmarried, legally
        separated, or divorced under a final decree — and you do not qualify for a more favorable
        filing status (Head of Household or Qualifying Surviving Spouse).
      </Typography>
      <SubHeader>Eligibility Rules</SubHeader>
      <Rule>You were legally single (never married, divorced, or legally separated) on December 31, 2025.</Rule>
      <Rule>You do not qualify for Head of Household or Qualifying Surviving Spouse status.</Rule>
      <Rule>If your spouse died during 2025, you may still file MFJ for 2025. For 2026 onward, check Qualifying Surviving Spouse or HOH eligibility.</Rule>
      <SubHeader>2025 Key Figures for Single Filers</SubHeader>
      <DataTable
        headers={['Item', 'Amount']}
        rows={[
          ['Standard deduction', '$15,750'],
          ['Additional SD (age 65+ or blind)', '+$2,000'],
          ['10% bracket', 'Up to $11,925'],
          ['12% bracket', '$11,925 – $48,475'],
          ['22% bracket', '$48,475 – $103,350'],
          ['CTC phase-out begins', '$200,000 AGI'],
          ['EIC phase-out (1 child)', '$46,560 – $49,084'],
        ]}
      />
      <Note severity="tip">
        Single is typically the least favorable status. If you paid more than half the cost of
        keeping a home for a qualifying person, check whether Head of Household applies — it offers
        a higher standard deduction and lower tax rates.
      </Note>
    </Box>
  ),

  'fs-mfj': () => (
    <Box>
      <SectionHeader title="Filing Status — Married Filing Jointly" pdfP={16} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        <strong>Married Filing Jointly (MFJ)</strong> combines both spouses' income, deductions, and
        credits on one return. It is generally the most beneficial status for married couples.
        Both spouses must sign the return and are jointly liable for any tax owed.
      </Typography>
      <SubHeader>Eligibility Rules</SubHeader>
      <Rule>You were married as of December 31, 2025 (or your spouse died during 2025 and you did not remarry).</Rule>
      <Rule>Both spouses must agree to file jointly and both must sign Form 1040.</Rule>
      <Rule>A U.S. citizen or resident alien married to a nonresident alien may elect to treat the nonresident alien as a resident and file MFJ (see Pub. 519).</Rule>
      <SubHeader>2025 Key Figures — MFJ</SubHeader>
      <DataTable
        headers={['Item', 'Amount']}
        rows={[
          ['Standard deduction', '$31,500'],
          ['Additional SD (each spouse age 65+ or blind)', '+$1,600 each'],
          ['10% bracket', 'Up to $23,850'],
          ['12% bracket', '$23,850 – $96,950'],
          ['22% bracket', '$96,950 – $206,700'],
          ['CTC phase-out begins', '$400,000 AGI'],
          ['SS benefits taxable above (provisional income)', '$32,000 / $44,000'],
        ]}
      />
      <Note severity="info">
        <strong>Joint and several liability:</strong> Both spouses are fully liable for the total
        tax on a joint return. If only one spouse earned income, that spouse's unreported income
        still exposes the other spouse. Innocent spouse relief may be available in limited cases.
      </Note>
    </Box>
  ),

  'fs-mfs': () => (
    <Box>
      <SectionHeader title="Filing Status — Married Filing Separately" pdfP={17} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        <strong>Married Filing Separately (MFS)</strong> reports each spouse's income and deductions
        on separate returns. It is rarely more advantageous than MFJ but may be appropriate when
        spouses want to keep their finances separate, one spouse suspects the other of tax fraud, or
        in specific income-driven repayment situations for student loans.
      </Typography>
      <SubHeader>Key Restrictions for MFS Filers</SubHeader>
      <Rule>Standard deduction is <strong>$15,750</strong> — the same as Single, not the MFJ doubled amount.</Rule>
      <Rule>If your spouse itemizes deductions, you <em>must</em> also itemize (your standard deduction is $0).</Rule>
      <Rule>Earned Income Credit is <strong>not allowed</strong>.</Rule>
      <Rule>Child and Dependent Care Credit is generally not allowed.</Rule>
      <Rule>American Opportunity Credit and Lifetime Learning Credit are not allowed.</Rule>
      <Rule>Up to 85% of Social Security benefits are taxable regardless of provisional income if you lived with your spouse at any time during 2025.</Rule>
      <Rule>Capital loss deduction limit is <strong>$1,500</strong> (vs. $3,000 for other statuses).</Rule>
      <DataTable
        headers={['Item', 'Amount']}
        rows={[
          ['Standard deduction', '$15,750'],
          ['Additional SD (age 65+ or blind)', '+$2,000'],
          ['Capital loss deduction cap', '$1,500'],
          ['IRA deduction phase-out (active participant)', '$0 – $10,000 MAGI'],
        ]}
      />
      <Note severity="warn">
        In community property states (AZ, CA, ID, LA, NV, NM, TX, WA, WI), each spouse generally
        reports half of all community income regardless of who earned it. See IRS Pub. 555.
      </Note>
    </Box>
  ),

  'fs-hoh': () => (
    <Box>
      <SectionHeader title="Filing Status — Head of Household" pdfP={17} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        <strong>Head of Household (HOH)</strong> provides a higher standard deduction and lower tax
        rates than Single. It is available to unmarried (or "considered unmarried") taxpayers who
        paid more than half the cost of maintaining a home for a qualifying person.
      </Typography>
      <SubHeader>Three Requirements — All Must Be Met</SubHeader>
      <Rule><strong>1. Unmarried (or considered unmarried)</strong> — single, divorced, or legally separated, OR married but lived apart from your spouse for the last 6 months of 2025.</Rule>
      <Rule><strong>2. Paid more than half</strong> the cost of keeping up a home (rent, mortgage interest, real estate taxes, insurance, utilities, food eaten in the home).</Rule>
      <Rule><strong>3. A qualifying person</strong> lived in that home for more than half the year (except for temporary absences — illness, school, vacation).</Rule>
      <SubHeader>Who Is a Qualifying Person for HOH?</SubHeader>
      <DataTable
        headers={['Person', 'Must Also Be']}
        rows={[
          ['Your child, stepchild, foster child, sibling, or their descendants', 'Your dependent (or released to other parent under Form 8332)'],
          ['Your parent', 'Your dependent; does not need to live with you'],
          ['Any other relative', 'Must be your dependent AND live with you all year'],
        ]}
      />
      <SubHeader>2025 Key Figures — HOH</SubHeader>
      <DataTable
        headers={['Item', 'Amount']}
        rows={[
          ['Standard deduction', '$23,625'],
          ['Additional SD (age 65+ or blind)', '+$2,000'],
          ['10% bracket', 'Up to $17,000'],
          ['12% bracket', '$17,000 – $64,850'],
          ['22% bracket', '$64,850 – $103,350'],
          ['CTC phase-out begins', '$200,000 AGI'],
        ]}
      />
      <Note severity="warn">
        Claiming HOH incorrectly is a common audit trigger. You must be able to document that you
        paid more than half of household expenses and that the qualifying person lived with you.
        Keep records of rent, mortgage statements, and utility bills.
      </Note>
    </Box>
  ),

  'fs-qss': () => (
    <Box>
      <SectionHeader title="Filing Status — Qualifying Surviving Spouse" pdfP={18} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        <strong>Qualifying Surviving Spouse (QSS)</strong> — formerly called Qualifying
        Widow(er) — allows a recently widowed taxpayer to use the MFJ tax rates and standard
        deduction for two years after the year of the spouse's death. It bridges the gap before the
        filer must switch to Single or Head of Household.
      </Typography>
      <SubHeader>Eligibility — All Must Be Met</SubHeader>
      <Rule>Your spouse died in <strong>2023 or 2024</strong> (i.e., within the prior 2 years for the 2025 return).</Rule>
      <Rule>You did <strong>not</strong> remarry before December 31, 2025.</Rule>
      <Rule>You paid more than half the cost of maintaining your home for the entire year.</Rule>
      <Rule>Your <strong>dependent child</strong> (son, daughter, stepchild, or adopted child) lived in your home all year. Foster children and other relatives do not qualify for this status.</Rule>
      <Note severity="info">
        In the year the spouse actually died, you file as <strong>Married Filing Jointly</strong>
        (not QSS). QSS applies for the following two years only.
      </Note>
      <SubHeader>2025 Key Figures — QSS (same as MFJ)</SubHeader>
      <DataTable
        headers={['Item', 'Amount']}
        rows={[
          ['Standard deduction', '$31,500'],
          ['Additional SD (age 65+ or blind)', '+$1,600'],
          ['10% bracket', 'Up to $23,850'],
          ['12% bracket', '$23,850 – $96,950'],
          ['22% bracket', '$96,950 – $206,700'],
          ['CTC phase-out begins', '$400,000 AGI'],
        ]}
      />
      <Note severity="tip">
        After the QSS period ends, if you still have a qualifying child living with you and you paid
        over half of household costs, you may qualify for <strong>Head of Household</strong> status.
      </Note>
    </Box>
  ),
  'digital-assets': () => (
    <Box>
      <SectionHeader title="Digital Assets Question" pdfP={18} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        At the top of Form 1040, above Line 1, is a yes/no question: <em>"At any time during 2025,
        did you receive, sell, exchange, or otherwise dispose of any digital assets (such as
        cryptocurrency, digital assets, or similar technology)?"</em> You must answer it.
      </Typography>
      <SubHeader>Answer "Yes" If You:</SubHeader>
      <Rule>Sold, exchanged, or traded cryptocurrency (Bitcoin, Ethereum, etc.) for cash or other property.</Rule>
      <Rule>Exchanged one cryptocurrency for another (e.g., BTC → ETH) — this is a taxable event.</Rule>
      <Rule>Used cryptocurrency to pay for goods or services.</Rule>
      <Rule>Received digital assets as payment for services, as wages, or as a reward/award.</Rule>
      <Rule>Received digital assets through mining, staking, hard forks, or airdrops.</Rule>
      <Rule>Received or transferred digital assets as a gift (in some circumstances).</Rule>
      <SubHeader>Answer "No" If You <em>Only</em>:</SubHeader>
      <Rule>Held (bought and held) digital assets in your own wallet or exchange account with no transactions.</Rule>
      <Rule>Transferred digital assets between your own wallets or accounts without selling or exchanging them.</Rule>
      <SubHeader>Tax Treatment of Digital Asset Transactions</SubHeader>
      <DataTable
        headers={['Transaction', 'Tax Treatment']}
        rows={[
          ['Sale for USD / fiat currency', 'Capital gain or loss — report on Form 8949 / Schedule D'],
          ['Crypto-to-crypto exchange', 'Capital gain or loss — each exchange is a separate taxable event'],
          ['Received as wages/salary', 'Ordinary income at FMV on date received — reported on W-2'],
          ['Mining / staking rewards', 'Ordinary income at FMV on date received — then basis for later sale'],
          ['Airdrop / hard fork', 'Ordinary income at FMV when received and dominion established'],
          ['NFT sale', 'Capital gain or loss (or ordinary income if you created it as a business)'],
        ]}
      />
      <Note severity="warn">
        The IRS treats digital assets as <strong>property</strong>, not currency. Every taxable
        event requires you to know your cost basis (what you paid) and the fair market value on
        the date of the transaction. Use a crypto tax tracking tool or your exchange's tax
        report to compile Form 8949 entries.
      </Note>
    </Box>
  ),

  // ── Dependents ───────────────────────────────────────────────────────────────
  'dep-qualifying-child': () => (
    <Box>
      <SectionHeader title="Dependents — Qualifying Child" pdfP={19} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        A <strong>qualifying child</strong> can be claimed as a dependent and may unlock credits
        like the Child Tax Credit, EIC, Child &amp; Dependent Care Credit, and Head of Household
        filing status. The child must pass <em>all five</em> tests below.
      </Typography>
      <SubHeader>Five Tests — All Must Be Met</SubHeader>
      <DataTable
        headers={['Test', 'Requirement']}
        rows={[
          ['1. Relationship', 'Son, daughter, stepchild, eligible foster child, sibling, step-sibling, half-sibling, or any descendant (grandchild, niece, nephew, etc.)'],
          ['2. Age', 'Under 19 at year-end, OR under 24 and a full-time student, OR any age if permanently and totally disabled'],
          ['3. Residency', 'Lived with you for more than half of 2025 (temporary absences for school, vacation, illness count as living with you)'],
          ['4. Support', 'Did not provide more than half of his or her own support for 2025'],
          ['5. Joint Return', 'Did not file a joint return with a spouse for 2025 (unless filing only to claim a refund)'],
        ]}
      />
      <Note severity="info">
        The child must have a valid SSN to claim the CTC or EIC. An ITIN or "applied for" SSN does not qualify for those credits, though the child may still be claimed as a dependent for the $500 ODC.
      </Note>
      <SubHeader>Tiebreaker Rules</SubHeader>
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1, lineHeight: 1.6 }}>
        If two people can claim the same child, these tiebreaker rules apply (in order):
      </Typography>
      <Rule><strong>1.</strong> Parent over non-parent.</Rule>
      <Rule><strong>2.</strong> Parent with whom child lived longer during the year.</Rule>
      <Rule><strong>3.</strong> Parent with higher AGI if residence time was equal.</Rule>
      <Rule><strong>4.</strong> Person with higher AGI if neither is a parent (e.g., two grandparents).</Rule>
    </Box>
  ),
  'dep-qualifying-relative': () => (
    <Box>
      <SectionHeader title="Dependents — Qualifying Relative" pdfP={20} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        A <strong>qualifying relative</strong> is a dependent who does <em>not</em> meet the
        qualifying child tests — for example, an aging parent, an adult child over age 23, or
        another relative you support. They do not generate the CTC but may produce the $500
        Credit for Other Dependents and may allow Head of Household status.
      </Typography>
      <SubHeader>Four Tests — All Must Be Met</SubHeader>
      <DataTable
        headers={['Test', 'Requirement']}
        rows={[
          ['1. Not a qualifying child', 'The person cannot be your (or anyone else\'s) qualifying child for the year'],
          ['2. Member of household or relationship', 'Lived with you all year as a household member, OR is a qualifying relative (parent, sibling, grandparent, aunt/uncle, in-law, etc.) — a relative does not need to live with you'],
          ['3. Gross income', 'Person\'s gross income must be less than $5,200 for 2025'],
          ['4. Support', 'You must provide more than half of the person\'s total support for the year'],
        ]}
      />
      <Note severity="warn">
        <strong>Gross income test:</strong> Social Security benefits are generally excluded from the
        gross income test for qualifying relative purposes, but taxable pensions, wages, and
        investment income count.
      </Note>
      <SubHeader>Multiple Support Agreement</SubHeader>
      <Rule>If two or more people together provide more than half of a person's support (but no single person provides more than half), a <strong>Multiple Support Agreement (Form 2120)</strong> lets one person claim the dependency for the year.</Rule>
      <SubHeader>Credits Available</SubHeader>
      <DataTable
        headers={['Credit / Benefit', 'Available for Qualifying Relative?']}
        rows={[
          ['$500 Credit for Other Dependents', 'Yes'],
          ['Child Tax Credit ($2,200)', 'No — qualifying child only'],
          ['EIC', 'No — qualifying child only (unless filer meets no-child EIC rules)'],
          ['Child & Dependent Care Credit', 'Yes, if under age 13 or disabled and incapable of self-care'],
          ['Head of Household filing status', 'Yes, if qualifying relative is your parent (no residency required for parents)'],
        ]}
      />
    </Box>
  ),
  'dep-divorced-parents': () => (
    <Box>
      <SectionHeader title="Children of Divorced or Separated Parents" pdfP={21} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        When parents are divorced, separated, or never married, special rules determine which
        parent can claim the child as a dependent. The <strong>custodial parent</strong> (the one
        the child lived with more during the year) generally has the right to claim the child.
      </Typography>
      <SubHeader>Default Rule — Custodial Parent</SubHeader>
      <Rule>The <strong>custodial parent</strong> claims the child as a dependent by default, even if the non-custodial parent paid more child support.</Rule>
      <Rule>If the child spent equal time with both parents, the parent with the <strong>higher AGI</strong> is treated as the custodial parent.</Rule>
      <SubHeader>Release to Non-Custodial Parent — Form 8332</SubHeader>
      <Rule>The custodial parent can release the dependency exemption to the non-custodial parent by signing <strong>Form 8332</strong> (Release/Revocation of Release of Claim to Exemption).</Rule>
      <Rule>The non-custodial parent must attach Form 8332 to their return to claim the child.</Rule>
      <Rule>The release can be for one year, specific years, or all future years. It can be revoked for future years with a separate Form 8332.</Rule>
      <SubHeader>What Transfers with Form 8332</SubHeader>
      <DataTable
        headers={['Benefit', 'Goes to Non-Custodial Parent?']}
        rows={[
          ['Dependency exemption (dependent claim)', 'Yes — via Form 8332'],
          ['Child Tax Credit / Additional CTC', 'Yes — follows the dependency claim'],
          ['EIC (Earned Income Credit)', 'No — always stays with custodial parent'],
          ['Head of Household filing status', 'No — requires child to live with you more than half the year'],
          ['Child & Dependent Care Credit', 'No — always stays with custodial parent'],
        ]}
      />
      <Note severity="warn">
        Pre-2009 divorce decrees that allocate the dependency to the non-custodial parent no longer
        serve as a substitute for Form 8332. The non-custodial parent must have a signed Form 8332
        or pages from the decree that meet specific IRS requirements.
      </Note>
    </Box>
  ),

  // ── Income ───────────────────────────────────────────────────────────────────
  'line1a': () => (
    <Box>
      <SectionHeader title="Line 1a — Wages, Salaries, Tips, etc. (W-2)" pdfP={22} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        Line 1a is the total of Box 1 from <strong>all your W-2 forms</strong>. Box 1 reports your
        taxable wages after subtracting pre-tax deductions like 401(k) contributions, health
        insurance premiums, and FSA contributions.
      </Typography>
      <SubHeader>What's Included in W-2 Box 1</SubHeader>
      <Rule>Wages, salary, bonuses, and commissions from your employer.</Rule>
      <Rule>Taxable fringe benefits (company car personal use, employer-paid group life insurance over $50,000).</Rule>
      <Rule>Sick pay received from a third-party insurer (if employer transferred liability to insurer).</Rule>
      <Rule>Vacation pay, severance, and back pay settlements.</Rule>
      <SubHeader>What Is NOT in Box 1</SubHeader>
      <Rule>Pre-tax 401(k), 403(b), or 457 contributions (Box 12 codes D, E, G) — excluded from income tax but still subject to Social Security/Medicare.</Rule>
      <Rule>Employer health insurance premiums paid through a Section 125 cafeteria plan.</Rule>
      <Rule>FSA / DCAP contributions.</Rule>
      <SubHeader>Multiple W-2s</SubHeader>
      <Rule>If you have more than one W-2, add all Box 1 amounts together for Line 1a.</Rule>
      <Rule>Each employer issues a separate W-2. Switching jobs mid-year means you may have two or more W-2s with separate Box 4 (Social Security tax withheld) amounts. If the total Box 4 exceeds <strong>$10,918.20</strong> (6.2% × $176,100), you have excess Social Security withholding — claim the refund on Schedule 3, Line 11.</Rule>
      <SubHeader>This Estimator</SubHeader>
      <Note severity="info">
        When you enter W-2 forms on the W-2 panel, Box 1 values are summed automatically into Line
        1a and Box 2 values flow to Line 25a. You can also enter Line 1a directly.
      </Note>
    </Box>
  ),
  'line1bh': () => (
    <Box>
      <SectionHeader title="Lines 1b–1h — Other Earned Income" pdfP={23} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        Lines 1b through 1h capture earned income that does not appear in W-2 Box 1 but is still
        taxable as wages. These amounts are added to Line 1a on the way to Line 1z (total wages).
      </Typography>
      <DataTable
        headers={['Line', 'Type of Income', 'Source']}
        rows={[
          ['1b', 'Household employee wages', 'Wages paid to a household employee if employer did not withhold — see Schedule H'],
          ['1c', 'Tip income not reported on W-2', 'Tips you received but did not report to your employer (also subject to SE tax via Form 4137)'],
          ['1d', 'Medicaid waiver payments not excluded', 'Certain in-home care payments — may be excludable under Notice 2014-7'],
          ['1e', 'Taxable dependent care benefits', 'Box 10 of W-2 amounts exceeding the $5,000 exclusion'],
          ['1f', 'Employer adoption benefits', 'Box 12 code T on W-2 — taxable portion of adoption assistance above exclusion'],
          ['1g', 'Wages from Form 8919', 'Uncollected SS/Medicare tax on wages — worker treated as independent contractor but should be employee'],
          ['1h', 'Other earned income', 'Prizes, awards, taxable scholarships, disability pensions before minimum retirement age, and other compensation'],
        ]}
      />
      <Rule><strong>Line 1z</strong> = Lines 1a + 1b + 1c + 1d + 1e + 1f + 1g + 1h. This is the total wages line that flows into the income section.</Rule>
      <Note severity="info">
        Most taxpayers only have Line 1a (W-2 wages). Lines 1b–1h are used in specific situations.
        If you received a W-2 with Box 10 (dependent care) exceeding $5,000, the excess goes on
        Line 1e.
      </Note>
    </Box>
  ),
  'line2': () => (
    <Box>
      <SectionHeader title="Lines 2a–2b — Interest Income" pdfP={26} />
      <Rule><strong>Line 2a</strong> — Tax-exempt interest (municipal bonds, tax-exempt money market funds). Not taxable for federal purposes but reported here so the IRS can track it; it also enters the provisional income formula for Social Security taxation.</Rule>
      <Rule><strong>Line 2b</strong> — Taxable interest: savings accounts, CDs, Treasury bills, corporate bonds, money market taxable accounts, seller-financed mortgage interest, and OID (original issue discount).</Rule>
      <SubHeader>Sources &amp; Forms</SubHeader>
      <DataTable
        headers={['Source', 'Form', 'Where to Report']}
        rows={[
          ['Bank savings / CD interest', '1099-INT Box 1', 'Line 2b'],
          ['U.S. Treasury bills, notes, bonds', '1099-INT Box 3', 'Line 2b (exempt from state tax, not federal)'],
          ['Municipal bond interest', '1099-INT Box 8', 'Line 2a (tax-exempt)'],
          ['Original issue discount (OID)', '1099-OID Box 1', 'Line 2b'],
          ['Savings bond interest (Series EE/I)', 'Form 8815 if education exclusion applies', 'Line 2b (less exclusion)'],
          ['Foreign interest', '1099-INT or self-reported', 'Line 2b (Form 1116 for FTC)'],
        ]}
      />
      <Note severity="info">
        If your total taxable interest exceeds <strong>$1,500</strong>, you must also complete
        <strong> Schedule B, Part I</strong>, listing each payer separately.
      </Note>
      <Rule>Interest from seller-financed loans (you loaned money to someone to buy property from you) is taxable even if no 1099-INT is issued.</Rule>
    </Box>
  ),
  'line3': () => (
    <Box>
      <SectionHeader title="Lines 3a–3b — Dividends" pdfP={27} />
      <Rule><strong>Line 3b</strong> — Ordinary dividends: total dividends from Form 1099-DIV Box 1a. Taxed as ordinary income at your marginal rate.</Rule>
      <Rule><strong>Line 3a</strong> — Qualified dividends: a subset of Line 3b from 1099-DIV Box 1b. Taxed at the preferential 0%/15%/20% LTCG rates.</Rule>
      <SubHeader>What Makes a Dividend "Qualified"?</SubHeader>
      <Rule>Paid by a U.S. corporation or qualified foreign corporation listed on a U.S. exchange.</Rule>
      <Rule>You held the stock for more than 60 days during the 121-day period beginning 60 days before the ex-dividend date (90/181 days for preferred stock).</Rule>
      <Rule>The dividend is not from a REIT, money market fund, tax-exempt organization, or certain other excluded sources.</Rule>
      <SubHeader>1099-DIV Quick Reference</SubHeader>
      <DataTable
        headers={['1099-DIV Box', 'Contents', 'Line on 1040']}
        rows={[
          ['Box 1a', 'Total ordinary dividends', 'Line 3b'],
          ['Box 1b', 'Qualified dividends (subset of 1a)', 'Line 3a'],
          ['Box 2a', 'Total capital gain distributions', 'Schedule D or Line 7'],
          ['Box 4', 'Federal income tax withheld', 'Line 25b'],
          ['Box 11', 'REIT dividends (section 199A)', 'Potentially QBI deductible — Schedule D'],
        ]}
      />
      <Note severity="info">
        If total ordinary dividends exceed <strong>$1,500</strong>, complete <strong>Schedule B,
        Part II</strong>. Capital gain distributions in Box 2a go to Schedule D (or directly to
        Line 7 if you have no other capital gains transactions).
      </Note>
    </Box>
  ),
  'line4': () => (
    <Box>
      <SectionHeader title="Lines 4a–4b — IRA Distributions" pdfP={27} />
      <Rule><strong>Line 4a</strong> — Total IRA distributions received (Box 1 of Form 1099-R from your IRA custodian).</Rule>
      <Rule><strong>Line 4b</strong> — Taxable portion. If you only made deductible contributions to a traditional IRA, the entire distribution is taxable. If you made nondeductible contributions, use <strong>Form 8606</strong> to compute the taxable and nontaxable split.</Rule>
      <SubHeader>Traditional IRA vs. Roth IRA</SubHeader>
      <DataTable
        headers={['IRA Type', 'Line 4a', 'Line 4b (Taxable)']}
        rows={[
          ['Traditional IRA (all pre-tax)', 'Full distribution', 'Full distribution'],
          ['Traditional IRA (some after-tax basis)', 'Full distribution', 'Taxable portion per Form 8606'],
          ['Roth IRA — qualified distribution', 'Full distribution', '$0 — entirely tax-free'],
          ['Roth IRA — non-qualified (earnings)', 'Full distribution', 'Earnings portion only'],
          ['Rollover (direct or within 60 days)', 'Full amount', '$0 — write "Rollover" next to Line 4b'],
        ]}
      />
      <SubHeader>Required Minimum Distributions (RMDs)</SubHeader>
      <Rule>If you turned <strong>73 or older</strong> in 2025, you must take your RMD by December 31, 2025 (first RMD can be deferred to April 1, 2026 for those who turned 73 in 2025). The RMD is fully taxable (unless you have basis from nondeductible contributions).</Rule>
      <Rule>Failure to take the full RMD triggers a <strong>25% excise tax</strong> on the shortfall (reduced to 10% if corrected within 2 years).</Rule>
      <SubHeader>Early Distribution Penalty</SubHeader>
      <Rule>Distributions before age 59½ are generally subject to a <strong>10% additional tax</strong> on the taxable amount. Report on Schedule 2, Line 8. Exceptions include disability, first-home purchase (up to $10,000 lifetime), qualified education expenses, health insurance premiums while unemployed, and others.</Rule>
      <Note severity="info">
        Qualified Charitable Distributions (QCDs) — up to $108,000 in 2025 if age 70½+ — can be
        excluded from income if paid directly from the IRA to an eligible charity. Enter the full
        distribution on Line 4a, then show the excluded QCD amount on Line 4b with "QCD" noted.
      </Note>
    </Box>
  ),
  'line5':   () => (
    <Box>
      <SectionHeader title="Lines 5a–5b — Pensions, Annuities, and Retirement Distributions" pdfP={28} />

      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        Line 5a is the <strong>total</strong> pension and annuity distributions you received (Box 1
        of Form 1099-R). Line 5b is the <strong>taxable portion</strong> — which may be less than
        the total if you made after-tax contributions to the plan.
      </Typography>

      <SubHeader>What Goes on Lines 5a / 5b</SubHeader>
      <DataTable
        headers={['Source', 'Report On', 'Notes']}
        rows={[
          ['Pension / defined-benefit plan distributions', '5a & 5b', 'Fully taxable if funded entirely by employer'],
          ['401(k), 403(b), 457(b) distributions', '5a & 5b', 'Fully taxable if all pre-tax contributions'],
          ['Annuity payments (commercial)', '5a & 5b', 'Partially taxable if you paid premiums with after-tax dollars'],
          ['Disability pension (before min. retirement age)', '5a & 5b', 'Treated as wages until you reach minimum retirement age'],
          ['IRA distributions', 'Lines 4a/4b', 'Do NOT include here — use Lines 4a/4b instead'],
          ['Railroad Retirement Tier 2', '5a & 5b', 'From RRB-1099-R, Box 7'],
        ]}
      />

      <SubHeader>After-Tax Contributions — The General Rule (Simplified Method)</SubHeader>
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1, lineHeight: 1.6 }}>
        If you contributed after-tax dollars to your pension or annuity, a portion of each payment
        is a tax-free return of your investment (your "cost in the plan"). The IRS requires you to
        use the <strong>Simplified Method Worksheet</strong> (or the General Rule for older
        contracts) to determine the taxable and non-taxable split.
      </Typography>
      <Rule>Your cost in the plan ÷ expected number of payments = non-taxable amount per year.</Rule>
      <Rule>Once your cost is fully recovered, 100% of subsequent payments are taxable.</Rule>
      <Note severity="info">
        Box 2a of Form 1099-R usually shows the taxable amount pre-computed by the payer. If Box 2b
        "Taxable amount not determined" is checked, you must use the Simplified Method Worksheet
        in the Form 1040 instructions (p. 28–29).
      </Note>

      <SubHeader>Early Distribution Penalty (Line 8 / Schedule 2)</SubHeader>
      <Rule>Distributions before age 59½ are generally subject to a <strong>10% additional tax</strong> on the taxable amount, reported on Schedule 2, Line 8.</Rule>
      <DataTable
        headers={['Exception', 'Description']}
        rows={[
          ['Age 55 separation rule', 'Distributions after leaving employer at age 55 or older (50 for public safety officers)'],
          ['Disability', 'Total and permanent disability'],
          ['Series of equal payments (72t)', 'Substantially equal periodic payments (SEPP) under IRC 72(t)'],
          ['Medical expenses', 'Distributions not exceeding unreimbursed medical expenses over 7.5% of AGI'],
          ['Qualified Domestic Relations Order', 'Payments to alternate payee under QDRO'],
          ['Death', 'Distributions to beneficiary after account owner\'s death'],
        ]}
      />

      <SubHeader>Form 1099-R Distribution Codes (Box 7)</SubHeader>
      <DataTable
        headers={['Code', 'Meaning']}
        rows={[
          ['1', 'Early distribution, no known exception → 10% penalty applies'],
          ['2', 'Early distribution, exception applies → no penalty'],
          ['3', 'Disability'],
          ['4', 'Death'],
          ['7', 'Normal distribution (age 59½+)'],
          ['G', 'Direct rollover to another qualified plan — generally not taxable'],
        ]}
      />

      <SubHeader>This Estimator</SubHeader>
      <Note severity="info">
        Enter the <strong>taxable</strong> pension/annuity amount directly in Line 5b. If Box 2a of
        your 1099-R is blank or shows "unknown," use the Simplified Method Worksheet and enter the
        result. The estimator does not independently compute the after-tax basis split.
      </Note>
    </Box>
  ),
  'line6':   () => (
    <Box>
      <SectionHeader title="Lines 6a–6b — Social Security Benefits" pdfP={29} />

      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        Line 6a is the <strong>total</strong> Social Security and Railroad Retirement Tier 1 benefits
        you received (from your SSA-1099 or RRB-1099). Line 6b is the <strong>taxable portion</strong>,
        which can be 0%, 50%, or 85% of Line 6a depending on your <em>provisional income</em>.
      </Typography>

      <SubHeader>What Counts as Social Security Benefits</SubHeader>
      <Rule>Monthly retirement, disability, and survivor benefits from SSA (Box 5 of SSA-1099).</Rule>
      <Rule>Railroad Retirement Board Tier 1 benefits (RRB-1099).</Rule>
      <Rule>Lump-sum Social Security payments received in 2025 (special election available — see IRS Pub. 915).</Rule>

      <SubHeader>Provisional Income — The Key Calculation</SubHeader>
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1, lineHeight: 1.6 }}>
        <strong>Provisional income</strong> = AGI (before SS benefits) + tax-exempt interest + ½ of your Social Security benefits.
        Compare it to the thresholds below:
      </Typography>
      <DataTable
        headers={['Filing Status', 'Provisional Income', 'Taxable Portion']}
        rows={[
          ['Single / HOH / MFS', 'Under $25,000', '0% — not taxable'],
          ['Single / HOH / MFS', '$25,000 – $34,000', 'Up to 50% of benefits'],
          ['Single / HOH / MFS', 'Over $34,000', 'Up to 85% of benefits'],
          ['Married Filing Jointly', 'Under $32,000', '0% — not taxable'],
          ['Married Filing Jointly', '$32,000 – $44,000', 'Up to 50% of benefits'],
          ['Married Filing Jointly', 'Over $44,000', 'Up to 85% of benefits'],
          ['Married Filing Separately*', 'Any amount', 'Up to 85% of benefits'],
        ]}
      />
      <Note severity="warn">
        *If you file MFS and lived with your spouse at any point during 2025, up to 85% of your
        benefits are taxable regardless of provisional income.
      </Note>

      <SubHeader>The 50% Tier Calculation</SubHeader>
      <Rule>Taxable SS = lesser of: (a) 50% × SS benefits, or (b) 50% × (provisional income − base amount)</Rule>
      <Note severity="info">
        Base amounts: $25,000 (Single/HOH/MFS), $32,000 (MFJ), $0 (MFS living with spouse).
      </Note>

      <SubHeader>The 85% Tier Calculation</SubHeader>
      <Rule>85% of benefits become taxable when provisional income exceeds the <em>adjusted base amount</em>: $34,000 (Single/HOH/MFS) or $44,000 (MFJ).</Rule>
      <Rule>Use the <strong>Social Security Benefits Worksheet</strong> in the Form 1040 instructions (p. 29–30) or IRS Publication 915 to compute the exact taxable amount.</Rule>

      <SubHeader>Special Cases</SubHeader>
      <DataTable
        headers={['Situation', 'Treatment']}
        rows={[
          ['Lump-sum SS payment for prior years', 'Optional lump-sum election — compute tax under prior-year rules (Pub. 915)'],
          ['Workers\' comp offset', 'Reduces SS benefits received; reduce Line 6a accordingly'],
          ['Medicare premiums deducted from SS', 'Do not reduce Line 6a — deduct separately on Schedule A if itemizing'],
          ['Supplemental Security Income (SSI)', 'Never taxable — do not include on Line 6a'],
        ]}
      />

      <SubHeader>This Estimator</SubHeader>
      <Note severity="info">
        Enter total SS benefits in Line 6a. The estimator applies the simplified 50%/85%
        provisional income formula to compute Line 6b automatically. Use the worksheet in
        IRS Pub. 915 if you have a lump-sum election or other special situation.
      </Note>
    </Box>
  ),
  'line7':   () => (
    <Box>
      <SectionHeader title="Line 7 — Capital Gain or (Loss)" pdfP={30} />

      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        Line 7 reports net capital gains and losses from the sale of capital assets —
        stocks, bonds, real estate, crypto, and other property. It can be a net gain (income)
        or a net loss (up to $3,000 deductible against ordinary income per year).
        The full computation happens on <strong>Schedule D</strong>, which flows here.
      </Typography>

      <SubHeader>Short-Term vs. Long-Term</SubHeader>
      <DataTable
        headers={['Type', 'Holding Period', 'Tax Treatment']}
        rows={[
          ['Short-term capital gain', '≤ 1 year', 'Taxed as ordinary income (same bracket as wages)'],
          ['Long-term capital gain', '> 1 year', 'Preferential 0% / 15% / 20% rates (see below)'],
          ['Qualified Dividends', 'N/A (from 1099-DIV)', 'Same preferential rates as LTCG'],
        ]}
      />

      <SubHeader>2025 Long-Term Capital Gains Rates</SubHeader>
      <DataTable
        headers={['Rate', 'Single', 'MFJ / QSS', 'HOH', 'MFS']}
        rows={[
          ['0%', 'Up to $48,350', 'Up to $96,700', 'Up to $64,750', 'Up to $48,350'],
          ['15%', '$48,350 – $533,400', '$96,700 – $600,050', '$64,750 – $566,700', '$48,350 – $300,000'],
          ['20%', 'Over $533,400', 'Over $600,050', 'Over $566,700', 'Over $300,000'],
        ]}
      />
      <Note severity="info">
        The 0% rate applies when your <em>taxable income</em> (including the gain) falls within the
        threshold — not just the gain itself. High-income taxpayers may also owe the 3.8% Net
        Investment Income Tax (Form 8960) on top of the 15%/20% rate.
      </Note>

      <SubHeader>Schedule D Overview</SubHeader>
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1, lineHeight: 1.6 }}>
        Schedule D aggregates results from <strong>Form 8949</strong> (individual transactions) into
        four buckets:
      </Typography>
      <DataTable
        headers={['Schedule D Line', 'Contents']}
        rows={[
          ['Part I (short-term)', 'Net short-term gains/losses from Form 8949 + pass-throughs'],
          ['Part II (long-term)', 'Net long-term gains/losses from Form 8949 + pass-throughs'],
          ['Line 16', 'Combined net gain or (loss)'],
          ['Line 21', 'Capital loss carryover applied from prior years'],
        ]}
      />

      <SubHeader>The $3,000 Capital Loss Limit</SubHeader>
      <Rule>If your net capital losses exceed your net capital gains, you may deduct up to <strong>$3,000</strong> ($1,500 if MFS) against ordinary income on Line 7.</Rule>
      <Rule>Any excess loss is carried forward to 2026 and retains its short-term or long-term character. Use the Capital Loss Carryover Worksheet in the Schedule D instructions.</Rule>

      <SubHeader>Special Situations</SubHeader>
      <DataTable
        headers={['Situation', 'Key Rule']}
        rows={[
          ['Primary home sale (§121 exclusion)', 'Up to $250,000 ($500,000 MFJ) of gain excluded if owned and lived in 2 of last 5 years'],
          ['Wash sale rule', 'Loss disallowed if you buy the "substantially identical" security within 30 days before/after sale'],
          ['Inherited property', 'Basis stepped up to fair market value at date of death — always long-term regardless of holding period'],
          ['Gifted property', 'Basis is generally donor\'s original basis (carryover basis)'],
          ['Cryptocurrency', 'Treated as property — every sale or exchange is a taxable event reported on Form 8949'],
          ['Collectibles (art, coins)', 'Long-term gains taxed at 28% maximum rate, not 20%'],
        ]}
      />

      <SubHeader>This Estimator</SubHeader>
      <Note severity="info">
        Enter your net capital gain or (loss) from Schedule D directly on Line 7. The estimator
        applies the QDCG worksheet automatically when you have a positive Line 7 amount, computing
        the preferential LTCG rates against your taxable income. Schedule D itself is not
        independently computed here.
      </Note>
    </Box>
  ),
  'line8': () => (
    <Box>
      <SectionHeader title="Line 8 — Additional Income from Schedule 1" pdfP={32} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        Line 8 carries the total from <strong>Schedule 1, Line 10</strong> — all types of additional
        income that don't fit on the main Form 1040 lines. Common sources are listed below.
      </Typography>
      <SubHeader>Schedule 1 Part I — Additional Income (Lines 1–10)</SubHeader>
      <DataTable
        headers={['Schedule 1 Line', 'Type of Income']}
        rows={[
          ['1', 'Taxable refunds of state/local income taxes (from Schedule 1099-G)'],
          ['2a', 'Alimony received (for divorce/separation agreements executed before Jan 1, 2019)'],
          ['3', 'Business income or (loss) from Schedule C'],
          ['4', 'Other gains or (losses) from Form 4797 (sale of business property)'],
          ['5', 'Rental real estate, royalties, partnerships, S corps — Schedule E'],
          ['6', 'Farm income or (loss) — Schedule F'],
          ['7', 'Unemployment compensation (Form 1099-G)'],
          ['8', 'Other income (see detail below)'],
          ['10', 'Sum of lines 1–8 → flows to Form 1040 Line 8'],
        ]}
      />
      <SubHeader>Schedule 1 Line 8 — "Other Income" Detail</SubHeader>
      <DataTable
        headers={['Item', 'Notes']}
        rows={[
          ['Net operating loss (NOL)', 'Carryforward from prior year losses — Form 1045 or carryforward schedule'],
          ['Gambling winnings', 'Fully taxable; gambling losses deductible only as itemized deduction up to winnings'],
          ['Cancellation of debt', 'Form 1099-C; may be excludable if insolvent or in bankruptcy (Form 982)'],
          ['Foreign income (not excluded)', 'Income not excluded under §911 Foreign Earned Income Exclusion'],
          ['Taxable Health Savings Account distributions', 'HSA distributions not used for qualified medical expenses + 20% penalty'],
          ['Income from Schedule 1-A exclusions (reversed)', 'Adjustments flowing from Schedule 1-A'],
          ['Prizes and awards', 'Nobel Prize, Pulitzer, game show winnings, employee recognition awards over $1,600'],
        ]}
      />
      <Note severity="info">
        Unemployment compensation (Schedule 1 Line 7) is fully taxable for federal purposes. If
        you received it, you should have received Form 1099-G from your state unemployment agency.
      </Note>
    </Box>
  ),

  // ── AGI ──────────────────────────────────────────────────────────────────────
  'line9': () => (
    <Box>
      <SectionHeader title="Line 9 — Total Income" pdfP={32} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        Line 9 is the sum of all income lines — your <strong>gross income</strong> before any
        adjustments or deductions. It equals Lines 1z + 2b + 3b + 4b + 5b + 6b + 7 + 8.
      </Typography>
      <SubHeader>Line 9 Components</SubHeader>
      <DataTable
        headers={['Line', 'Description']}
        rows={[
          ['1z', 'Total wages (W-2 Box 1 + Lines 1b–1h)'],
          ['2b', 'Taxable interest'],
          ['3b', 'Ordinary dividends'],
          ['4b', 'Taxable IRA distributions'],
          ['5b', 'Taxable pension/annuity distributions'],
          ['6b', 'Taxable Social Security benefits'],
          ['7', 'Capital gains or losses (Schedule D)'],
          ['8', 'Additional income (Schedule 1)'],
          ['9', 'Total Income = sum of all above'],
        ]}
      />
      <Note severity="info">
        Line 9 is your gross income before any adjustments. It is <em>not</em> the same as AGI
        (Adjusted Gross Income). Many phase-outs and credit calculations use AGI (Line 11), not
        gross income. Subtract above-the-line adjustments on Line 10 to arrive at AGI.
      </Note>
    </Box>
  ),

  'line10': () => (
    <Box>
      <SectionHeader title="Line 10 — Adjustments to Income (Schedule 1, Part II)" pdfP={33} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        Line 10 carries the total from <strong>Schedule 1, Part II</strong> — "above-the-line"
        deductions that reduce your total income to arrive at AGI. These deductions are available
        whether you itemize or take the standard deduction.
      </Typography>
      <SubHeader>Schedule 1 Part II — Key Adjustments</SubHeader>
      <DataTable
        headers={['Schedule 1 Line', 'Adjustment', 'Key Limit / Note']}
        rows={[
          ['11', 'Educator expenses', 'Up to $300 ($600 MFJ if both educators)'],
          ['13', 'HSA deduction (Form 8889)', 'Up to $4,300 self-only / $8,550 family in 2025'],
          ['15', 'Deductible part of self-employment tax', '50% of SE tax from Schedule SE'],
          ['16', 'Self-employed SEP, SIMPLE, qualified plan deductions', 'Up to 25% of net SE income for SEP-IRA'],
          ['17', 'Self-employed health insurance deduction', 'Premiums paid for self, spouse, and dependents'],
          ['19', 'Alimony paid', 'Divorce/separation agreements executed before Jan 1, 2019 only'],
          ['20', 'IRA deduction', 'Up to $7,000 ($8,000 if age 50+); phase-out if covered by workplace plan'],
          ['21', 'Student loan interest deduction', 'Up to $2,500; phases out at $85,000 ($175,000 MFJ)'],
          ['22', 'Archer MSA deduction (Form 8853)', 'Rare — legacy account type'],
          ['24', 'Other adjustments', 'Jury duty pay given to employer, repayment of supplemental unemployment benefits, etc.'],
        ]}
      />
      <Note severity="tip">
        These adjustments are sometimes called "above-the-line" deductions because they appear
        above the AGI line. They are more valuable than itemized deductions because they reduce
        your AGI, which in turn affects phase-outs for many other credits and deductions.
      </Note>
    </Box>
  ),

  'line11': () => (
    <Box>
      <SectionHeader title="Line 11 — Adjusted Gross Income (AGI)" pdfP={33} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        <strong>Adjusted Gross Income (AGI)</strong> = Line 9 (Total Income) − Line 10 (Adjustments).
        AGI is one of the most important numbers on your return — it is the basis for dozens of
        phase-outs, limitations, and eligibility thresholds.
      </Typography>
      <SubHeader>Why AGI Matters</SubHeader>
      <DataTable
        headers={['Credit / Deduction', 'AGI Role']}
        rows={[
          ['Child Tax Credit', 'Phase-out begins at $200k (single) / $400k (MFJ)'],
          ['Earned Income Credit', 'Phase-out based on earned income and AGI'],
          ['IRA deduction', 'Phase-out based on MAGI (≈ AGI) if covered by workplace plan'],
          ['Student loan interest', 'Phase-out at $85k–$100k (single) / $175k–$205k (MFJ)'],
          ['Medical expense deduction (Schedule A)', 'Only expenses exceeding 7.5% of AGI are deductible'],
          ['Casualty / theft losses (Schedule A)', 'Only losses exceeding 10% of AGI are deductible'],
          ['Charitable contributions (Schedule A)', 'Cash gifts deductible up to 60% of AGI'],
          ['Passive activity loss limitation', 'Rental real estate phase-out $100k–$150k AGI'],
          ['Net Investment Income Tax', 'Applies if MAGI exceeds $200k (single) / $250k (MFJ)'],
        ]}
      />
      <Note severity="info">
        <strong>MAGI (Modified AGI)</strong> is AGI with certain deductions added back (e.g., IRA
        deduction, student loan interest, foreign income exclusion). Different rules use different
        MAGI definitions — always check the specific form instructions for what gets added back.
      </Note>
    </Box>
  ),

  // ── Tax and Credits ──────────────────────────────────────────────────────────
  'line12': () => (
    <Box>
      <SectionHeader title="Lines 12a–12e — Standard or Itemized Deduction" pdfP={33}
        subtitle="The deduction that reduces your AGI to arrive at taxable income. You take the larger of the standard deduction or your total itemized deductions." />

      <SubHeader>2025 Standard Deduction Amounts</SubHeader>
      <DataTable
        headers={['Filing Status', 'Base Amount']}
        rows={[
          ['Single',                     '$15,750'],
          ['Married Filing Jointly',     '$31,500'],
          ['Married Filing Separately',  '$15,750'],
          ['Head of Household',          '$23,625'],
          ['Qualifying Surviving Spouse','$31,500'],
        ]}
      />

      <SubHeader>Additional Standard Deduction — Age or Blindness (Line 12d)</SubHeader>
      <Note severity="info">
        An extra deduction is added for each qualifying condition: born before January 2, 1961
        (age 65+) <em>or</em> legally blind. Each condition counts separately.
      </Note>
      <DataTable
        headers={['Filing Status', 'Amount per Condition', 'Max Conditions']}
        rows={[
          ['Single / Head of Household',         '$2,000', '2 (you: age + blindness)'],
          ['MFJ / MFS / QSS',                    '$1,600', '4 (you + spouse, age + blindness each)'],
        ]}
      />
      <Rule>
        Example — MFJ, both spouses 65+ and one is blind: base $31,500 + (3 × $1,600) = $36,300.
      </Rule>

      <SubHeader>Line 12a — If Someone Can Claim You as a Dependent</SubHeader>
      <Note severity="warn">
        Your standard deduction is limited. Use the Dependent Standard Deduction Worksheet.
        The result is the <strong>greater of $1,350</strong> or your earned income plus $450,
        but never more than the regular standard deduction for your filing status.
      </Note>

      <SubHeader>Line 12b — Spouse Itemizes on a Separate Return</SubHeader>
      <Rule>
        If your spouse itemizes deductions on a separate return (MFS), your standard deduction
        is <strong>$0</strong> — you must also itemize.
      </Rule>

      <SubHeader>Line 12c — Dual-Status Alien</SubHeader>
      <Rule>
        If you were a dual-status alien during the year, your standard deduction is $0.
        You must itemize deductions.
      </Rule>

      <SubHeader>Itemized Deductions (Schedule A) — When to Itemize</SubHeader>
      <Typography sx={{ fontSize: '0.80rem', color: '#333', mb: 1, lineHeight: 1.6 }}>
        Itemize if your total Schedule A deductions exceed your standard deduction.
        Common itemized deductions include:
      </Typography>
      <DataTable
        headers={['Deduction', 'Limit / Notes']}
        rows={[
          ['Mortgage interest (Form 1098)',           'Loans up to $750,000 (loans before 12/16/2017: $1M)'],
          ['State & local taxes — SALT (income/sales + property)', 'Capped at $10,000 total ($5,000 MFS)'],
          ['Charitable contributions (cash)',         'Generally up to 60% of AGI; 30% for appreciated property'],
          ['Medical & dental expenses',               'Only the amount exceeding 7.5% of AGI'],
          ['Casualty/theft losses',                   'Federally declared disaster areas only'],
          ['Investment interest expense',             'Limited to net investment income'],
        ]}
      />
      <Note severity="tip">
        The SALT deduction cap ($10,000) frequently makes the standard deduction more beneficial
        for taxpayers in high-tax states. Run both calculations before deciding.
      </Note>

      <SubHeader>Line 12e — Total Deduction (enters Line 14 calculation)</SubHeader>
      <Rule>
        Line 12e is the larger of your standard deduction (lines 12a–12d) or your itemized
        deductions from Schedule A. This flows into Line 14 along with any QBI deduction (Line 13).
      </Rule>
    </Box>
  ),
  'line13': () => (
    <Box>
      <SectionHeader title="Line 13 — Qualified Business Income Deduction (§199A)" pdfP={35} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        The <strong>Qualified Business Income (QBI) deduction</strong> allows eligible self-employed
        individuals and pass-through business owners to deduct up to <strong>20% of qualified
        business income</strong>. Use Form 8995 (simple) or Form 8995-A (complex situations).
      </Typography>
      <SubHeader>Basic Calculation (Form 8995)</SubHeader>
      <Rule>Deduction = 20% × QBI from each qualified trade or business.</Rule>
      <Rule>The deduction is limited to the lesser of: (a) 20% of QBI, or (b) 20% of (taxable income − net capital gains).</Rule>
      <Rule>Total QBI deduction cannot exceed 20% of taxable income minus net capital gains.</Rule>
      <SubHeader>Income Thresholds &amp; W-2 Wage Limits (2025)</SubHeader>
      <DataTable
        headers={['Scenario', 'Single', 'MFJ']}
        rows={[
          ['Below threshold — simple 20% deduction', 'Under $197,300', 'Under $394,600'],
          ['Above threshold — W-2 wage / property limits apply', 'Over $247,300', 'Over $444,600'],
          ['Phase-in range', '$197,300 – $247,300', '$394,600 – $444,600'],
        ]}
      />
      <SubHeader>Specified Service Trade or Business (SSTB)</SubHeader>
      <Rule>If your business is an SSTB (law, accounting, health, consulting, financial services, athletics, performing arts, brokerage), the QBI deduction phases out completely for high-income taxpayers once you exceed the top threshold.</Rule>
      <Note severity="info">
        Most sole proprietors with income below the threshold can simply claim 20% of net Schedule C
        profit on Form 8995 without the complex wage limitations. Report the result on Line 13.
      </Note>
    </Box>
  ),

  'line15': () => (
    <Box>
      <SectionHeader title="Line 15 — Taxable Income" pdfP={35} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        <strong>Taxable income</strong> is the amount on which your federal income tax is actually
        computed. It equals AGI (Line 11) minus your total deductions (Line 14).
      </Typography>
      <SubHeader>Formula</SubHeader>
      <Rule>Line 14 = <strong>greater of</strong>: (a) standard deduction (Line 12), or (b) itemized deductions (Schedule A) + QBI deduction (Line 13).</Rule>
      <Rule>Line 15 = Line 11 (AGI) − Line 14. If the result is negative, taxable income is zero (you cannot have negative taxable income).</Rule>
      <SubHeader>2025 Standard Deductions</SubHeader>
      <DataTable
        headers={['Filing Status', 'Standard Deduction']}
        rows={[
          ['Single', '$15,750'],
          ['Married Filing Jointly', '$31,500'],
          ['Married Filing Separately', '$15,750'],
          ['Head of Household', '$23,625'],
          ['Qualifying Surviving Spouse', '$31,500'],
        ]}
      />
      <Note severity="tip">
        About 90% of filers take the standard deduction because it exceeds their itemized deductions.
        You benefit from itemizing only if your deductible mortgage interest + state/local taxes
        (capped at $10,000) + charitable contributions + medical expenses over 7.5% AGI exceeds
        your standard deduction.
      </Note>
      <SubHeader>Minimum Taxable Income for Dependents</SubHeader>
      <Rule>If you can be claimed as a dependent, your standard deduction is limited to the <strong>greater of</strong>: $1,350, or earned income + $450 (but not more than the regular standard deduction).</Rule>
    </Box>
  ),
  'line16': () => (
    <Box>
      <SectionHeader title="Line 16 — Tax Computation" pdfP={35}
        subtitle="Your income tax before credits. Computed from the Tax Table (income under $100,000) or Tax Rate Schedules (income $100,000 and over), or the Qualified Dividends & Capital Gain Tax Worksheet if applicable." />

      <SubHeader>2025 Tax Brackets — Single</SubHeader>
      <DataTable
        headers={['Rate', 'Taxable Income', 'Tax Owed']}
        rows={[
          ['10%', '$0 – $11,925',           '10% of taxable income'],
          ['12%', '$11,926 – $48,475',      '$1,192.50 + 12% of amount over $11,925'],
          ['22%', '$48,476 – $103,350',     '$5,578.50 + 22% of amount over $48,475'],
          ['24%', '$103,351 – $197,300',    '$17,651.00 + 24% of amount over $103,350'],
          ['32%', '$197,301 – $250,525',    '$40,199.00 + 32% of amount over $197,300'],
          ['35%', '$250,526 – $626,350',    '$57,231.00 + 35% of amount over $250,525'],
          ['37%', 'Over $626,350',          '$188,769.75 + 37% of amount over $626,350'],
        ]}
      />

      <SubHeader>2025 Tax Brackets — Married Filing Jointly / Qualifying Surviving Spouse</SubHeader>
      <DataTable
        headers={['Rate', 'Taxable Income', 'Tax Owed']}
        rows={[
          ['10%', '$0 – $23,850',           '10% of taxable income'],
          ['12%', '$23,851 – $96,950',      '$2,385.00 + 12% of amount over $23,850'],
          ['22%', '$96,951 – $206,700',     '$11,157.00 + 22% of amount over $96,950'],
          ['24%', '$206,701 – $394,600',    '$35,302.00 + 24% of amount over $206,700'],
          ['32%', '$394,601 – $501,050',    '$80,398.00 + 32% of amount over $394,600'],
          ['35%', '$501,051 – $751,600',    '$114,462.00 + 35% of amount over $501,050'],
          ['37%', 'Over $751,600',          '$202,154.50 + 37% of amount over $751,600'],
        ]}
      />

      <SubHeader>2025 Tax Brackets — Head of Household</SubHeader>
      <DataTable
        headers={['Rate', 'Taxable Income', 'Tax Owed']}
        rows={[
          ['10%', '$0 – $17,000',           '10% of taxable income'],
          ['12%', '$17,001 – $64,750',      '$1,700.00 + 12% of amount over $17,000'],
          ['22%', '$64,751 – $103,350',     '$7,430.00 + 22% of amount over $64,750'],
          ['24%', '$103,351 – $197,300',    '$15,922.00 + 24% of amount over $103,350'],
          ['32%', '$197,301 – $250,500',    '$38,470.00 + 32% of amount over $197,300'],
          ['35%', '$250,501 – $626,350',    '$55,494.00 + 35% of amount over $250,500'],
          ['37%', 'Over $626,350',          '$187,031.50 + 37% of amount over $626,350'],
        ]}
      />

      <SubHeader>2025 Tax Brackets — Married Filing Separately</SubHeader>
      <DataTable
        headers={['Rate', 'Taxable Income']}
        rows={[
          ['10%', '$0 – $11,925'],
          ['12%', '$11,926 – $48,475'],
          ['22%', '$48,476 – $103,350'],
          ['24%', '$103,351 – $197,300'],
          ['32%', '$197,301 – $250,525'],
          ['35%', '$250,526 – $375,800'],
          ['37%', 'Over $375,800'],
        ]}
      />
      <Rule>MFS brackets are the same as Single through the 32% rate, then diverge at 35% and 37%.</Rule>

      <SubHeader>Qualified Dividends & Long-Term Capital Gains Rates</SubHeader>
      <Note severity="tip">
        If you have qualified dividends (Line 3a) or a net long-term capital gain (Line 7),
        the IRS requires you to use the <strong>Qualified Dividends and Capital Gain Tax Worksheet</strong>
        instead of the Tax Table. Preferential income is taxed at 0%, 15%, or 20% — not at
        ordinary income rates.
      </Note>
      <DataTable
        headers={['Rate', 'Single', 'MFJ / QSS', 'HOH', 'MFS']}
        rows={[
          ['0%',  'Up to $48,350',  'Up to $96,700',  'Up to $64,750',  'Up to $48,350'],
          ['15%', '$48,351 – $533,400', '$96,701 – $600,050', '$64,751 – $566,700', '$48,351 – $300,000'],
          ['20%', 'Over $533,400',  'Over $600,050',  'Over $566,700',  'Over $300,000'],
        ]}
      />
      <Rule>
        The 0% rate applies to qualified dividends and long-term gains that fall within the
        10% or 12% ordinary income bracket. No action is required — this worksheet handles the
        allocation automatically.
      </Rule>

      <SubHeader>How This Calculator Computes Line 16</SubHeader>
      <Note severity="info">
        When Line 3a (qualified dividends) or a positive Line 7 (capital gains) is entered,
        the calculator automatically applies the Qualified Dividends &amp; Capital Gain Tax
        Worksheet logic. Otherwise it applies the standard marginal bracket computation.
        The Tax Table (used for income under $100,000) rounds to the nearest $50 increment —
        results may differ by a few dollars from the table.
      </Note>
    </Box>
  ),
  'line17': () => (
    <Box>
      <SectionHeader title="Line 17 — Alternative Minimum Tax (AMT)" pdfP={36} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        The <strong>Alternative Minimum Tax</strong> is a parallel tax system designed to ensure
        high-income taxpayers pay at least a minimum amount of tax, regardless of deductions. You
        pay the <em>higher</em> of your regular income tax or your AMT. Compute it on <strong>Form 6251</strong>.
      </Typography>
      <SubHeader>2025 AMT Exemptions</SubHeader>
      <DataTable
        headers={['Filing Status', 'AMT Exemption', 'Phase-Out Begins At', 'Phase-Out Complete At']}
        rows={[
          ['Single / HOH', '$88,100', '$626,350', '$978,750'],
          ['Married Filing Jointly / QSS', '$137,000', '$1,252,700', '$1,800,700'],
          ['Married Filing Separately', '$68,500', '$626,350', '$900,350'],
        ]}
      />
      <SubHeader>AMT Rates</SubHeader>
      <DataTable
        headers={['AMT Income', 'Rate']}
        rows={[
          ['Up to $232,600 ($116,300 MFS)', '26%'],
          ['Over $232,600 ($116,300 MFS)', '28%'],
        ]}
      />
      <SubHeader>Common AMT Triggers</SubHeader>
      <Rule>Large <strong>Incentive Stock Option (ISO)</strong> exercises — the spread at exercise is an AMT preference item.</Rule>
      <Rule>High state and local tax deductions (no SALT deduction allowed for AMT).</Rule>
      <Rule>Accelerated depreciation on business property (MACRS vs. AMT straight-line).</Rule>
      <Rule>Tax-exempt interest from certain private activity bonds.</Rule>
      <Rule>Large miscellaneous itemized deductions (though most were eliminated by TCJA 2017).</Rule>
      <Note severity="info">
        Most middle-income taxpayers are <strong>not</strong> subject to AMT. The IRS has an AMT
        Assistant tool at IRS.gov to help you determine if you need to file Form 6251. If your
        regular tax exceeds the tentative minimum tax computed on Form 6251, your AMT is zero.
      </Note>
    </Box>
  ),
  'line19':  () => (
    <Box>
      <SectionHeader title="Line 19 — Child Tax Credit / Credit for Other Dependents" pdfP={37} badge="Non-refundable" />

      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        Line 19 is the <strong>non-refundable</strong> portion of the Child Tax Credit (CTC) and the
        Credit for Other Dependents (ODC). It directly reduces your tax dollar-for-dollar, but cannot
        reduce your tax below zero. Any unused CTC may convert to the refundable Additional Child Tax
        Credit on Line 28.
      </Typography>

      <SubHeader>Child Tax Credit — $2,200 per qualifying child (2025)</SubHeader>
      <Rule>A <strong>qualifying child</strong> must be under age 17 at December 31, 2025, must have a valid SSN, and must pass the dependency tests (relationship, residency, support, joint return).</Rule>
      <Rule>The maximum credit is <strong>$2,200 per qualifying child</strong> for tax year 2025.</Rule>
      <Rule>The CTC is non-refundable on Line 19. The refundable portion (up to $1,700 per child) flows to Line 28 via Schedule 8812.</Rule>

      <SubHeader>Phase-Out Thresholds</SubHeader>
      <DataTable
        headers={['Filing Status', 'Phase-Out Begins at AGI', 'Phase-Out Rate']}
        rows={[
          ['Single / HOH / MFS', '$200,000', '$50 per $1,000 over threshold'],
          ['Married Filing Jointly', '$400,000', '$50 per $1,000 over threshold'],
          ['Qualifying Surviving Spouse', '$400,000', '$50 per $1,000 over threshold'],
        ]}
      />
      <Note severity="info">
        <strong>How the phase-out works:</strong> Take your AGI minus the threshold, round up to the
        nearest $1,000, and multiply by $50. Subtract that amount from your maximum credit. Example:
        Single filer, 2 children, AGI $215,500 → excess = $15,500 → rounds up to $16,000 → reduction
        = $800 → credit = ($2,200 × 2) − $800 = <strong>$3,600</strong>.
      </Note>

      <SubHeader>Credit for Other Dependents (ODC) — $500</SubHeader>
      <Rule>A <strong>$500 non-refundable</strong> credit applies per qualifying dependent who does <em>not</em> qualify for the CTC — for example, a dependent child age 17+, a dependent parent, or another qualifying relative.</Rule>
      <Rule>ODC is subject to the same AGI phase-out as the CTC (combined with CTC for the threshold calculation).</Rule>
      <Note severity="tip">
        The ODC is not refundable and has no Schedule 8812 equivalent. It simply reduces tax to zero
        and stops.
      </Note>

      <SubHeader>Schedule 8812 — Credits for Qualifying Children and Other Dependents</SubHeader>
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1, lineHeight: 1.6 }}>
        Schedule 8812 is required whenever you claim the CTC, ODC, or Additional CTC. It performs
        the phase-out calculation and determines how much credit is non-refundable (Line 19) vs.
        refundable (Line 28). The schedule is automatically attached when you complete the child and
        dependent information.
      </Typography>
      <DataTable
        headers={['Schedule 8812 Part', 'Purpose']}
        rows={[
          ['Part I', 'Compute net CTC + ODC after phase-out → feeds Form 1040 Line 19'],
          ['Part II-A / II-B', 'Determine eligibility for the refundable Additional CTC'],
          ['Part II-C', 'Compute ACTC = 15% of earned income over $2,500 (capped at $1,700/child)'],
          ['Part III', 'Special rules for filers with 3+ qualifying children'],
        ]}
      />

      <SubHeader>This Estimator</SubHeader>
      <Note severity="info">
        The estimator auto-computes Lines 19 and 28 when you enter your number of qualifying
        children. It applies the AGI phase-out and the $1,700 per-child ACTC cap automatically.
        You can also enter the credit manually if your situation differs (e.g., you have an ODC-only
        dependent or your Schedule 8812 produces a different result).
      </Note>
    </Box>
  ),
  'line24': () => (
    <Box>
      <SectionHeader title="Lines 20–24 — Other Credits &amp; Total Tax" pdfP={38} />
      <SubHeader>Line 20 — Other Credits from Schedule 3</SubHeader>
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1, lineHeight: 1.6 }}>
        Line 20 carries the total non-refundable credits from <strong>Schedule 3, Part I</strong>:
      </Typography>
      <DataTable
        headers={['Schedule 3 Line', 'Credit']}
        rows={[
          ['1', 'Foreign Tax Credit (Form 1116)'],
          ['2', 'Child and Dependent Care Credit (Form 2441)'],
          ['3', 'Education Credits (Form 8863) — AOTC non-refundable portion + LLC'],
          ['4', 'Retirement Savings Contributions (Saver\'s) Credit (Form 8880)'],
          ['5', 'Residential Clean Energy Credit (Form 5695, Part I)'],
          ['6', 'Energy Efficient Home Improvement Credit (Form 5695, Part II)'],
          ['7', 'Other non-refundable credits (Form 8801, 8839, etc.)'],
        ]}
      />
      <SubHeader>Lines 21–24 — Building to Total Tax</SubHeader>
      <DataTable
        headers={['Line', 'Description']}
        rows={[
          ['21', 'Total non-refundable credits (Line 19 + Line 20)'],
          ['22', 'Line 17 (income tax) − Line 21 (credits); cannot go below zero'],
          ['23', 'Other taxes from Schedule 2, Part II (self-employment tax, household employee taxes, additional Medicare, NIIT, recapture taxes, etc.)'],
          ['24', 'Total Tax = Line 22 + Line 23'],
        ]}
      />
      <Note severity="info">
        <strong>Line 24 (Total Tax)</strong> is your total federal tax liability for 2025. Compare
        it to Line 33 (Total Payments) to determine your refund (Line 34) or balance due (Line 37).
      </Note>
    </Box>
  ),

  // ── Payments ─────────────────────────────────────────────────────────────────
  'line25': () => (
    <Box>
      <SectionHeader title="Line 25 — Federal Income Tax Withheld" pdfP={40} />
      <Rule><strong>Line 25a</strong> — W-2 Box 2 federal income tax withheld, summed across all your W-2 forms.</Rule>
      <Rule><strong>Line 25b</strong> — Federal tax withheld shown on Form 1099 (1099-INT, 1099-DIV, 1099-R, 1099-NEC, 1099-MISC, SSA-1099, etc.). Add all Box 4 federal withholding amounts from all 1099s.</Rule>
      <Rule><strong>Line 25c</strong> — Other federal tax withheld (Form 1042-S, Schedule K-1 backup withholding, etc.).</Rule>
      <Rule><strong>Line 25d</strong> = 25a + 25b + 25c.</Rule>
      <SubHeader>Checking Your Withholding</SubHeader>
      <DataTable
        headers={['Form', 'Box for Federal Withholding']}
        rows={[
          ['W-2 (wages)', 'Box 2'],
          ['1099-INT (interest)', 'Box 4'],
          ['1099-DIV (dividends)', 'Box 4'],
          ['1099-R (retirement)', 'Box 4'],
          ['1099-NEC (contractor pay)', 'Box 4'],
          ['SSA-1099 (Social Security)', 'Box 6'],
          ['1099-G (unemployment)', 'Box 4'],
        ]}
      />
      <Note severity="warn">
        Backup withholding at 24% may apply if you failed to provide your correct TIN to a payer
        or if the IRS notified a payer to withhold. Check all 1099s you receive — any withholding
        shown in Box 4 is a credit on your return.
      </Note>
    </Box>
  ),

  'line26': () => (
    <Box>
      <SectionHeader title="Line 26 — Estimated Tax Payments and Amount Applied from Prior Return" pdfP={41} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        Line 26 includes quarterly estimated tax payments you made during 2025 on Form 1040-ES,
        plus any 2024 overpayment you elected to apply toward your 2025 tax.
      </Typography>
      <SubHeader>2025 Estimated Tax Due Dates</SubHeader>
      <DataTable
        headers={['Payment', 'Due Date', 'Covers Income From']}
        rows={[
          ['Q1 2025', 'April 15, 2025', 'January 1 – March 31, 2025'],
          ['Q2 2025', 'June 16, 2025', 'April 1 – May 31, 2025'],
          ['Q3 2025', 'September 15, 2025', 'June 1 – August 31, 2025'],
          ['Q4 2025', 'January 15, 2026', 'September 1 – December 31, 2025'],
        ]}
      />
      <Rule>Enter the <strong>total</strong> of all four estimated payments actually made, plus any 2024 refund you applied to 2025.</Rule>
      <SubHeader>Who Must Pay Estimated Tax?</SubHeader>
      <Rule>You generally must pay estimated tax if you expect to owe at least <strong>$1,000</strong> after subtracting withholding and credits.</Rule>
      <Rule>Self-employed individuals, investors with large capital gains, and retirees taking IRA distributions commonly need to make estimated payments.</Rule>
      <SubHeader>Safe Harbor — Avoid the Underpayment Penalty</SubHeader>
      <DataTable
        headers={['Method', 'Requirement']}
        rows={[
          ['90% of 2025 tax', 'Pay at least 90% of the current year\'s total tax'],
          ['100% of 2024 tax', 'Pay at least 100% of last year\'s tax (use your 2024 Line 24)'],
          ['110% of 2024 tax', 'If 2024 AGI exceeded $150,000 ($75,000 MFS), pay 110% of 2024 tax'],
        ]}
      />
    </Box>
  ),
  'line27':  () => (
    <Box>
      <SectionHeader title="Lines 27a–27c — Earned Income Credit (EIC)" pdfP={41} badge="Refundable" />

      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        The <strong>Earned Income Credit (EIC)</strong> is a refundable credit for workers with low
        to moderate earned income. It can reduce your tax below zero and generate a refund even if
        you owe no tax. The credit amount depends on your filing status, number of qualifying
        children, and earned income / AGI.
      </Typography>

      <SubHeader>2025 Maximum EIC Amounts</SubHeader>
      <DataTable
        headers={['Qualifying Children', 'Maximum EIC (2025)', 'Earned Income for Max Credit']}
        rows={[
          ['0 (no children)', '$649', '~$8,490'],
          ['1 child', '$4,328', '~$12,730'],
          ['2 children', '$7,152', '~$17,960'],
          ['3 or more children', '$8,046', '~$17,960'],
        ]}
      />

      <SubHeader>Income Limits — Credit Phases Out Completely At:</SubHeader>
      <DataTable
        headers={['Children', 'Single / HOH / Widower', 'Married Filing Jointly']}
        rows={[
          ['0', '$18,591', '$25,511'],
          ['1', '$49,084', '$56,004'],
          ['2', '$55,768', '$62,688'],
          ['3+', '$59,899', '$66,819'],
        ]}
      />
      <Note severity="warn">
        <strong>Investment income limit:</strong> You cannot claim the EIC if your investment income
        (interest, dividends, net capital gains, net passive income) exceeds <strong>$11,950</strong> for 2025.
      </Note>

      <SubHeader>Basic Eligibility Rules</SubHeader>
      <Rule>You (and your spouse if MFJ) must have a valid SSN that allows you to work.</Rule>
      <Rule>You must have <strong>earned income</strong> — wages, salary, tips, net self-employment income, or certain disability pay. Retirement, Social Security, and investment income do not count.</Rule>
      <Rule>You cannot file as Married Filing Separately.</Rule>
      <Rule>You cannot be claimed as a dependent on someone else's return.</Rule>
      <Rule>If you have no qualifying children, you must be age 25–64 at year-end (or your spouse must be).</Rule>
      <Rule>You cannot file Form 2555 (Foreign Earned Income Exclusion).</Rule>

      <SubHeader>Qualifying Child for EIC</SubHeader>
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1, lineHeight: 1.6 }}>
        An EIC qualifying child must meet <em>all four</em> of these tests:
      </Typography>
      <DataTable
        headers={['Test', 'Requirement']}
        rows={[
          ['Relationship', 'Son, daughter, stepchild, foster child, sibling, or descendant thereof'],
          ['Age', 'Under 19, or under 24 if full-time student, or any age if permanently disabled'],
          ['Residency', 'Lived with you in the U.S. for more than half of 2025'],
          ['Joint Return', 'Child did not file a joint return with a spouse (unless only to claim a refund)'],
        ]}
      />

      <SubHeader>Lines 27a, 27b, 27c</SubHeader>
      <DataTable
        headers={['Line', 'Purpose']}
        rows={[
          ['27a', 'EIC from the EIC Table or Schedule EIC worksheet'],
          ['27b', 'Nontaxable combat pay election — you may elect to include combat pay in earned income to increase the credit'],
          ['27c', 'Prior-year (2024) earned income election — you can use 2024 earned income if it was higher than 2025, applicable only if 2025 earned income dropped due to COVID or other disaster (check instructions for current applicability)'],
        ]}
      />

      <SubHeader>This Estimator</SubHeader>
      <Note severity="info">
        The estimator auto-computes Line 27a using the 2025 EIC tables when you enter your number
        of qualifying children and earned income. Investment income is checked against the $11,950
        limit. Lines 27b and 27c are manual-entry fields for special elections.
      </Note>
    </Box>
  ),
  'line28':  () => (
    <Box>
      <SectionHeader title="Line 28 — Additional Child Tax Credit (ACTC)" pdfP={43} badge="Refundable" />

      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        The <strong>Additional Child Tax Credit</strong> is the refundable portion of the Child Tax
        Credit. If your non-refundable CTC on Line 19 exceeds your tax liability, the leftover
        credit — up to $1,700 per qualifying child — can be refunded to you through Line 28.
      </Typography>

      <SubHeader>Key Figures for 2025</SubHeader>
      <DataTable
        headers={['Parameter', 'Amount']}
        rows={[
          ['ACTC cap per qualifying child', '$1,700'],
          ['Earned income threshold', '$2,500 (credit = 15% of earned income above this)'],
          ['Maximum ACTC (2 children)', '$3,400'],
          ['Maximum ACTC (3 children)', '$5,100'],
        ]}
      />

      <SubHeader>How the ACTC Is Computed</SubHeader>
      <Rule>
        ACTC = <strong>15% × (earned income − $2,500)</strong>, but no more than $1,700 per qualifying child.
      </Rule>
      <Note severity="info">
        <strong>Example:</strong> 2 qualifying children, earned income $30,000. Excess = $27,500 ×
        15% = $4,125. Cap = 2 × $1,700 = $3,400. ACTC = <strong>$3,400</strong>.
      </Note>
      <Rule>Families with 3 or more qualifying children may use an alternative method based on Social Security taxes paid if it produces a larger credit. Schedule 8812 Part III handles this calculation.</Rule>

      <SubHeader>Schedule 8812 — Required</SubHeader>
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1, lineHeight: 1.6 }}>
        You must complete <strong>Schedule 8812</strong> to claim the ACTC. The schedule flows as follows:
      </Typography>
      <DataTable
        headers={['Part', 'Determines']}
        rows={[
          ['Part I', 'Non-refundable CTC / ODC (flows to Line 19)'],
          ['Part II-A', 'Whether you qualify for refundable ACTC'],
          ['Part II-B / II-C', 'ACTC = 15% of earned income over $2,500, capped at $1,700/child'],
          ['Part III', 'Alternative ACTC based on SS/Medicare taxes (3+ children only)'],
        ]}
      />

      <SubHeader>Eligibility Restrictions</SubHeader>
      <Rule>Only qualifying children with a valid SSN are eligible. Children with an ITIN do not generate ACTC (they may qualify for the $500 ODC instead).</Rule>
      <Rule>You cannot claim ACTC if you file Form 2555 (Foreign Earned Income Exclusion).</Rule>
      <Rule>The ACTC is subject to the same AGI phase-out as the CTC — credits are reduced at $200,000 (single) or $400,000 (MFJ) before computing the refundable portion.</Rule>

      <SubHeader>This Estimator</SubHeader>
      <Note severity="info">
        The estimator auto-computes Line 28 using the 15%-of-earned-income formula with the $1,700
        per-child cap. Ensure you have entered your earned income (wages, self-employment) and number
        of qualifying children. The non-refundable portion appears on Line 19; the refundable balance
        appears here on Line 28.
      </Note>
    </Box>
  ),
  'line29': () => (
    <Box>
      <SectionHeader title="Line 29 — American Opportunity Credit (AOC) — Refundable Portion" pdfP={43} badge="Partially Refundable" />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        The <strong>American Opportunity Credit</strong> is worth up to <strong>$2,500 per eligible
        student</strong> per year for the first four years of post-secondary education. Up to
        <strong> 40% ($1,000) is refundable</strong> — that portion appears on Line 29. The
        remaining 60% ($1,500) is non-refundable and flows through Schedule 3 to Line 20.
        Compute on <strong>Form 8863</strong>.
      </Typography>
      <SubHeader>AOC Key Facts</SubHeader>
      <DataTable
        headers={['Parameter', 'Amount / Rule']}
        rows={[
          ['Maximum credit per student', '$2,500 (100% of first $2,000 + 25% of next $2,000)'],
          ['Refundable portion', '40% of credit, up to $1,000'],
          ['Non-refundable portion', '60% of credit, up to $1,500 (Schedule 3)'],
          ['Years available', 'First 4 years of post-secondary education only'],
          ['Enrollment requirement', 'At least half-time in a degree or credential program'],
          ['Qualified expenses', 'Tuition, fees, and required course materials (books, supplies, equipment)'],
        ]}
      />
      <SubHeader>AGI Phase-Out</SubHeader>
      <DataTable
        headers={['Filing Status', 'Phase-Out Range']}
        rows={[
          ['Single / HOH / MFS', '$80,000 – $90,000 MAGI'],
          ['Married Filing Jointly', '$160,000 – $180,000 MAGI'],
        ]}
      />
      <Note severity="warn">
        The AOC cannot be claimed if the student has already completed 4 years of higher education,
        has been convicted of a felony drug offense, or does not have a Form 1098-T from the
        institution (required for most claims). It also cannot be claimed for graduate school —
        use the Lifetime Learning Credit (Schedule 3) instead.
      </Note>
      <SubHeader>Lifetime Learning Credit (LLC) — Non-Refundable</SubHeader>
      <Rule>The LLC is up to <strong>$2,000 per return</strong> (20% of up to $10,000 in qualified tuition and fees) for any year of post-secondary education, graduate school, or professional development. It is entirely non-refundable and flows through Schedule 3, Line 3. Phase-out: $80k–$90k (single) / $160k–$180k (MFJ).</Rule>
    </Box>
  ),

  // ── Refund / Owed ────────────────────────────────────────────────────────────
  'line34': () => (
    <Box>
      <SectionHeader title="Lines 34–36 — Overpayment and Refund" pdfP={44} />
      <Rule><strong>Line 34</strong> — Overpayment = Line 33 (Total Payments) − Line 24 (Total Tax). If positive, you overpaid.</Rule>
      <Rule><strong>Line 35a</strong> — Amount of Line 34 you want <em>refunded to you</em>.</Rule>
      <Rule><strong>Line 36</strong> — Amount of Line 34 you want <em>applied to your 2026 estimated tax</em>.</Rule>
      <Rule>Lines 35a + 36 must equal Line 34.</Rule>
      <SubHeader>Direct Deposit (Lines 35b–35d)</SubHeader>
      <DataTable
        headers={['Line', 'Enter']}
        rows={[
          ['35b', 'Routing number (9 digits — check the bottom of your check)'],
          ['35c', 'Type: checking or savings'],
          ['35d', 'Account number'],
        ]}
      />
      <Note severity="tip">
        Direct deposit is the fastest way to receive your refund — typically within 21 days of
        e-filing. You can split your refund among up to 3 accounts using Form 8888.
      </Note>
      <Note severity="warn">
        Double-check routing and account numbers. The IRS cannot reverse a deposit sent to a
        wrong account. If the bank rejects the deposit, the IRS will mail a paper check.
      </Note>
    </Box>
  ),

  'line37': () => (
    <Box>
      <SectionHeader title="Line 37 — Amount You Owe" pdfP={45} />
      <Rule><strong>Line 37</strong> — Balance due = Line 24 (Total Tax) − Line 33 (Total Payments). If positive, you owe this amount.</Rule>
      <Rule>Add Line 38 (estimated tax penalty) to get the total amount to pay.</Rule>
      <SubHeader>Payment Options</SubHeader>
      <DataTable
        headers={['Method', 'Notes']}
        rows={[
          ['IRS Direct Pay', 'Free, direct bank debit at IRS.gov/payments — no registration required'],
          ['EFTPS (Electronic Federal Tax Payment System)', 'Free, schedule payments up to 1 year in advance'],
          ['Credit / debit card', 'Accepted through third-party processors — convenience fee applies (1.85%–1.98%)'],
          ['Check / money order', 'Payable to "United States Treasury" — include SSN and "2025 Form 1040" on memo'],
          ['Installment agreement', 'Apply online at IRS.gov/OPA if you can\'t pay in full — interest and penalties continue to accrue'],
        ]}
      />
      <Note severity="warn">
        Pay by <strong>April 15, 2026</strong> even if you file an extension. The failure-to-pay
        penalty is 0.5% per month on the unpaid balance (max 25%). Interest also accrues at the
        federal short-term rate + 3 percentage points.
      </Note>
    </Box>
  ),

  'line38': () => (
    <Box>
      <SectionHeader title="Line 38 — Estimated Tax Penalty" pdfP={46} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        If you did not have enough tax withheld or did not pay sufficient estimated tax during 2025,
        you may owe an <strong>underpayment penalty</strong> computed on <strong>Form 2210</strong>.
        Enter the penalty on Line 38. The IRS will typically compute it for you if you leave Line 38
        blank, but you can use Form 2210 to check or reduce the amount.
      </Typography>
      <SubHeader>When the Penalty Applies</SubHeader>
      <Rule>You owe a penalty if your 2025 withholding + estimated payments total less than the smaller of: (a) 90% of your 2025 tax, or (b) 100% of your 2024 tax (110% if 2024 AGI exceeded $150,000).</Rule>
      <SubHeader>How the Penalty Is Computed</SubHeader>
      <Rule>The penalty is computed on the <em>underpaid amount</em> × the IRS underpayment rate (federal short-term rate + 3%) × the number of days underpaid.</Rule>
      <Rule>It is calculated quarterly — an underpayment in Q1 accrues more penalty than one in Q4.</Rule>
      <SubHeader>When You Can Waive or Reduce the Penalty</SubHeader>
      <DataTable
        headers={['Waiver Situation', 'Form / Process']}
        rows={[
          ['Casualty, disaster, or unusual circumstance', 'Form 2210, Part II, waiver box'],
          ['You retired after age 62 or became disabled in 2024 or 2025', 'Form 2210, reasonable cause waiver'],
          ['Uneven income — payment covered before the income was earned', 'Form 2210, Schedule AI (annualized income method)'],
        ]}
      />
      <Note severity="info">
        If your total tax (Line 24) is less than <strong>$1,000</strong>, the penalty generally
        does not apply. The IRS will calculate and bill the penalty if you don't include Form 2210
        — so most filers just leave Line 38 blank and let the IRS handle it.
      </Note>
    </Box>
  ),

  // ── Schedule 1-A (New 2025) ──────────────────────────────────────────────────
  's1a-tips': () => (
    <Box>
      <SectionHeader title="Schedule 1-A Part II — No Tax on Tips" pdfP={85} badge="New 2025" />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        <strong>New for 2025:</strong> Qualified tips received by employees in tip-based occupations
        may be excluded from federal income tax (though they remain subject to Social Security and
        Medicare taxes). The exclusion is reported on Schedule 1-A, Part II.
      </Typography>
      <SubHeader>Qualifying Tips</SubHeader>
      <Rule>Tips must be received by an employee in an occupation where tipping is customary — restaurants, hotels, salons, taxis, delivery services, and similar service industries.</Rule>
      <Rule>Tips must be voluntary and not negotiated (mandatory service charges are wages, not tips).</Rule>
      <Rule>The exclusion applies to cash tips, credit card tips, and tip pool distributions.</Rule>
      <SubHeader>Reporting Requirements</SubHeader>
      <Rule>You must still report all tips to your employer (for amounts of $20 or more per month) so they appear on your W-2. The Schedule 1-A exclusion then removes them from your income.</Rule>
      <Rule>Tips not reported to your employer must be reported on Schedule 1-A and may be subject to the self-employment tip tax via Form 4137.</Rule>
      <SubHeader>What Is Not Excluded</SubHeader>
      <Rule>Tips in occupations not traditionally tipped (e.g., paid above base wages, bonuses labeled as tips).</Rule>
      <Rule>Tips received by self-employed individuals — those are subject to self-employment tax in full.</Rule>
      <Note severity="info">
        The IRS has issued guidance on which occupations qualify. Consult Notice 2025-[TIP] or the
        Schedule 1-A instructions for the current approved occupation list and any income limits.
      </Note>
    </Box>
  ),

  's1a-ot': () => (
    <Box>
      <SectionHeader title="Schedule 1-A Part III — No Tax on Overtime Pay" pdfP={87} badge="New 2025" />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        <strong>New for 2025:</strong> Overtime pay received by eligible employees may be excluded
        from federal income tax. Overtime remains subject to Social Security and Medicare (FICA)
        taxes. The exclusion is claimed on Schedule 1-A, Part III.
      </Typography>
      <SubHeader>What Qualifies</SubHeader>
      <Rule>Overtime pay is compensation for hours worked <strong>in excess of 40 hours per week</strong> required by the Fair Labor Standards Act (FLSA) or similar state laws.</Rule>
      <Rule>The exclusion applies to the <em>overtime premium</em> — the amount above straight-time wages for those hours (i.e., the extra 0.5× portion, not the full 1.5×).</Rule>
      <Rule>The employee must be a non-exempt hourly worker (or similarly situated employee) — salaried employees who do not receive overtime under FLSA do not qualify.</Rule>
      <SubHeader>Income Limit</SubHeader>
      <Rule>An income threshold may apply. Refer to the Schedule 1-A instructions or IRS Notice 2025-[OT] for the applicable phase-out, if any.</Rule>
      <SubHeader>Employer Reporting</SubHeader>
      <Rule>Employers may report overtime separately on the W-2 or via supplemental documentation. Keep your pay stubs showing overtime hours and the premium paid to support the exclusion.</Rule>
      <Note severity="info">
        This exclusion is implemented on Schedule 1-A. Enter the qualifying overtime amount on
        Part III and it will flow as a negative adjustment reducing your income on Schedule 1 Line 8.
      </Note>
    </Box>
  ),

  's1a-car': () => (
    <Box>
      <SectionHeader title="Schedule 1-A Part IV — No Tax on Car Loan Interest" pdfP={89} badge="New 2025" />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        <strong>New for 2025:</strong> Qualifying interest paid on a loan for the purchase of a new
        passenger automobile may be deducted as an above-the-line adjustment on Schedule 1-A,
        Part IV. This is distinct from the mortgage interest deduction on Schedule A.
      </Typography>
      <SubHeader>Qualifying Loans and Vehicles</SubHeader>
      <Rule>The vehicle must be a <strong>new passenger automobile</strong> purchased for personal use (not for business or investment).</Rule>
      <Rule>The loan must be secured by the vehicle and used solely to purchase it.</Rule>
      <Rule>The deduction applies to interest paid during 2025 on loans taken out for qualifying vehicles.</Rule>
      <SubHeader>Deduction Limit</SubHeader>
      <Rule>The deduction is capped at interest on the first <strong>$20,000</strong> (or as specified in the Schedule 1-A instructions) of the qualifying loan amount.</Rule>
      <Rule>An income phase-out may apply — consult the Schedule 1-A instructions for the MAGI threshold.</Rule>
      <SubHeader>What Does Not Qualify</SubHeader>
      <Rule>Used vehicles, leased vehicles, and commercial vehicles do not qualify.</Rule>
      <Rule>Refinanced loans where the original loan was not for a qualifying vehicle purchase.</Rule>
      <Note severity="warn">
        This deduction is claimed as an <em>above-the-line</em> adjustment — you do not need to
        itemize to benefit. Keep your loan statements showing the interest paid in 2025.
      </Note>
    </Box>
  ),

  's1a-senior': () => (
    <Box>
      <SectionHeader title="Schedule 1-A Part V — Enhanced Deduction for Seniors 65+" pdfP={91} badge="New 2025" />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        <strong>New for 2025:</strong> Taxpayers age 65 or older may claim an <strong>enhanced
        above-the-line deduction</strong> on Schedule 1-A, Part V. This is in addition to the
        existing additional standard deduction for age, providing further tax relief for seniors.
      </Typography>
      <SubHeader>Eligibility</SubHeader>
      <Rule>You (or your spouse if MFJ) must be age <strong>65 or older</strong> by December 31, 2025. Age is determined as of the last day of the tax year (a person born January 1, 1961 is considered age 65 at year-end 2025).</Rule>
      <Rule>You must not be claimed as a dependent on another person's return.</Rule>
      <SubHeader>Deduction Amount</SubHeader>
      <Rule>The enhanced deduction amount for 2025 is specified in Schedule 1-A, Part V. It supplements the standard deduction's age add-on ($1,600 for MFJ / $2,000 for Single or HOH).</Rule>
      <Rule>An income phase-out may apply for higher-income seniors. Consult the Schedule 1-A instructions for the AGI threshold.</Rule>
      <SubHeader>Interaction with Standard Deduction</SubHeader>
      <Note severity="info">
        The existing additional standard deduction for age (Line 12) is separate and still applies.
        This Schedule 1-A deduction is an <em>above-the-line</em> adjustment — it reduces your AGI
        before the standard deduction is applied, making it more powerful for those whose AGI
        affects phase-outs for credits like the EIC or the taxation of Social Security benefits.
      </Note>
    </Box>
  ),

  // ── Schedule 1 ───────────────────────────────────────────────────────────────
  's1-income': () => (
    <Box>
      <SectionHeader title="Schedule 1 — Additional Income (Lines 1–10)" pdfP={77} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        Schedule 1, Part I captures income types that don't fit on the main Form 1040. The total
        flows to Form 1040 Line 8.
      </Typography>
      <DataTable
        headers={['Line', 'Income Type', 'Key Note']}
        rows={[
          ['1', 'Taxable state/local income tax refunds', 'Taxable only if you deducted the tax in a prior year — Form 1099-G'],
          ['2a', 'Alimony received', 'Only for divorce agreements executed before Jan 1, 2019'],
          ['3', 'Schedule C business income or (loss)', 'Net profit or loss from self-employment'],
          ['4', 'Other gains or (losses)', 'Sale of business property — Form 4797'],
          ['5', 'Rental / royalty / partnership / S corp / trust income', 'Schedule E'],
          ['6', 'Farm income or (loss)', 'Schedule F'],
          ['7', 'Unemployment compensation', 'Form 1099-G — fully taxable federally'],
          ['8a', 'Net operating loss', 'Carryforward from prior year'],
          ['8b', 'Gambling winnings', 'Net; losses only deductible up to winnings on Schedule A'],
          ['8d', 'Cancellation of debt income', 'Form 1099-C (may be excludable — Form 982)'],
          ['8k', 'Taxable HSA distributions', 'HSA funds not spent on qualified medical expenses'],
          ['8l-8n', 'Income from Schedule 1-A', 'Adjustments related to tips, overtime, car interest exclusions'],
          ['8z', 'Other income', 'Prizes, awards, bartering income, etc.'],
        ]}
      />
      <Note severity="info">
        State income tax refunds are only taxable to the extent you received a tax benefit from
        the deduction in the prior year. If you took the standard deduction in 2024, your 2024
        state refund is generally not taxable in 2025.
      </Note>
    </Box>
  ),

  's1-hsa': () => (
    <Box>
      <SectionHeader title="Schedule 1 Line 13 — HSA Deduction (Form 8889)" pdfP={79} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        Contributions you made directly to a Health Savings Account (HSA) — not through payroll
        — are deductible above the line on Schedule 1, Line 13, via <strong>Form 8889</strong>.
        You must be enrolled in a qualifying High-Deductible Health Plan (HDHP) to contribute.
      </Typography>
      <SubHeader>2025 HSA Contribution Limits</SubHeader>
      <DataTable
        headers={['Coverage Type', 'Contribution Limit', 'Catch-Up (Age 55+)']}
        rows={[
          ['Self-only HDHP', '$4,300', '+$1,000 = $5,300'],
          ['Family HDHP', '$8,550', '+$1,000 = $9,550'],
        ]}
      />
      <SubHeader>2025 HDHP Minimums</SubHeader>
      <DataTable
        headers={['Coverage', 'Minimum Deductible', 'Max Out-of-Pocket']}
        rows={[
          ['Self-only', '$1,650', '$8,300'],
          ['Family', '$3,300', '$16,600'],
        ]}
      />
      <Rule>Employer contributions (shown in W-2 Box 12 code W) are excluded from income and <em>count toward</em> the contribution limit — reduce your deductible personal contributions accordingly.</Rule>
      <Rule>HSA contributions can be made up to April 15, 2026 for the 2025 tax year and still be deducted on your 2025 return.</Rule>
      <Note severity="tip">
        HSA funds roll over year to year indefinitely. Qualified distributions for medical expenses
        are tax-free. After age 65, distributions for any purpose are taxed as ordinary income
        (like an IRA) — no 20% penalty.
      </Note>
    </Box>
  ),

  's1-se': () => (
    <Box>
      <SectionHeader title="Schedule 1 Lines 15–17 — Self-Employment Adjustments" pdfP={80} />
      <SubHeader>Line 15 — Deductible Part of Self-Employment Tax</SubHeader>
      <Rule>Self-employed individuals pay both the employee and employer halves of Social Security and Medicare tax (15.3% combined on net SE income up to $176,100; 2.9% above). You can deduct <strong>50% of the SE tax</strong> paid as an above-the-line adjustment.</Rule>
      <Rule>Compute SE tax on <strong>Schedule SE</strong>; take 50% of the Schedule SE Line 12 result and enter it here.</Rule>
      <SubHeader>Line 16 — Self-Employed SEP, SIMPLE, and Qualified Plan Deductions</SubHeader>
      <DataTable
        headers={['Plan Type', '2025 Contribution Limit']}
        rows={[
          ['SEP-IRA', 'Lesser of 25% of net SE income or $70,000'],
          ['SIMPLE IRA (employee deferral)', '$16,500 ($20,000 if age 50+)'],
          ['Solo 401(k) — employee deferral', '$23,500 ($31,000 if age 50+)'],
          ['Solo 401(k) — employer contribution', 'Up to 25% of W-2 or net SE income'],
        ]}
      />
      <SubHeader>Line 17 — Self-Employed Health Insurance Deduction</SubHeader>
      <Rule>If you are self-employed and paid premiums for health, dental, or long-term care insurance for yourself, your spouse, and dependents, you can deduct 100% of those premiums above the line — but only up to your net self-employment income.</Rule>
      <Rule>You cannot deduct premiums for any month you were eligible to participate in a subsidized health plan through an employer (including your spouse's employer).</Rule>
    </Box>
  ),

  's1-ira': () => (
    <Box>
      <SectionHeader title="Schedule 1 Line 20 — IRA Deduction" pdfP={81} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        Contributions to a <strong>traditional IRA</strong> may be deductible depending on your
        income and whether you (or your spouse) are covered by a workplace retirement plan.
        Roth IRA contributions are never deductible.
      </Typography>
      <SubHeader>2025 IRA Contribution Limits</SubHeader>
      <DataTable
        headers={['Age', 'Annual Contribution Limit']}
        rows={[
          ['Under 50', '$7,000'],
          ['50 or older', '$8,000 (includes $1,000 catch-up)'],
        ]}
      />
      <SubHeader>Deductibility — Covered by Workplace Plan</SubHeader>
      <DataTable
        headers={['Filing Status', 'Full Deduction if MAGI Under', 'No Deduction if MAGI Over']}
        rows={[
          ['Single / HOH', '$79,000', '$89,000'],
          ['Married Filing Jointly (contributor covered)', '$126,000', '$146,000'],
          ['MFJ (spouse covered, contributor not)', '$236,000', '$246,000'],
          ['Married Filing Separately (covered)', '$0', '$10,000'],
        ]}
      />
      <Note severity="info">
        If neither you nor your spouse is covered by a workplace plan, the IRA deduction is
        <strong> fully available regardless of income</strong>. You can also make a nondeductible
        (after-tax) traditional IRA contribution and track basis on Form 8606 for tax-free
        withdrawal later (or a "backdoor Roth" conversion).
      </Note>
      <Rule>Deadline: IRA contributions for 2025 can be made up to <strong>April 15, 2026</strong>. No extension applies to IRA contribution deadlines.</Rule>
    </Box>
  ),

  's1-student': () => (
    <Box>
      <SectionHeader title="Schedule 1 Line 21 — Student Loan Interest Deduction" pdfP={83} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        You can deduct up to <strong>$2,500</strong> of interest paid on qualified student loans
        as an above-the-line adjustment — no itemizing required. The deduction phases out at
        higher incomes.
      </Typography>
      <SubHeader>Key Rules</SubHeader>
      <Rule>The loan must have been taken out solely to pay qualified higher education expenses (tuition, fees, books, supplies, room and board) for yourself, your spouse, or your dependent.</Rule>
      <Rule>The student must have been enrolled at least half-time in a degree program at an eligible institution.</Rule>
      <Rule>You cannot claim the deduction if you are claimed as a dependent on someone else's return.</Rule>
      <Rule>You cannot claim the deduction if your filing status is Married Filing Separately.</Rule>
      <SubHeader>2025 Phase-Out</SubHeader>
      <DataTable
        headers={['Filing Status', 'Phase-Out Begins (MAGI)', 'Deduction Eliminated At']}
        rows={[
          ['Single / HOH / MFS', '$85,000', '$100,000'],
          ['Married Filing Jointly', '$175,000', '$205,000'],
        ]}
      />
      <Note severity="info">
        Your Form 1098-E from the loan servicer reports the interest paid in 2025. You don't need
        to attach it to your return, but keep it as documentation. Both federal and private student
        loans qualify if used for qualified education expenses.
      </Note>
    </Box>
  ),

  // ── Schedule 2 ───────────────────────────────────────────────────────────────
  's2-amt': () => (
    <Box>
      <SectionHeader title="Schedule 2 Line 2 — Alternative Minimum Tax (Form 6251)" pdfP={93} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        If your tentative minimum tax (from Form 6251) exceeds your regular income tax (Line 16),
        the excess is your AMT — entered on Schedule 2, Line 2, which flows to Form 1040 Line 17.
        See also the <em>Line 17 — AMT</em> section in these instructions for exemption amounts
        and rates.
      </Typography>
      <SubHeader>Form 6251 — Key Adjustments and Preference Items</SubHeader>
      <DataTable
        headers={['Item', 'AMT Treatment']}
        rows={[
          ['Standard deduction', 'Not allowed for AMT — add back to AMTI'],
          ['State and local taxes (SALT)', 'Not deductible for AMT — add back'],
          ['Miscellaneous itemized deductions', 'Not deductible for AMT'],
          ['ISO exercise spread', 'Added to AMTI in year of exercise'],
          ['Accelerated depreciation (MACRS)', 'Must use ADS straight-line for AMT; add back the difference'],
          ['Percentage depletion in excess of basis', 'Add back preference item'],
          ['Tax-exempt interest from private activity bonds', 'Add to AMTI'],
          ['Qualified small business stock exclusion (§1202)', 'Partial add-back preference item'],
        ]}
      />
      <Note severity="info">
        An AMT credit (Form 8801) may be available in future years if you paid AMT due to timing
        differences (like ISO exercises) rather than permanent exclusions.
      </Note>
    </Box>
  ),

  's2-se': () => (
    <Box>
      <SectionHeader title="Schedule 2 Line 4 — Self-Employment Tax (Schedule SE)" pdfP={93} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        Self-employed individuals pay <strong>self-employment (SE) tax</strong> to cover Social
        Security and Medicare contributions that would otherwise be split between employee and
        employer. Computed on <strong>Schedule SE</strong>, the result flows to Schedule 2, Line 4.
      </Typography>
      <SubHeader>2025 SE Tax Rates</SubHeader>
      <DataTable
        headers={['Tax', 'Rate', 'Net SE Income Subject To']}
        rows={[
          ['Social Security (OASDI)', '12.4%', 'First $176,100 of net SE income'],
          ['Medicare (HI)', '2.9%', 'All net SE income (no wage base limit)'],
          ['Additional Medicare', '0.9%', 'Net SE income over $200k (single) / $250k (MFJ)'],
          ['Combined SE rate (below SS base)', '15.3%', '—'],
          ['Combined SE rate (above SS base)', '2.9%', '—'],
        ]}
      />
      <SubHeader>Net SE Income</SubHeader>
      <Rule>Net SE income = 92.35% of net Schedule C profit (the 7.65% reduction approximates the employer's share being deducted as a business expense).</Rule>
      <Rule>You may deduct <strong>50% of SE tax</strong> as an above-the-line adjustment on Schedule 1, Line 15.</Rule>
      <Note severity="info">
        If you have both wages (W-2) and self-employment income, your wages count first toward the
        $176,100 Social Security wage base. Only the remaining base is subject to SE tax at 12.4%.
      </Note>
    </Box>
  ),

  's2-addl-med': () => (
    <Box>
      <SectionHeader title="Schedule 2 Line 11 — Additional Medicare Tax (Form 8959)" pdfP={95} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        An additional <strong>0.9% Medicare tax</strong> applies to wages, self-employment income,
        and Railroad Retirement Tier 1 income above certain thresholds. Compute on <strong>Form
        8959</strong>; the result flows to Schedule 2, Line 11.
      </Typography>
      <SubHeader>Income Thresholds</SubHeader>
      <DataTable
        headers={['Filing Status', 'Threshold']}
        rows={[
          ['Single / HOH / MFS', '$200,000'],
          ['Married Filing Jointly', '$250,000'],
          ['Married Filing Separately', '$125,000'],
        ]}
      />
      <Rule>The 0.9% tax applies to the amount of wages + SE income <em>exceeding</em> the threshold.</Rule>
      <Rule>Employers withhold the additional 0.9% Medicare once an employee's wages exceed $200,000 regardless of filing status. If you are MFJ with combined income over $250,000 but each spouse earns less than $200,000, you may owe additional tax not withheld — Form 8959 reconciles this.</Rule>
      <Note severity="warn">
        The additional Medicare tax threshold is <em>not</em> indexed for inflation — it has
        remained the same since it was enacted in 2013.
      </Note>
    </Box>
  ),

  's2-niit': () => (
    <Box>
      <SectionHeader title="Schedule 2 Line 12 — Net Investment Income Tax (Form 8960)" pdfP={95} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        The <strong>Net Investment Income Tax (NIIT)</strong> is a <strong>3.8%</strong> surtax on
        the lesser of: (a) your net investment income, or (b) the amount your MAGI exceeds the
        threshold below. Compute on <strong>Form 8960</strong>.
      </Typography>
      <SubHeader>MAGI Thresholds</SubHeader>
      <DataTable
        headers={['Filing Status', 'MAGI Threshold']}
        rows={[
          ['Single / HOH', '$200,000'],
          ['Married Filing Jointly / QSS', '$250,000'],
          ['Married Filing Separately', '$125,000'],
        ]}
      />
      <SubHeader>What Is Net Investment Income?</SubHeader>
      <DataTable
        headers={['Included in NII', 'Not Included in NII']}
        rows={[
          ['Taxable interest, dividends, annuities', 'Wages, salaries, SE income'],
          ['Capital gains (net of capital losses)', 'Distributions from IRAs, 401(k)s, pensions'],
          ['Passive activity income (rentals, limited partnerships)', 'Active trade or business income'],
          ['Royalties not from active business', 'Gain from selling active business property'],
          ['Income from trading financial instruments', 'Social Security benefits'],
        ]}
      />
      <Note severity="info">
        <strong>Example:</strong> Single filer, MAGI $275,000, NII = $40,000. MAGI over threshold =
        $75,000. NIIT = 3.8% × min($40,000, $75,000) = 3.8% × $40,000 = <strong>$1,520</strong>.
      </Note>
    </Box>
  ),

  // ── Schedule 3 ───────────────────────────────────────────────────────────────
  's3-ftc': () => (
    <Box>
      <SectionHeader title="Schedule 3 Line 1 — Foreign Tax Credit (Form 1116)" pdfP={96} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        If you paid income taxes to a foreign country or U.S. possession, you can generally claim
        a <strong>Foreign Tax Credit (FTC)</strong> to avoid double taxation. Use <strong>Form
        1116</strong> (or skip it if qualifying for the simplified $300/$600 exception).
      </Typography>
      <SubHeader>De Minimis Exception — No Form 1116 Required</SubHeader>
      <Rule>If your only foreign income is passive (interest, dividends) and total foreign taxes are <strong>≤ $300</strong> (single) or <strong>≤ $600</strong> (MFJ), you can enter the credit directly on Schedule 3, Line 1 without Form 1116.</Rule>
      <SubHeader>Form 1116 — Key Concepts</SubHeader>
      <Rule>The credit is limited to the U.S. tax on the same foreign-source income. Excess FTC can be carried back 1 year and forward 10 years.</Rule>
      <Rule>You must categorize income into baskets: passive, general, foreign branch, Section 901(j), etc. A separate Form 1116 is required for each basket.</Rule>
      <Rule>The FTC is a credit (dollar-for-dollar), not a deduction — generally more valuable than the alternative deduction on Schedule A.</Rule>
      <Note severity="info">
        Most individual investors with small amounts of foreign taxes withheld on international
        mutual funds or ETFs (shown in Box 7 of 1099-DIV) qualify for the simplified exception and
        can enter the credit directly on Schedule 3, Line 1.
      </Note>
    </Box>
  ),

  's3-depcare': () => (
    <Box>
      <SectionHeader title="Schedule 3 Line 2 — Child and Dependent Care Credit (Form 2441)" pdfP={96} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        The <strong>Child and Dependent Care Credit</strong> helps offset the cost of childcare or
        care for a dependent who is incapable of self-care, enabling you (and your spouse) to work
        or look for work. Computed on <strong>Form 2441</strong>.
      </Typography>
      <SubHeader>Eligible Expenses &amp; Qualifying Person</SubHeader>
      <Rule>Qualifying persons: (1) your child under age 13, (2) your spouse who is physically or mentally incapable of self-care, or (3) any other dependent incapable of self-care who lived with you for more than half the year.</Rule>
      <Rule>Eligible expenses: day care, after-school care, summer day camp (not overnight), and in-home care for the qualifying person while you work.</Rule>
      <SubHeader>2025 Credit Amounts</SubHeader>
      <DataTable
        headers={['Parameter', 'Amount']}
        rows={[
          ['Maximum eligible expenses — 1 qualifying person', '$3,000'],
          ['Maximum eligible expenses — 2+ qualifying persons', '$6,000'],
          ['Credit rate range', '20%–35% depending on AGI'],
          ['Maximum credit — 1 person (20% rate)', '$600'],
          ['Maximum credit — 2+ persons (20% rate)', '$1,200'],
          ['Maximum credit — 1 person (35% rate for low AGI)', '$1,050'],
        ]}
      />
      <Rule>You must have <strong>earned income</strong>. If MFJ, both spouses must have earned income (or one must be a full-time student or disabled).</Rule>
      <Rule>You must include the provider's name, address, and EIN/SSN on Form 2441 — payments to unlicensed providers may still qualify but you must report the provider.</Rule>
      <Note severity="warn">
        Employer-provided dependent care FSA contributions (W-2 Box 10) reduce your eligible
        expense base dollar-for-dollar. If your employer provided $5,000 in FSA and you had two
        qualifying persons, only $1,000 of expenses remain eligible for the credit.
      </Note>
    </Box>
  ),

  's3-edu': () => (
    <Box>
      <SectionHeader title="Schedule 3 Line 3 — Education Credits (Form 8863)" pdfP={97} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        Two education credits are computed on <strong>Form 8863</strong> and flow to Schedule 3,
        Line 3: the <strong>American Opportunity Credit (AOC)</strong> non-refundable portion and
        the <strong>Lifetime Learning Credit (LLC)</strong>. The refundable 40% AOC portion goes
        to Form 1040 Line 29.
      </Typography>
      <SubHeader>Comparison</SubHeader>
      <DataTable
        headers={['Feature', 'AOC', 'Lifetime Learning Credit']}
        rows={[
          ['Max credit', '$2,500 per student', '$2,000 per return'],
          ['Refundable?', '40% ($1,000) refundable', 'No — entirely non-refundable'],
          ['Years of school', 'First 4 years only', 'Any year, incl. graduate school'],
          ['Enrollment', 'At least half-time', 'At least one class'],
          ['Conviction exclusion', 'Felony drug conviction disqualifies', 'No exclusion'],
          ['Students per return', 'Separate credit per student', 'Once per return regardless of students'],
          ['Phase-out (single)', '$80k–$90k MAGI', '$80k–$90k MAGI'],
          ['Phase-out (MFJ)', '$160k–$180k MAGI', '$160k–$180k MAGI'],
        ]}
      />
      <Note severity="info">
        You cannot claim both the AOC and LLC for the same student in the same year. Generally
        the AOC provides more value for eligible undergrads; the LLC is the go-to for graduate
        students and those pursuing professional development.
      </Note>
      <Rule>A Form 1098-T from the educational institution is required to claim either credit (with narrow exceptions). Box 1 shows amounts billed or paid; Box 5 shows scholarships — reduce eligible expenses by scholarships received.</Rule>
    </Box>
  ),

  's3-saver': () => (
    <Box>
      <SectionHeader title="Schedule 3 Line 4 — Saver's Credit (Form 8880)" pdfP={97} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        The <strong>Retirement Savings Contributions Credit</strong> (Saver's Credit) rewards
        lower-income workers who contribute to a retirement plan. It is non-refundable and
        computed on <strong>Form 8880</strong>.
      </Typography>
      <SubHeader>Credit Rate by AGI (2025)</SubHeader>
      <DataTable
        headers={['Credit Rate', 'Single / HOH / MFS AGI', 'MFJ AGI']}
        rows={[
          ['50%', 'Up to $23,000', 'Up to $46,000'],
          ['20%', '$23,001 – $25,000', '$46,001 – $50,000'],
          ['10%', '$25,001 – $38,250', '$50,001 – $76,500'],
          ['0%', 'Over $38,250', 'Over $76,500'],
        ]}
      />
      <SubHeader>Maximum Credit</SubHeader>
      <Rule>Maximum contribution counted: <strong>$2,000 per person</strong> ($4,000 for MFJ). Maximum credit: $2,000 × 50% = <strong>$1,000 per person</strong> ($2,000 for MFJ).</Rule>
      <SubHeader>Qualifying Contributions</SubHeader>
      <Rule>Traditional or Roth IRA contributions, 401(k) elective deferrals, 403(b), 457(b), SIMPLE IRA, and SEP contributions all qualify.</Rule>
      <Rule>Distributions taken in the current year or the prior 2 years reduce your eligible contributions for the credit (anti-abuse rule).</Rule>
      <Rule>You must be age 18 or older, not a full-time student, and not claimed as a dependent on another return.</Rule>
    </Box>
  ),

  's3-energy': () => (
    <Box>
      <SectionHeader title="Schedule 3 Lines 5–6 — Residential Energy Credits (Form 5695)" pdfP={97} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        Two clean energy credits flow through <strong>Form 5695</strong> to Schedule 3:
        the <strong>Residential Clean Energy Credit</strong> (Part I) and the
        <strong> Energy Efficient Home Improvement Credit</strong> (Part II).
      </Typography>
      <SubHeader>Residential Clean Energy Credit (Part I) — 30%</SubHeader>
      <DataTable
        headers={['Qualifying Property', 'Credit Rate']}
        rows={[
          ['Solar electric panels (photovoltaic)', '30% of cost'],
          ['Solar water heaters (must be used primarily for home)', '30% of cost'],
          ['Wind turbines', '30% of cost'],
          ['Geothermal heat pump property', '30% of cost'],
          ['Battery storage technology (≥ 3 kWh capacity)', '30% of cost'],
          ['Fuel cell property (≥ 0.5 kW capacity)', '30% of cost'],
        ]}
      />
      <Rule>No dollar cap — the 30% credit applies to the full cost including installation. Unused credit carries forward to future years.</Rule>
      <SubHeader>Energy Efficient Home Improvement Credit (Part II) — 30%, capped</SubHeader>
      <DataTable
        headers={['Improvement', 'Annual Cap']}
        rows={[
          ['Exterior doors (max 2 doors)', '$250 each, $500 total'],
          ['Exterior windows / skylights', '$600'],
          ['Central air conditioners, heat pumps', '$600'],
          ['Furnaces, boilers', '$600'],
          ['Heat pump water heater', '$2,000'],
          ['Biomass stoves / boilers', '$2,000'],
          ['Home energy audit', '$150'],
          ['Insulation and air sealing materials', '$1,200'],
          ['Overall annual cap', '$1,200 (or $2,000 for heat pumps/biomass)'],
        ]}
      />
      <Note severity="info">
        The $1,200 annual cap resets each year — you can claim the maximum in multiple consecutive
        years as you make different improvements. Keep contractor invoices and product certifications
        (Energy Star or manufacturer certification) to support your credit claim.
      </Note>
    </Box>
  ),

  // ── General Information ──────────────────────────────────────────────────────
  'common-mistakes': () => (
    <Box>
      <SectionHeader title="How to Avoid Common Mistakes" pdfP={99} />
      <SubHeader>Identity &amp; Personal Information</SubHeader>
      <Rule>Use the <strong>exact name and SSN</strong> as shown on your Social Security card. Mismatches delay processing and can deny credits.</Rule>
      <Rule>Use your <strong>current address</strong>. If you move after filing, file Form 8822 to update the IRS.</Rule>
      <Rule>Both spouses must sign a joint return. If you e-file, both spouses must provide their prior-year AGI for e-signature validation.</Rule>
      <SubHeader>Income &amp; Credits</SubHeader>
      <Rule>Include all income — wages, interest, dividends, freelance, gig economy, gambling winnings, cancelled debt, and foreign income. Underreporting triggers automatic CP2000 notices.</Rule>
      <Rule>Double-check that you entered <strong>W-2 Box 2 withholding</strong>, not Box 1 wages, on Line 25a.</Rule>
      <Rule>Don't forget to claim all credits you're eligible for — EIC, Child Tax Credit, Saver's Credit, and education credits are frequently missed.</Rule>
      <SubHeader>Math &amp; Transcription Errors</SubHeader>
      <Rule>Verify that Line 1z = sum of Lines 1a–1h, and that Line 9 equals the sum of Lines 1z through 8.</Rule>
      <Rule>Check that your standard deduction matches your filing status. Using Single amounts when you qualify for MFJ is a common overpayment mistake.</Rule>
      <SubHeader>Filing &amp; Payment</SubHeader>
      <Rule>If you owe, include payment or set up a payment plan. Unpaid balances accrue interest and penalties.</Rule>
      <Rule>Don't mail a paper return to the wrong IRS service center — the address depends on your state and whether you're enclosing a payment. Use the correct address from the instructions or IRS.gov.</Rule>
      <Note severity="tip">
        E-filing dramatically reduces math errors — software calculates totals automatically and
        validates SSNs against IRS records before submission.
      </Note>
    </Box>
  ),

  'penalties': () => (
    <Box>
      <SectionHeader title="Interest and Penalties" pdfP={100} />
      <SubHeader>Failure-to-File Penalty</SubHeader>
      <Rule><strong>5% of unpaid tax per month</strong> (or fraction thereof) that your return is late, up to a maximum of <strong>25%</strong>.</Rule>
      <Rule>If you file more than 60 days late, the minimum penalty is the lesser of $510 or 100% of the tax due.</Rule>
      <Rule>Filing an extension (Form 4868) by April 15 eliminates this penalty for the extension period.</Rule>
      <SubHeader>Failure-to-Pay Penalty</SubHeader>
      <Rule><strong>0.5% of unpaid tax per month</strong>, up to <strong>25%</strong>.</Rule>
      <Rule>Reduced to 0.25% per month if you are in an approved installment agreement.</Rule>
      <Rule>If both failure-to-file and failure-to-pay penalties apply in the same month, the failure-to-file penalty is reduced by 0.5%, resulting in a combined 5% per month.</Rule>
      <SubHeader>Interest on Underpayments</SubHeader>
      <Rule>Interest compounds daily at the federal short-term rate + 3 percentage points (adjusted quarterly). For Q1 2026, check the IRS website for the current rate.</Rule>
      <Rule>Interest runs from the due date of the return until the date of payment.</Rule>
      <SubHeader>Accuracy-Related Penalty</SubHeader>
      <Rule><strong>20% of underpayment</strong> attributable to negligence, disregard of rules, or substantial understatement (understatement exceeds 10% of correct tax or $5,000, whichever is greater).</Rule>
      <Rule><strong>40%</strong> for gross valuation misstatements or undisclosed foreign financial asset understatements.</Rule>
      <SubHeader>Fraud Penalty</SubHeader>
      <Rule><strong>75% of underpayment</strong> attributable to civil fraud. Criminal fraud can result in prosecution.</Rule>
      <Note severity="warn">
        The IRS waives penalties for reasonable cause and good faith. If you have a valid reason
        for a filing or payment failure (serious illness, natural disaster, reliance on erroneous
        IRS advice), request penalty abatement in writing.
      </Note>
    </Box>
  ),

  'amended': () => (
    <Box>
      <SectionHeader title="Amended Return — Form 1040-X" pdfP={101} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        If you made an error on a previously filed return — whether you overpaid or underpaid —
        file <strong>Form 1040-X</strong> to correct it. You can e-file amended returns for 2021
        and later years; prior years must be paper filed.
      </Typography>
      <SubHeader>Deadlines</SubHeader>
      <Rule>To claim a <strong>refund</strong>: file within <strong>3 years</strong> of the original due date (including extensions) or within 2 years of when you paid the tax, whichever is later.</Rule>
      <Rule>To <strong>pay additional tax</strong>: file as soon as possible to stop interest and penalties from accruing. There is no statute of limitations on the IRS's ability to assess tax if you file a fraudulent return or no return at all.</Rule>
      <SubHeader>How to Complete Form 1040-X</SubHeader>
      <DataTable
        headers={['Column', 'Enter']}
        rows={[
          ['Column A', 'Amounts from your original return (as originally filed or last amended)'],
          ['Column B', 'Net change — the difference between Column A and Column C'],
          ['Column C', 'Correct amounts'],
        ]}
      />
      <Rule>Attach any schedules or forms that changed (new or revised W-2, corrected 1099, etc.).</Rule>
      <Rule>Explain the specific reason for each change in Part III of Form 1040-X.</Rule>
      <SubHeader>Processing Time</SubHeader>
      <Rule>Amended returns take up to <strong>16 weeks</strong> to process. Track the status at IRS.gov/WhereIsMyAmendedReturn (available 3 weeks after filing).</Rule>
      <Note severity="info">
        Don't file an amended return just because you made a math error — the IRS corrects math
        errors automatically and sends you a notice. Amend only when you need to change your income,
        deductions, credits, or filing status.
      </Note>
    </Box>
  ),

  'tax-help': () => (
    <Box>
      <SectionHeader title="How to Get Tax Help" pdfP={102} />
      <SubHeader>Free Filing Options</SubHeader>
      <DataTable
        headers={['Program', 'Who Qualifies', 'URL']}
        rows={[
          ['IRS Free File (software)', 'AGI ≤ $84,000', 'IRS.gov/freefile'],
          ['IRS Free File Fillable Forms', 'Any income', 'IRS.gov/freefile'],
          ['VITA (Volunteer Income Tax Assistance)', 'Generally ≤ $67,000; disability; limited English', 'IRS.gov/VITA'],
          ['TCE (Tax Counseling for the Elderly)', 'Age 60+ — specialized in pension/retirement', 'AARP Foundation Tax-Aide'],
          ['MilTax', 'Military members and some veterans', 'Military OneSource'],
        ]}
      />
      <SubHeader>IRS Online Tools</SubHeader>
      <Rule><strong>IRS.gov/account</strong> — view your tax account, payment history, transcripts, and notices online.</Rule>
      <Rule><strong>Where's My Refund?</strong> (IRS.gov or IRS2Go app) — check refund status 24 hours after e-filing.</Rule>
      <Rule><strong>IRS Withholding Estimator</strong> — adjust W-4 withholding to match your actual liability.</Rule>
      <Rule><strong>Interactive Tax Assistant (ITA)</strong> — answer questions about credits, deductions, and filing requirements step by step.</Rule>
      <Rule><strong>IRS Tax Map</strong> — organized by topic with links to publications, instructions, and forms.</Rule>
      <SubHeader>IRS Publications</SubHeader>
      <DataTable
        headers={['Publication', 'Topic']}
        rows={[
          ['Pub. 17', 'Your Federal Income Tax — comprehensive guide for individuals'],
          ['Pub. 501', 'Filing status and dependents'],
          ['Pub. 505', 'Tax withholding and estimated tax'],
          ['Pub. 550', 'Investment income and expenses'],
          ['Pub. 590-A/B', 'IRA contributions and distributions'],
          ['Pub. 915', 'Social Security and equivalent Railroad Retirement benefits'],
          ['Pub. 926', 'Household employer\'s tax guide'],
        ]}
      />
      <Note severity="tip">
        The IRS does not charge for publications or forms. Download them free at <strong>IRS.gov/forms</strong>.
        For complex situations, consider a licensed professional — Enrolled Agent (EA), CPA, or tax attorney.
      </Note>
    </Box>
  ),

  // ── Tax Tables ───────────────────────────────────────────────────────────────
  'tax-table': () => (
    <Box>
      <SectionHeader title="2025 Tax Table — Income Under $100,000" pdfP={47} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        If your <strong>taxable income (Line 15)</strong> is less than $100,000, use the <strong>Tax
        Table</strong> (IRS instructions pp. 47–74) to find your tax. Look up your taxable income
        in $50 increments and find the column for your filing status.
      </Typography>
      <SubHeader>How to Use the Tax Table</SubHeader>
      <Rule><strong>Step 1:</strong> Find the row where your taxable income falls (e.g., "$48,450 but less than $48,500").</Rule>
      <Rule><strong>Step 2:</strong> Read across to the column for your filing status (Single, MFJ/QSS, HOH, MFS).</Rule>
      <Rule><strong>Step 3:</strong> That number is your tax — enter it on Form 1040 Line 16.</Rule>
      <Note severity="warn">
        Do not use the Tax Table if you have qualified dividends or capital gains — use the
        <strong> Qualified Dividends and Capital Gain Tax Worksheet</strong> instead (in the Form
        1040 instructions). The worksheet ensures those amounts are taxed at preferential rates,
        not ordinary bracket rates.
      </Note>
      <SubHeader>Tax Table Excerpt — Single Filer Examples</SubHeader>
      <DataTable
        headers={['Taxable Income', 'Single', 'MFJ / QSS', 'HOH', 'MFS']}
        rows={[
          ['$15,000', '$1,538', '$1,538', '$1,538', '$1,538'],
          ['$30,000', '$3,413', '$3,000', '$3,413', '$3,413'],
          ['$50,000', '$6,617', '$5,688', '$6,350', '$6,617'],
          ['$75,000', '$12,617', '$9,938', '$11,450', '$12,617'],
          ['$99,950', '$18,937', '$15,181', '$17,068', '$18,937'],
        ]}
      />
      <Typography variant="caption" sx={{ color: '#888', fontSize: '0.70rem', fontStyle: 'italic' }}>
        These are approximate values. Use the official IRS Tax Table for exact amounts.
        Taxable income of $100,000+ uses the Tax Rate Schedules instead.
      </Typography>
    </Box>
  ),

  'tax-schedules': () => (
    <Box>
      <SectionHeader title="2025 Tax Rate Schedules — Income $100,000 and Over" pdfP={75} />
      <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 1.5, lineHeight: 1.7 }}>
        If your taxable income (Line 15) is <strong>$100,000 or more</strong>, compute your tax
        using the <strong>Tax Rate Schedules</strong> (not the Tax Table). Use the schedule that
        matches your filing status. The tax is computed as a flat amount on the base plus a
        percentage of the excess.
      </Typography>
      <Note severity="warn">
        Do not use these schedules if you have qualified dividends or long-term capital gains — use
        the <strong>Qualified Dividends and Capital Gain Tax Worksheet</strong> instead to preserve
        preferential rates. The estimator applies the QDCG worksheet automatically.
      </Note>
      <SubHeader>Schedule X — Single</SubHeader>
      <DataTable
        headers={['Taxable Income', 'Tax']}
        rows={[
          ['$0 – $11,925', '10% of amount'],
          ['$11,925 – $48,475', '$1,192.50 + 12% of excess over $11,925'],
          ['$48,475 – $103,350', '$5,578.50 + 22% of excess over $48,475'],
          ['$103,350 – $197,300', '$17,651.00 + 24% of excess over $103,350'],
          ['$197,300 – $250,525', '$40,199.00 + 32% of excess over $197,300'],
          ['$250,525 – $626,350', '$57,231.00 + 35% of excess over $250,525'],
          ['Over $626,350', '$188,769.75 + 37% of excess over $626,350'],
        ]}
      />
      <SubHeader>Schedule Y-1 — Married Filing Jointly / Qualifying Surviving Spouse</SubHeader>
      <DataTable
        headers={['Taxable Income', 'Tax']}
        rows={[
          ['$0 – $23,850', '10% of amount'],
          ['$23,850 – $96,950', '$2,385.00 + 12% of excess over $23,850'],
          ['$96,950 – $206,700', '$11,157.00 + 22% of excess over $96,950'],
          ['$206,700 – $394,600', '$35,302.00 + 24% of excess over $206,700'],
          ['$394,600 – $501,050', '$80,398.00 + 32% of excess over $394,600'],
          ['$501,050 – $751,600', '$114,462.00 + 35% of excess over $501,050'],
          ['Over $751,600', '$202,154.50 + 37% of excess over $751,600'],
        ]}
      />
      <SubHeader>Schedule Z — Head of Household</SubHeader>
      <DataTable
        headers={['Taxable Income', 'Tax']}
        rows={[
          ['$0 – $17,000', '10% of amount'],
          ['$17,000 – $64,850', '$1,700.00 + 12% of excess over $17,000'],
          ['$64,850 – $103,350', '$7,442.00 + 22% of excess over $64,850'],
          ['$103,350 – $197,300', '$15,912.00 + 24% of excess over $103,350'],
          ['$197,300 – $250,500', '$38,460.00 + 32% of excess over $197,300'],
          ['$250,500 – $626,350', '$55,484.00 + 35% of excess over $250,500'],
          ['Over $626,350', '$187,031.50 + 37% of excess over $626,350'],
        ]}
      />
      <SubHeader>Schedule Y-2 — Married Filing Separately</SubHeader>
      <DataTable
        headers={['Taxable Income', 'Tax']}
        rows={[
          ['$0 – $11,925', '10% of amount'],
          ['$11,925 – $48,475', '$1,192.50 + 12% of excess over $11,925'],
          ['$48,475 – $103,350', '$5,578.50 + 22% of excess over $48,475'],
          ['$103,350 – $197,300', '$17,651.00 + 24% of excess over $103,350'],
          ['$197,300 – $250,525', '$40,199.00 + 32% of excess over $197,300'],
          ['$250,525 – $375,800', '$57,231.00 + 35% of excess over $250,525'],
          ['Over $375,800', '$101,077.25 + 37% of excess over $375,800'],
        ]}
      />
      <SubHeader>How to Use These Schedules</SubHeader>
      <Rule>Find the bracket row where your taxable income falls. Take the flat amount shown, then add the percentage of the excess above the bracket floor.</Rule>
      <Note severity="info">
        <strong>Example — Single filer, taxable income $150,000:</strong> Falls in $103,350–$197,300 bracket.
        Tax = $17,651.00 + 24% × ($150,000 − $103,350) = $17,651 + 24% × $46,650 = $17,651 + $11,196 = <strong>$28,847</strong>.
      </Note>
    </Box>
  ),
};
