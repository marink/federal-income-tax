# Federal Income Tax (Form 1040) — 2025 Instructions Reference

> Source: IRS Form 1040 Instructions (Tax Year 2025, Publication date Feb 25, 2026)  
> These docs are organized to serve both as a human-readable reference and as help-content chunks for individual form fields.

---

## Table of Contents

| Section | File | Page |
|---|---|---|
| [What's New](./01-whats-new.md) | `01-whats-new.md` | 6 |
| [Filing Requirements](./02-filing-requirements/README.md) | `02-filing-requirements/` | 8 |
| — Do You Have To File? | `02-filing-requirements/do-you-have-to-file.md` | 8 |
| — When and Where Should You File? | `02-filing-requirements/when-and-where-to-file.md` | 8 |
| [Line Instructions](./03-line-instructions/README.md) | `03-line-instructions/` | 12 |
| — Name and Address | `03-line-instructions/name-and-address.md` | 12 |
| — Social Security Number (SSN) | `03-line-instructions/ssn.md` | 12 |
| — Filing Status | `03-line-instructions/filing-status.md` | 13 |
| — Dependents | `03-line-instructions/dependents.md` | 17 |
| — Income (Lines 1a–8) | `03-line-instructions/income/` | 23 |
| — Total Income & AGI (Lines 9–11) | `03-line-instructions/total-income-agi/` | 33 |
| — Tax and Credits (Lines 12–24) | `03-line-instructions/tax-and-credits/` | 33 |
| — Payments (Lines 25–33) | `03-line-instructions/payments/` | 39 |
| — Refund (Lines 34–36) | `03-line-instructions/refund/` | 61 |
| — Amount You Owe (Lines 37–38) | `03-line-instructions/amount-you-owe/` | 63 |
| — Sign Your Return | `03-line-instructions/sign-your-return.md` | 65 |
| [Assemble Your Return](./04-assemble-your-return.md) | `04-assemble-your-return.md` | 67 |
| [2025 Tax Table & Computation Worksheet](./05-tax-table-2025.md) | `05-tax-table-2025.md` | 68 |
| [General Information](./06-general-information.md) | `06-general-information.md` | 81 |
| [How To Get Tax Help](./07-how-to-get-tax-help.md) | `07-how-to-get-tax-help.md` | 83 |
| [Refund Information](./08-refund-information.md) | `08-refund-information.md` | 87 |
| [Schedule 1 Instructions](./09-schedules/schedule-1/README.md) | `09-schedules/schedule-1/` | 88 |
| [Schedule 1-A Instructions](./09-schedules/schedule-1a/README.md) | `09-schedules/schedule-1a/` | 101 |
| [Schedule 2 Instructions](./09-schedules/schedule-2/README.md) | `09-schedules/schedule-2/` | 111 |
| [Schedule 3 Instructions](./09-schedules/schedule-3/README.md) | `09-schedules/schedule-3/` | 115 |

---

## How These Docs Are Used in the App

Each individual line file (e.g., `03-line-instructions/income/line-1a.md`) is loaded as **help tooltip content** when a user:
- Right-clicks a form field
- Clicks a `?` help button next to a line

The content is written to match exactly the IRS wording so users can read the authoritative instruction without leaving the app.

---

## Key 2025 Numbers at a Glance

### Standard Deductions
| Filing Status | Amount |
|---|---|
| Single | $15,750 |
| Married Filing Jointly / Qualifying Surviving Spouse | $31,500 |
| Head of Household | $23,625 |
| Married Filing Separately | $15,750 |

### 2025 Tax Brackets (Ordinary Income)
| Rate | Single | MFJ / QSS | MFS | HOH |
|---|---|---|---|---|
| 10% | $0 – $11,925 | $0 – $23,850 | $0 – $11,925 | $0 – $17,000 |
| 12% | $11,926 – $48,475 | $23,851 – $96,950 | $11,926 – $48,475 | $17,001 – $64,750 |
| 22% | $48,476 – $103,350 | $96,951 – $206,700 | $48,476 – $103,350 | $64,751 – $103,350 |
| 24% | $103,351 – $197,300 | $206,701 – $394,600 | $103,351 – $197,300 | $103,351 – $197,300 |
| 32% | $197,301 – $250,525 | $394,601 – $501,050 | $197,301 – $250,525 | $197,301 – $250,500 |
| 35% | $250,526 – $626,350 | $501,051 – $751,600 | $250,526 – $375,800 | $250,501 – $626,350 |
| 37% | Over $626,350 | Over $751,600 | Over $375,800 | Over $626,350 |

### 0%/15%/20% Capital Gains Thresholds (2025)
| Rate | Single | MFJ / QSS | HOH | MFS |
|---|---|---|---|---|
| 0% | Up to $48,350 | Up to $96,700 | Up to $64,750 | Up to $48,350 |
| 15% | $48,351 – $533,400 | $96,701 – $600,050 | $64,751 – $566,700 | $48,351 – $300,000 |
| 20% | Over $533,400 | Over $600,050 | Over $566,700 | Over $300,000 |

### Child Tax Credit (2025)
- Maximum CTC: **$2,200** per qualifying child
- Maximum refundable (ACTC): **$1,700** per qualifying child

### EIC Income Limits (2025)
| Children with valid SSNs | Single/MFS limit | MFJ limit |
|---|---|---|
| 0 | $19,104 | $26,214 |
| 1 | $50,434 | $57,554 |
| 2 | $57,310 | $64,430 |
| 3+ | $61,555 | $68,675 |

### QBI Deduction Threshold (Section 199A)
- Taxable income ≤ $197,300 (≤ $394,600 MFJ) → use Form 8995  
- Above those thresholds → use Form 8995-A
