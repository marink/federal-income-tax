'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import SectionHeader from '@/components/ui/SectionHeader';
import LineField from '@/components/ui/LineField';
import { useTaxForm } from '@/context/TaxFormContext';

export default function RefundSection() {
  const { form, computed, setField } = useTaxForm();
  const hasRefund = computed.line34 > 0;
  const hasOwed   = computed.line37 > 0;

  return (
    <Box>
      {hasRefund && (
        <>
          <SectionHeader title="Refund" subtitle={`You overpaid — $${computed.line34.toLocaleString()} to be refunded or applied`} inlineSubtitle />
          <LineField lineId="34"  label="If line 33 is more than line 24, this is the amount you overpaid" helpKey="line34" value={computed.line34} computed highlight="refund" />
          <LineField lineId="35a" label="Amount of line 34 you want refunded to you" helpKey="line34" value={form.line35a || computed.line34} onChange={v => setField('line35a', v)} highlight="refund" />

          <Box sx={{ px: 2, py: 1.5, borderBottom: '1px solid #e0e0e0', bgcolor: '#f1f8e9' }}>
            <Typography variant="caption" fontWeight={700} color="success.dark" sx={{ display: 'block', mb: 1 }}>
              Direct Deposit Information (Line 35b–35d) — Fastest way to receive your refund
            </Typography>
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
              <TextField size="small" label="Routing Number (9 digits)" value={form.routingNumber || ''} onChange={e => setField('routingNumber', e.target.value)} sx={{ width: 200 }} slotProps={{ htmlInput: { maxLength: 9 } }} />
              <TextField size="small" label="Account Number" value={form.accountNumber || ''} onChange={e => setField('accountNumber', e.target.value)} sx={{ width: 200 }} />
              <RadioGroup row value={form.accountType || 'checking'} onChange={e => setField('accountType', e.target.value)}>
                <FormControlLabel value="checking" control={<Radio size="small" />} label={<Typography variant="body2">Checking</Typography>} />
                <FormControlLabel value="savings"  control={<Radio size="small" />} label={<Typography variant="body2">Savings</Typography>} />
              </RadioGroup>
            </Box>
          </Box>

          <LineField lineId="36" label="Amount of line 34 you want applied to your 2026 estimated tax" helpKey="line34" value={form.line36 || ''} onChange={v => setField('line36', v)} />
        </>
      )}

      <SectionHeader title={hasOwed ? 'Amount You Owe' : 'Amount You Owe / Refund'} subtitle={hasOwed ? `Balance due: $${computed.line37.toLocaleString()}` : 'No balance due'} inlineSubtitle />

      {hasOwed && (
        <>
          <LineField lineId="37" label="Subtract line 33 from line 24. This is the amount you owe" helpKey="line37" value={computed.line37} computed highlight="owed" />
          <LineField lineId="38" label="Estimated tax penalty (see instructions)" helpKey="line38" value={computed.line38} computed />
          <Box sx={{ px: 2, py: 1, borderBottom: '1px solid #e0e0e0', bgcolor: '#fff8e1' }}>
            <Typography variant="caption" color="warning.dark">
              <strong>How to pay:</strong> IRS Direct Pay at IRS.gov/DirectPay (free) • Debit/Credit card at IRS.gov/Payments • Check payable to "United States Treasury" with SSN and "2025 Form 1040". Due by April 15, 2026.
            </Typography>
          </Box>
        </>
      )}

      {/* Prior year tax for penalty safe harbor */}
      <Box sx={{ px: 2, py: 1.5, borderBottom: '1px solid #e0e0e0', bgcolor: '#fafafa' }}>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
          Optional: Enter your 2024 total tax (Form 1040, line 24) to check estimated tax penalty safe harbor
        </Typography>
        <TextField size="small" label="2024 Total Tax (prior year)" value={form.priorYearTax || ''} onChange={e => setField('priorYearTax', e.target.value)} sx={{ width: 220 }}
          slotProps={{ input: { startAdornment: <Typography variant="body2" sx={{ mr: 0.5 }}>$</Typography> } }} />
      </Box>
    </Box>
  );
}
