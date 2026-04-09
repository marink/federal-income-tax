'use client';
import Box from '@mui/material/Box';
import SectionHeader from '@/components/ui/SectionHeader';
import LineField from '@/components/ui/LineField';
import { useTaxForm } from '@/context/TaxFormContext';

export default function TotalIncomeAGISection() {
  const { form, computed, setField } = useTaxForm();
  return (
    <Box>
      <SectionHeader title="Total Income and Adjusted Gross Income" />
      <LineField lineId="9"  label="Add lines 1z, 2b, 3b, 4b, 5b, 6b, 7a, and 8. This is your total income"      helpKey="line9"  value={computed.line9}  computed highlight="total" />
      <LineField lineId="10" label="Adjustments to income from Schedule 1, line 26"                                helpKey="line10" value={form.line10}       onChange={v => setField('line10', v)} />
      <LineField lineId="11" label="Subtract line 10 from line 9. This is your adjusted gross income (AGI)"       helpKey="line11" value={computed.line11} computed highlight="total" />
    </Box>
  );
}
