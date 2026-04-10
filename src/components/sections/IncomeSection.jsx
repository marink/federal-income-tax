'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import SectionHeader from '@/components/ui/SectionHeader';
import LineField from '@/components/ui/LineField';
import { useTaxForm } from '@/context/TaxFormContext';

export default function IncomeSection() {
  const { form, computed, setField } = useTaxForm();
  const hasW2s     = (form.w2s      || []).length > 0;
  const hasInt1099s = (form.int1099s || []).length > 0;

  return (
    <Box>
      <SectionHeader
        title="Income"
        subtitle={hasW2s
          ? `W-2 data loaded from Documents panel (${form.w2s.length} W-2${form.w2s.length > 1 ? 's' : ''}). Line 1a auto-calculated.`
          : 'Attach Form(s) W-2 here. Or use the Documents panel to enter W-2s directly.'}
        inlineSubtitle
      />

      <LineField lineId="1a"
        label={hasW2s ? 'Total W-2 wages, box 1 (auto-calculated from Documents → W-2 forms)' : 'Total amount from Form(s) W-2, box 1 (wages, salaries, tips, etc.)'}
        helpKey="line1a"
        value={hasW2s ? computed.line1a : form.line1a}
        onChange={hasW2s ? undefined : v => setField('line1a', v)}
        computed={hasW2s}
      />
      <LineField lineId="1b" label="Household employee wages not reported on Form(s) W-2"                 helpKey="line1b" value={form.line1b}  onChange={v => setField('line1b', v)} indent={1} />
      <LineField lineId="1c" label="Tip income not reported on line 1a"                                   helpKey="line1c" value={form.line1c}  onChange={v => setField('line1c', v)} indent={1} />
      <LineField lineId="1d" label="Medicaid waiver payments not reported on Form(s) W-2"                 helpKey="line1d" value={form.line1d}  onChange={v => setField('line1d', v)} indent={1} />
      <LineField lineId="1e" label="Taxable dependent care benefits from Form 2441, line 26"              helpKey="line1e" value={form.line1e}  onChange={v => setField('line1e', v)} indent={1} />
      <LineField lineId="1f" label="Employer-provided adoption benefits from Form 8839, line 31"          helpKey="line1f" value={form.line1f}  onChange={v => setField('line1f', v)} indent={1} />
      <LineField lineId="1g" label="Wages from Form 8919, line 6"                                         helpKey="line1g" value={form.line1g}  onChange={v => setField('line1g', v)} indent={1} />
      <LineField lineId="1h" label="Other earned income (enter type and amount)"                          helpKey="line1h" value={form.line1h}  onChange={v => setField('line1h', v)} indent={1} />
      <LineField lineId="1z" label="Add lines 1a through 1h — Total wages"                                helpKey="line1z" value={computed.line1z} computed />

      <Box sx={{ bgcolor: '#f5f5f5', px: 2, py: 0.5, borderBottom: '1px solid #e0e0e0' }}>
        <Typography variant="caption" sx={{ color: '#555', fontStyle: 'italic' }}>Attach Schedule B if required</Typography>
      </Box>

      <LineField lineId="2a" label="Tax-exempt interest (do not include on line 2b)"                      helpKey="line2a" value={form.line2a}  onChange={v => setField('line2a', v)} />
      <LineField lineId="2b"
        label={hasInt1099s ? `Taxable interest (auto-calculated from Documents → 1099-INT forms, ${form.int1099s.length} form${form.int1099s.length > 1 ? 's' : ''})` : 'Taxable interest'}
        helpKey="line2b"
        value={hasInt1099s ? computed.line2b : form.line2b}
        onChange={hasInt1099s ? undefined : v => setField('line2b', v)}
        computed={hasInt1099s}
      />
      <LineField lineId="3a" label="Qualified dividends"                                                  helpKey="line3a" value={form.line3a}  onChange={v => setField('line3a', v)} />
      <LineField lineId="3b" label="Ordinary dividends (includes 3a)"                                     helpKey="line3b" value={form.line3b}  onChange={v => setField('line3b', v)} />
      <LineField lineId="4a" label="IRA distributions — Total amount"                                     helpKey="line4a" value={form.line4a}  onChange={v => setField('line4a', v)} />
      <LineField lineId="4b" label="IRA distributions — Taxable amount"                                   helpKey="line4b" value={form.line4b}  onChange={v => setField('line4b', v)} indent={1} />
      <LineField lineId="5a" label="Pensions and annuities — Total amount"                                helpKey="line5a" value={form.line5a}  onChange={v => setField('line5a', v)} />
      <LineField lineId="5b" label="Pensions and annuities — Taxable amount"                              helpKey="line5b" value={form.line5b}  onChange={v => setField('line5b', v)} indent={1} />
      <LineField lineId="6a" label="Social security benefits — Total amount (Form SSA-1099, box 5)"       helpKey="line6a" value={form.line6a}  onChange={v => setField('line6a', v)} />
      <LineField lineId="6b" label="Social security benefits — Taxable amount (calculated)"               helpKey="line6b" value={computed.line6b} computed />
      <LineField lineId="7a" label="Capital gain or (loss). Attach Schedule D if required"                helpKey="line7a" value={form.line7a}  onChange={v => setField('line7a', v)} />
      <LineField lineId="8"  label="Additional income from Schedule 1, line 10"                           helpKey="line8"  value={form.line8}   onChange={v => setField('line8', v)} />
    </Box>
  );
}
