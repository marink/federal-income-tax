// 2025 Federal Income Tax Calculation Engine
// Based on IRS Form 1040 and Instructions (Tax Year 2025)

export const FILING_STATUSES = {
  single: 'Single',
  mfj:    'Married Filing Jointly',
  mfs:    'Married Filing Separately',
  hoh:    'Head of Household',
  qss:    'Qualifying Surviving Spouse',
};

export const STANDARD_DEDUCTIONS_2025 = {
  single: 15750, mfj: 31500, mfs: 15750, hoh: 23625, qss: 31500,
};

// Additional SD per qualifying condition (born before 1/2/1961 OR blind)
const ADDITIONAL_SD = { single: 2000, mfj: 1600, mfs: 1600, hoh: 2000, qss: 1600 };

// 2025 tax brackets [min, max, rate]
const BRACKETS = {
  single: [[0,11925,.10],[11925,48475,.12],[48475,103350,.22],[103350,197300,.24],[197300,250525,.32],[250525,626350,.35],[626350,Infinity,.37]],
  mfj:    [[0,23850,.10],[23850,96950,.12],[96950,206700,.22],[206700,394600,.24],[394600,501050,.32],[501050,751600,.35],[751600,Infinity,.37]],
  mfs:    [[0,11925,.10],[11925,48475,.12],[48475,103350,.22],[103350,197300,.24],[197300,250525,.32],[250525,375800,.35],[375800,Infinity,.37]],
  hoh:    [[0,17000,.10],[17000,64750,.12],[64750,103350,.22],[103350,197300,.24],[197300,250500,.32],[250500,626350,.35],[626350,Infinity,.37]],
  qss:    [[0,23850,.10],[23850,96950,.12],[96950,206700,.22],[206700,394600,.24],[394600,501050,.32],[501050,751600,.35],[751600,Infinity,.37]],
};

// 0% LTCG/QD thresholds
const LTCG_0_THRESHOLD = { single:48350, mfj:96700, mfs:48350, hoh:64750, qss:96700 };
// 20% LTCG/QD thresholds
const LTCG_20_THRESHOLD = { single:533400, mfj:600050, mfs:300000, hoh:566700, qss:600050 };

// CTC phase-out thresholds
const CTC_PHASEOUT = { mfj:400000, single:200000, mfs:200000, hoh:200000, qss:400000 };

// Additional Medicare Tax thresholds (Form 8959)
const AMT_THRESHOLD = { single:200000, mfj:250000, mfs:125000, hoh:200000, qss:200000 };

// EIC parameters 2025 (estimated with inflation adjustment from 2024)
const EIC_PARAMS = {
  //  [phaseInRate, maxCredit, phaseInEnd, phaseOutStart_single, phaseOutStart_mfj, phaseOutRate]
  0:  [0.0765, 650,   10620, 10620, 17730, 0.0765],
  1:  [0.3400, 4328,  23350, 23350, 30470, 0.1598],
  2:  [0.4000, 7152,  23350, 23350, 30470, 0.2106],
  3:  [0.4500, 8046,  23350, 23350, 30470, 0.2106],
};

// ─── Core helpers ────────────────────────────────────────────────────────────

export function num(v) {
  const n = parseFloat(String(v).replace(/,/g,''));
  return isNaN(n) ? 0 : n;
}

export function round2(v) { return Math.round(num(v) * 100) / 100; }

function clamp(v) { return Math.max(0, v); }

// ─── Regular income tax (marginal brackets) ──────────────────────────────────

export function calculateRegularTax(taxableIncome, filingStatus) {
  const income = clamp(num(taxableIncome));
  if (income === 0) return 0;
  const brackets = BRACKETS[filingStatus] || BRACKETS.single;
  let tax = 0;
  for (const [min, max, rate] of brackets) {
    if (income <= min) break;
    tax += (Math.min(income, max) - min) * rate;
  }
  return round2(tax);
}

// ─── Qualified Dividends & Capital Gain Tax Worksheet (Line 16) ─────────────

export function calculateQDCGTax(taxableIncome, qualifiedDividends, ltcg, filingStatus) {
  const income = clamp(num(taxableIncome));
  const qd     = clamp(num(qualifiedDividends));
  const cg     = clamp(num(ltcg));          // net LTCG from Schedule D line 15+16
  const prefIncome = Math.min(qd + cg, income);
  const ordinaryIncome = clamp(income - prefIncome);
  const thresh0  = LTCG_0_THRESHOLD[filingStatus]  || LTCG_0_THRESHOLD.single;
  const thresh20 = LTCG_20_THRESHOLD[filingStatus] || LTCG_20_THRESHOLD.single;

  // Ordinary income tax
  const ordTax = calculateRegularTax(ordinaryIncome, filingStatus);

  // 0% bucket
  const room0   = clamp(thresh0 - ordinaryIncome);
  const at0     = Math.min(prefIncome, room0);
  // 15% bucket
  const room20  = clamp(thresh20 - Math.max(ordinaryIncome, thresh0));
  const at15    = Math.min(prefIncome - at0, room20);
  // 20% remainder
  const at20    = clamp(prefIncome - at0 - at15);

  return round2(ordTax + at15 * 0.15 + at20 * 0.20);
}

// ─── Standard deduction ──────────────────────────────────────────────────────

export function calculateStandardDeduction(filingStatus, { youBorn1961, youBlind, spouseBorn1961, spouseBlind, isDependent, spouseItemizes, isDualStatus, earnedIncome } = {}) {
  const fs = filingStatus || 'single';
  if (spouseItemizes || isDualStatus) return 0;

  const base = STANDARD_DEDUCTIONS_2025[fs] || 15750;
  const addl = ADDITIONAL_SD[fs] || 1600;

  if (isDependent) {
    // Dependent standard deduction worksheet
    const ei = clamp(num(earnedIncome));
    const depBase = Math.max(1350, Math.min(ei + 450, base));
    let depAdditional = 0;
    if (youBorn1961) depAdditional += addl;
    if (youBlind)    depAdditional += addl;
    return depBase + depAdditional;
  }

  let conditions = 0;
  if (youBorn1961)   conditions++;
  if (youBlind)      conditions++;
  if (['mfj','mfs','qss'].includes(fs)) {
    if (spouseBorn1961) conditions++;
    if (spouseBlind)    conditions++;
  }
  return base + conditions * addl;
}

// ─── Taxable Social Security Benefits ────────────────────────────────────────

export function calculateTaxableSS(agi, taxExemptInterest, ssTotal, filingStatus, livedApartAllYear) {
  const ss = clamp(num(ssTotal));
  if (ss === 0) return 0;

  const combined = clamp(num(agi)) + clamp(num(taxExemptInterest)) + ss * 0.5;
  const isMFSTogther = filingStatus === 'mfs' && !livedApartAllYear;

  let threshold1, threshold2;
  if (filingStatus === 'mfj') { threshold1 = 32000; threshold2 = 44000; }
  else if (isMFSTogther)      { threshold1 = 0;     threshold2 = 0;     }
  else                         { threshold1 = 25000; threshold2 = 34000; }

  if (combined <= threshold1) return 0;

  const provisional = ss * 0.85;
  if (combined <= threshold2) {
    // Up to 50%
    const excess = combined - threshold1;
    return Math.min(ss * 0.50, excess * 0.50);
  }
  // Up to 85%
  const mid = Math.min(threshold2 - threshold1, ss * 0.50) * 0.50;
  const upper = (combined - threshold2) * 0.85;
  return Math.min(round2(mid + upper), provisional);
}

// ─── Child Tax Credit ─────────────────────────────────────────────────────────

export function calculateCTC(numQualifyingChildren, agi, filingStatus) {
  if (numQualifyingChildren <= 0) return 0;
  const threshold = CTC_PHASEOUT[filingStatus] || 200000;
  const excess = clamp(num(agi) - threshold);
  const reductionUnits = Math.ceil(excess / 1000);
  const maxCredit = numQualifyingChildren * 2200;
  return clamp(maxCredit - reductionUnits * 50);
}

// ─── Earned Income Credit (simplified 2025) ──────────────────────────────────

export function calculateEIC(earnedIncome, agi, filingStatus, numQualChildren, investmentIncome) {
  const ei  = clamp(num(earnedIncome));
  const adjGross = clamp(num(agi));
  const invest = clamp(num(investmentIncome));

  // Disqualifications
  if (invest > 11950) return 0;
  if (['mfs'].includes(filingStatus)) return 0;

  const children = Math.min(numQualChildren, 3);
  const p = EIC_PARAMS[children];
  if (!p) return 0;

  const [phaseInRate, maxCredit, phaseInEnd, phaseOutStartS, phaseOutStartMFJ, phaseOutRate] = p;

  // Phase-in (based on earned income)
  const phaseInCredit = Math.min(ei * phaseInRate, maxCredit);

  // Determine phase-out start based on filing status
  const poStart = (filingStatus === 'mfj') ? phaseOutStartMFJ : phaseOutStartS;
  const baseIncome = Math.max(ei, adjGross);

  if (baseIncome <= poStart) return round2(phaseInCredit);

  // Phase-out
  const excess = baseIncome - poStart;
  const reduction = excess * phaseOutRate;
  return round2(Math.max(0, phaseInCredit - reduction));
}

// ─── Additional Medicare Tax (Form 8959) ─────────────────────────────────────

// 0.9% on combined Medicare wages (W-2 Box 5) above the filing-status threshold
export function calculateAdditionalMedicareTax(w2s, filingStatus) {
  const totalBox5 = (w2s || []).reduce((s, w) => s + num(w.box5), 0);
  const threshold = AMT_THRESHOLD[filingStatus] || 200000;
  return round2(Math.max(0, totalBox5 - threshold) * 0.009);
}

// ─── Form 2441 — Child and Dependent Care Credit ─────────────────────────────

// IRS credit rate table (Form 2441 Line 8, 2025)
// 35% for AGI ≤ $15,000; drops 1% per $2,000; floor at 20% for AGI > $43,000
export function getForm2441Rate(agi) {
  const a = clamp(num(agi));
  if (a >= 43000) return 0.20;
  if (a <= 15000) return 0.35;
  const steps = Math.ceil((a - 15000) / 2000);
  return Math.max(0.20, 0.35 - steps * 0.01);
}

// persons: array of { qualifyingExpenses }, dcap: employer DCAP (W-2 Box 10), agi: AGI (line 11)
export function calculateForm2441Credit(persons, dcap, agi) {
  const n = (persons || []).length;
  if (n === 0) return 0;
  const totalExp = (persons || []).reduce((s, p) => s + num(p.qualifyingExpenses), 0);
  const expCap   = n >= 2 ? 6000 : 3000;
  const eligible = clamp(Math.min(totalExp, expCap) - num(dcap));
  return round2(eligible * getForm2441Rate(agi));
}

// ─── Estimated Tax Penalty (simplified) ──────────────────────────────────────

export function calculatePenalty(totalTax, totalPayments, priorYearTax, agi) {
  const tax = num(totalTax);
  const payments = num(totalPayments);
  const balance = clamp(tax - payments);
  if (balance < 1000) return 0;
  // Safe harbor check: 100% of prior year tax (110% if prior AGI > 150k)
  const safeHarborRate = num(agi) > 150000 ? 1.10 : 1.00;
  if (payments >= tax * 0.90) return 0;
  if (payments >= num(priorYearTax) * safeHarborRate) return 0;
  // Rough penalty estimate: ~5% of underpayment
  return round2(balance * 0.05);
}

// ─── Master calculation function ─────────────────────────────────────────────

export function computeAllLines(form) {
  // (form2441Credit is computed after AGI is known — see below)
  const fs = form.filingStatus || 'single';

  // ── W-2 aggregations (override manual fields when W-2s are present) ─────────
  const w2s = form.w2s || [];
  const line1a  = w2s.length > 0 ? round2(w2s.reduce((s, w) => s + num(w.box1), 0)) : num(form.line1a);
  const line25a = w2s.length > 0 ? round2(w2s.reduce((s, w) => s + num(w.box2), 0)) : num(form.line25a);

  // ── 1099-INT aggregations (override manual fields when entries are present) ──
  const int1099s = form.int1099s || [];
  const line2b  = int1099s.length > 0 ? round2(int1099s.reduce((s, e) => s + num(e.box1), 0)) : num(form.line2b);
  const line25b = int1099s.length > 0 ? round2(int1099s.reduce((s, e) => s + num(e.box4), 0)) : num(form.line25b);

  // ── Income ──────────────────────────────────────────────────────────────────
  const line1z = round2(line1a+num(form.line1b)+num(form.line1c)+num(form.line1d)+num(form.line1e)+num(form.line1f)+num(form.line1g)+num(form.line1h));

  const line6b_raw = calculateTaxableSS(
    0, num(form.line2a), num(form.line6a), fs, form.livedApartAllYear
  );
  // We'll recalculate 6b after we know AGI; for now use provisional (no AGI yet)
  const line9_provisional = round2(line1z + line2b + num(form.line3b) + num(form.line4b) + num(form.line5b) + line6b_raw + num(form.line7a) + num(form.line8));
  const line10_prov = num(form.line10);
  const line11_prov = clamp(round2(line9_provisional - line10_prov));

  // Recalculate SS with real AGI (excluding SS itself)
  const agiNoSS = round2(line1z + line2b + num(form.line3b) + num(form.line4b) + num(form.line5b) + num(form.line7a) + num(form.line8) - line10_prov);
  const line6b = round2(calculateTaxableSS(agiNoSS, num(form.line2a), num(form.line6a), fs, form.livedApartAllYear));

  const line9  = round2(line1z + line2b + num(form.line3b) + num(form.line4b) + num(form.line5b) + line6b + num(form.line7a) + num(form.line8));
  const line11 = clamp(round2(line9 - num(form.line10)));

  // ── Deductions ──────────────────────────────────────────────────────────────
  const sdOptions = {
    youBorn1961:   form.youBornBefore1961,
    youBlind:      form.youAreBlind,
    spouseBorn1961:form.spouseBornBefore1961,
    spouseBlind:   form.spouseIsBlind,
    isDependent:   form.someoneClaimsYouAsDependent,
    spouseItemizes:form.spouseItemizes,
    isDualStatus:  form.isDualStatusAlien,
    earnedIncome:  line1z,
  };
  const standardDeduction = calculateStandardDeduction(fs, sdOptions);
  const line12e = form.useItemizedDeductions ? clamp(num(form.line12e_itemized)) : standardDeduction;
  const line13a = clamp(num(form.line13a));
  const line13b = clamp(num(form.line13b));
  const line14  = round2(line12e + line13a + line13b);
  const line15  = clamp(round2(line11 - line14));

  // ── Tax ─────────────────────────────────────────────────────────────────────
  const hasQDorCG = num(form.line3a) > 0 || num(form.line7a) > 0;
  const line16 = hasQDorCG
    ? calculateQDCGTax(line15, num(form.line3a), Math.max(0, num(form.line7a)), fs)
    : calculateRegularTax(line15, fs);

  const line17  = clamp(num(form.line17));
  const line18  = round2(line16 + line17);

  // CTC auto-calculation if user enables it
  const numChildren = form.dependents ? form.dependents.filter(d => d.ctc).length : 0;
  const ctcAuto = form.autoCTC ? calculateCTC(numChildren, line11, fs) : 0;
  const line19  = form.autoCTC ? ctcAuto : clamp(num(form.line19));

  const form2441Persons = form.form2441Persons || [];
  const form2441Credit  = form2441Persons.length > 0
    ? calculateForm2441Credit(form2441Persons, form.form2441Dcap, line11)
    : 0;
  const line20  = form2441Persons.length > 0 ? form2441Credit : clamp(num(form.line20));
  const line21  = round2(line19 + line20);
  const line22  = clamp(round2(line18 - line21));
  const additionalMedicareTax = w2s.length > 0 ? calculateAdditionalMedicareTax(w2s, fs) : 0;
  const line23  = w2s.length > 0 ? additionalMedicareTax : clamp(num(form.line23));
  const line24  = round2(line22 + line23);

  // ── Payments ────────────────────────────────────────────────────────────────
  const line25d = round2(line25a + line25b + num(form.line25c));
  const line26  = clamp(num(form.line26));

  // EIC auto-calculation
  const investmentIncome = line2b + num(form.line3b) + Math.max(0, num(form.line7a));
  const eicAuto = form.autoEIC
    ? calculateEIC(line1z, line11, fs, form.numEICChildren ?? 0, investmentIncome)
    : 0;
  const line27a = form.autoEIC ? eicAuto : clamp(num(form.line27a));

  const line28  = clamp(num(form.line28));
  const line29  = clamp(num(form.line29));
  const line30  = clamp(num(form.line30));
  const line31  = clamp(num(form.line31));
  const line32  = round2(line27a + line28 + line29 + line30 + line31);
  const line33  = round2(line25d + line26 + line32);

  // ── Refund / Owed ───────────────────────────────────────────────────────────
  const line34  = clamp(round2(line33 - line24));
  const line37  = clamp(round2(line24 - line33));
  const line38  = calculatePenalty(line24, line33, num(form.priorYearTax), line11);

  // ── Effective rates ─────────────────────────────────────────────────────────
  const effectiveRate = line9 > 0 ? round2((line24 / line9) * 100) : 0;
  const marginalRate  = getMarginalRate(line15, fs);

  return {
    line1a, line25a,
    line2b, line25b,
    form2441Credit,
    line1z, line6b, line9, line10: num(form.line10), line11,
    standardDeduction, line12e, line13a, line13b, line14, line15,
    line16, line17, line18, line19, line20, line21, line22, line23, line24,
    additionalMedicareTax,
    line25d, line26, line27a, line28, line29, line30, line31, line32, line33,
    line34, line37, line38,
    effectiveRate, marginalRate,
    ctcAuto, eicAuto,
  };
}

function getMarginalRate(taxableIncome, filingStatus) {
  const income = clamp(num(taxableIncome));
  const brackets = BRACKETS[filingStatus] || BRACKETS.single;
  for (const [min, max, rate] of [...brackets].reverse()) {
    if (income > min) return Math.round(rate * 100);
  }
  return 10;
}
