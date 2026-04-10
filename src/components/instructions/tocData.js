export const PDF  = 'https://www.irs.gov/pub/irs-pdf/i1040gi.pdf';
export const BASE = 'https://www.irs.gov/instructions/i1040gi';
export const pdfPage = (n) => `${PDF}#page=${n}`;

// Tree used by both the sidebar and the panel
export const TOC_GROUPS = [
  {
    id: 'whats-new',
    label: "What's New & Reminders",
    color: '#7b1fa2',
    pdfPage: 2,
    items: [
      { id: 'whats-new-2025',  label: "What's New for 2025",              pdfPage: 2  },
      { id: 'reminders',       label: 'Reminders',                         pdfPage: 3  },
      { id: 'helpful-hints',   label: 'Helpful Hints at a Glance',         pdfPage: 4  },
    ],
  },
  {
    id: 'filing-req',
    label: 'Filing Requirements',
    color: '#1565c0',
    pdfPage: 7,
    items: [
      { id: 'who-must-file',   label: 'Who Must File (Charts A–C)',        pdfPage: 7  },
      { id: 'when-where',      label: 'When & Where to File',              pdfPage: 11 },
      { id: 'extension',       label: 'Extension of Time to File',         pdfPage: 11 },
    ],
  },
  {
    id: 'filing-status',
    label: 'Filing Status',
    color: '#2e7d32',
    pdfPage: 16,
    items: [
      { id: 'fs-single',       label: 'Single',                            pdfPage: 16 },
      { id: 'fs-mfj',          label: 'Married Filing Jointly',            pdfPage: 16 },
      { id: 'fs-mfs',          label: 'Married Filing Separately',         pdfPage: 17 },
      { id: 'fs-hoh',          label: 'Head of Household',                 pdfPage: 17 },
      { id: 'fs-qss',          label: 'Qualifying Surviving Spouse',       pdfPage: 18 },
      { id: 'digital-assets',  label: 'Digital Assets Question',           pdfPage: 18 },
    ],
  },
  {
    id: 'dependents',
    label: 'Dependents',
    color: '#2e7d32',
    pdfPage: 19,
    items: [
      { id: 'dep-qualifying-child',    label: 'Qualifying Child',                  pdfPage: 19 },
      { id: 'dep-qualifying-relative', label: 'Qualifying Relative',               pdfPage: 20 },
      { id: 'dep-divorced-parents',    label: 'Children of Divorced Parents',      pdfPage: 21 },
    ],
  },
  {
    id: 'income',
    label: 'Income — Lines 1a–8',
    color: '#e65100',
    pdfPage: 22,
    items: [
      { id: 'line1a',   label: 'Line 1a — W-2 Wages',                     pdfPage: 22 },
      { id: 'line1bh',  label: 'Lines 1b–1h — Other Earned Income',       pdfPage: 23 },
      { id: 'line2',    label: 'Lines 2a–2b — Interest Income',            pdfPage: 26 },
      { id: 'line3',    label: 'Lines 3a–3b — Dividends',                  pdfPage: 27 },
      { id: 'line4',    label: 'Lines 4a–4b — IRA Distributions',          pdfPage: 27 },
      { id: 'line5',    label: 'Lines 5a–5b — Pensions & Annuities',       pdfPage: 28 },
      { id: 'line6',    label: 'Lines 6a–6b — Social Security Benefits',   pdfPage: 29 },
      { id: 'line7',    label: 'Line 7 — Capital Gains or Losses',         pdfPage: 30 },
      { id: 'line8',    label: 'Line 8 — Other Income (Schedule 1)',       pdfPage: 32 },
    ],
  },
  {
    id: 'agi',
    label: 'Total Income & AGI — Lines 9–11',
    color: '#e65100',
    pdfPage: 32,
    items: [
      { id: 'line9',    label: 'Line 9 — Total Income',                    pdfPage: 32 },
      { id: 'line10',   label: 'Line 10 — Above-the-Line Adjustments',     pdfPage: 33 },
      { id: 'line11',   label: 'Line 11 — Adjusted Gross Income (AGI)',    pdfPage: 33 },
    ],
  },
  {
    id: 'tax-credits',
    label: 'Tax and Credits — Lines 12–24',
    color: '#b71c1c',
    pdfPage: 33,
    items: [
      { id: 'line12',   label: 'Lines 12a–12e — Standard / Itemized Ded.', pdfPage: 33 },
      { id: 'line13',   label: 'Line 13 — QBI Deduction',                  pdfPage: 35 },
      { id: 'line15',   label: 'Line 15 — Taxable Income',                 pdfPage: 35 },
      { id: 'line16',   label: 'Line 16 — Tax Computation',                pdfPage: 35 },
      { id: 'line17',   label: 'Line 17 — Alternative Minimum Tax',        pdfPage: 36 },
      { id: 'line19',   label: 'Line 19 — Child Tax Credit',               pdfPage: 37 },
      { id: 'line24',   label: 'Lines 20–24 — Other Credits & Total Tax',  pdfPage: 38 },
    ],
  },
  {
    id: 'payments',
    label: 'Payments — Lines 25–33',
    color: '#1b5e20',
    pdfPage: 40,
    items: [
      { id: 'line25',   label: 'Line 25 — Federal Tax Withheld',           pdfPage: 40 },
      { id: 'line26',   label: 'Line 26 — Estimated Tax Payments',         pdfPage: 41 },
      { id: 'line27',   label: 'Lines 27a–27c — Earned Income Credit',     pdfPage: 41 },
      { id: 'line28',   label: 'Line 28 — Additional Child Tax Credit',    pdfPage: 43 },
      { id: 'line29',   label: 'Line 29 — American Opportunity Credit',    pdfPage: 43 },
    ],
  },
  {
    id: 'refund',
    label: 'Refund / Amount You Owe — Lines 34–38',
    color: '#1b5e20',
    pdfPage: 44,
    items: [
      { id: 'line34',   label: 'Lines 34–36 — Refund & Direct Deposit',    pdfPage: 44 },
      { id: 'line37',   label: 'Line 37 — Amount You Owe',                  pdfPage: 45 },
      { id: 'line38',   label: 'Line 38 — Estimated Tax Penalty',           pdfPage: 46 },
    ],
  },
  {
    id: 'sched1a',
    label: 'Schedule 1-A — New 2025 Deductions',
    color: '#4527a0',
    badge: 'New',
    pdfPage: 85,
    items: [
      { id: 's1a-tips',     label: 'Part II — No Tax on Tips',                 pdfPage: 85 },
      { id: 's1a-ot',       label: 'Part III — No Tax on Overtime',            pdfPage: 87 },
      { id: 's1a-car',      label: 'Part IV — No Tax on Car Loan Interest',    pdfPage: 89 },
      { id: 's1a-senior',   label: 'Part V — Enhanced Deduction (Seniors 65+)',pdfPage: 91 },
    ],
  },
  {
    id: 'sched1',
    label: 'Schedule 1 — Additional Income & Adjustments',
    color: '#4527a0',
    pdfPage: 77,
    items: [
      { id: 's1-income',    label: 'Additional Income (Lines 1–10)',            pdfPage: 77 },
      { id: 's1-hsa',       label: 'HSA Deduction (Line 13)',                   pdfPage: 79 },
      { id: 's1-se',        label: 'Self-Employment Tax / Plans (Lines 15–17)', pdfPage: 80 },
      { id: 's1-ira',       label: 'IRA Deduction (Line 20)',                   pdfPage: 81 },
      { id: 's1-student',   label: 'Student Loan Interest (Line 21)',           pdfPage: 83 },
    ],
  },
  {
    id: 'sched2',
    label: 'Schedule 2 — Additional Taxes',
    color: '#b71c1c',
    pdfPage: 93,
    items: [
      { id: 's2-amt',       label: 'Line 2 — Alternative Minimum Tax',         pdfPage: 93 },
      { id: 's2-se',        label: 'Line 4 — Self-Employment Tax',              pdfPage: 93 },
      { id: 's2-niit',      label: 'Line 12 — Net Investment Income Tax',       pdfPage: 95 },
      { id: 's2-addl-med',  label: 'Line 11 — Additional Medicare Tax',        pdfPage: 95 },
    ],
  },
  {
    id: 'sched3',
    label: 'Schedule 3 — Additional Credits & Payments',
    color: '#1b5e20',
    pdfPage: 96,
    items: [
      { id: 's3-ftc',       label: 'Line 1 — Foreign Tax Credit',              pdfPage: 96 },
      { id: 's3-depcare',   label: 'Line 2 — Child & Dependent Care Credit',   pdfPage: 96 },
      { id: 's3-edu',       label: 'Line 3 — Education Credits',               pdfPage: 97 },
      { id: 's3-saver',     label: "Line 4 — Saver's Credit",                  pdfPage: 97 },
      { id: 's3-energy',    label: 'Line 5 — Residential Energy Credits',      pdfPage: 97 },
    ],
  },
  {
    id: 'general',
    label: 'General Information',
    color: '#37474f',
    pdfPage: 99,
    items: [
      { id: 'common-mistakes', label: 'How to Avoid Common Mistakes',          pdfPage: 99  },
      { id: 'penalties',       label: 'Interest and Penalties',                pdfPage: 100 },
      { id: 'amended',         label: 'Amended Return (Form 1040-X)',           pdfPage: 101 },
      { id: 'tax-help',        label: 'How to Get Tax Help',                   pdfPage: 102 },
    ],
  },
  {
    id: 'taxtable',
    label: 'Tax Tables & Rate Schedules',
    color: '#37474f',
    pdfPage: 47,
    items: [
      { id: 'tax-table',     label: 'Tax Table (income under $100,000)',       pdfPage: 47  },
      { id: 'tax-schedules', label: 'Tax Rate Schedules ($100,000 and over)',  pdfPage: 75  },
    ],
  },
];

// Flat map for quick lookup
export const TOC_FLAT = TOC_GROUPS.flatMap(g =>
  [{ ...g, isGroup: true }, ...g.items.map(i => ({ ...i, groupId: g.id }))]
);

export function findItem(id) {
  return TOC_FLAT.find(i => i.id === id);
}
