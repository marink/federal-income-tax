'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import Tooltip from '@mui/material/Tooltip';
import Chip from '@mui/material/Chip';
import SectionHeader from '@/components/ui/SectionHeader';
import LineField from '@/components/ui/LineField';
import { useTaxForm } from '@/context/TaxFormContext';
import { STANDARD_DEDUCTIONS_2025 } from '@/lib/taxCalculations';

export default function TaxCreditsSection() {
  const { form, computed, setField } = useTaxForm();
  const hasForm2441 = (form.form2441Persons || []).length > 0;
  const hasW2s = (form.w2s || []).length > 0;
  const sd = computed.standardDeduction;
  const sdLabel = STANDARD_DEDUCTIONS_2025[form.filingStatus] || 15750;

  return (
    <Box>
      <SectionHeader title="Tax and Credits" />

      {/* Standard deduction info box */}
      <Box sx={{ px: 2, py: 1, bgcolor: '#e3f2fd', borderBottom: '1px solid #bbdefb', display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
        <Typography variant="caption" fontWeight={700} sx={{ mr: 1 }}>2025 Standard Deduction:</Typography>
        {Object.entries(STANDARD_DEDUCTIONS_2025).map(([k, v]) => (
          <Chip key={k} size="small" variant={form.filingStatus === k ? 'filled' : 'outlined'} color="primary"
            label={`${k.toUpperCase()}: $${v.toLocaleString()}`} sx={{ fontSize: '0.68rem' }} />
        ))}
      </Box>

      <LineField lineId="11b" label="Amount from line 11a (adjusted gross income)"                          value={computed.line11} computed />

      {/* Itemized vs Standard toggle */}
      <Box sx={{ px: 2, py: 1, borderBottom: '1px solid #e0e0e0', display: 'flex', alignItems: 'center', gap: 2 }}>
        <FormControlLabel
          control={<Switch size="small" checked={form.useItemizedDeductions} onChange={e => setField('useItemizedDeductions', e.target.checked)} />}
          label={<Typography variant="body2" sx={{ fontSize: '0.8rem' }}>Use Itemized Deductions (Schedule A) instead of Standard Deduction</Typography>}
        />
        {!form.useItemizedDeductions && (
          <Chip size="small" color="success" variant="outlined" label={`Standard: $${sd.toLocaleString()}`} />
        )}
      </Box>

      {form.useItemizedDeductions
        ? <LineField lineId="12e" label="Itemized deductions from Schedule A" helpKey="line12e" value={form.line12e_itemized} onChange={v => setField('line12e_itemized', v)} />
        : <LineField lineId="12e" label={`Standard deduction — ${form.filingStatus?.toUpperCase()} $${sdLabel.toLocaleString()} (adjusted for age/blind checkboxes)`} helpKey="line12e" value={computed.line12e} computed />
      }

      <LineField lineId="13a" label="Qualified business income deduction (Section 199A) — Form 8995 or 8995-A"  helpKey="line13a" value={form.line13a} onChange={v => setField('line13a', v)} indent={1} />
      <LineField lineId="13b" label="Additional deductions from Schedule 1-A, line 38 (tips, overtime, car loan, seniors)" helpKey="line13b" value={form.line13b} onChange={v => setField('line13b', v)} indent={1} />
      <LineField lineId="14"  label="Add lines 12e, 13a, and 13b"                                              value={computed.line14} computed />
      <LineField lineId="15"  label="Subtract line 14 from line 11b. This is your taxable income"              helpKey="line15" value={computed.line15} computed highlight="total" />
      <LineField lineId="16"  label="Tax (see instructions — uses Tax Table, Tax Computation Worksheet, or QD/LTCG Worksheet)" helpKey="line16" value={computed.line16} computed />
      <LineField lineId="17"  label="Amount from Schedule 2, line 3 (AMT, advance PTC repayment)"              helpKey="line17" value={form.line17}  onChange={v => setField('line17', v)} />
      <LineField lineId="18"  label="Add lines 16 and 17"                                                      value={computed.line18} computed />

      {/* CTC auto-calc toggle */}
      <Box sx={{ px: 2, py: 0.75, borderBottom: '1px solid #e0e0e0', bgcolor: '#fffde7', display: 'flex', alignItems: 'center', gap: 2 }}>
        <FormControlLabel
          control={<Switch size="small" checked={form.autoCTC} onChange={e => setField('autoCTC', e.target.checked)} />}
          label={<Typography variant="body2" sx={{ fontSize: '0.8rem' }}>Auto-calculate Child Tax Credit from Dependents (Schedule 8812)</Typography>}
        />
        {form.autoCTC && computed.ctcAuto > 0 && (
          <Chip size="small" color="success" variant="outlined" label={`CTC: $${computed.ctcAuto.toLocaleString()}`} />
        )}
      </Box>

      {form.autoCTC
        ? <LineField lineId="19" label="Child tax credit / credit for other dependents (auto-calculated from dependents above)" helpKey="line19" value={computed.line19} computed />
        : <LineField lineId="19" label="Child tax credit / credit for other dependents from Schedule 8812" helpKey="line19" value={form.line19} onChange={v => setField('line19', v)} />
      }

      {hasForm2441
        ? <LineField lineId="20" label={`Child & Dependent Care Credit — Form 2441 → Schedule 3 Line 2 (auto-calculated, ${(form.form2441Persons||[]).length} qualifying person${form.form2441Persons.length > 1 ? 's' : ''})`} helpKey="line20" value={computed.line20} computed />
        : <LineField lineId="20" label="Amount from Schedule 3, line 8 (nonrefundable credits)" helpKey="line20" value={form.line20} onChange={v => setField('line20', v)} />
      }
      <LineField lineId="21" label="Add lines 19 and 20"                                                       value={computed.line21} computed />
      <LineField lineId="22" label="Subtract line 21 from line 18. If zero or less, enter -0-"                 value={computed.line22} computed />
      {hasW2s
        ? <LineField lineId="23" label={`Additional Medicare Tax — Form 8959 (0.9% on Medicare wages above threshold, auto-calculated)`} helpKey="line23" value={computed.line23} computed />
        : <LineField lineId="23" label="Other taxes, including self-employment tax, from Schedule 2, line 21" helpKey="line23" value={form.line23} onChange={v => setField('line23', v)} />
      }
      <LineField lineId="24" label="Add lines 22 and 23. This is your total tax"                               helpKey="line24" value={computed.line24} computed highlight="total" />
    </Box>
  );
}
