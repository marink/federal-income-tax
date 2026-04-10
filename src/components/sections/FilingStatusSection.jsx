'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import RadioGroup from '@mui/material/RadioGroup';
import Radio from '@mui/material/Radio';
import Divider from '@mui/material/Divider';
import SectionHeader from '@/components/ui/SectionHeader';
import { useTaxForm } from '@/context/TaxFormContext';

const STATUSES = [
  { value: 'single', label: 'Single' },
  { value: 'mfj',    label: 'Married Filing Jointly' },
  { value: 'mfs',    label: 'Married Filing Separately' },
  { value: 'hoh',    label: 'Head of Household' },
  { value: 'qss',    label: 'Qualifying Surviving Spouse' },
];

export default function FilingStatusSection() {
  const { form, setField } = useTaxForm();

  return (
    <Box>
      {/* Filing Status */}
      <SectionHeader title="Filing Status" subtitle="Check only one box" inlineSubtitle />
      <Box sx={{ p: 2, borderBottom: '1px solid #e0e0e0' }}>
        <ToggleButtonGroup
          value={form.filingStatus} exclusive
          onChange={(_, v) => v && setField('filingStatus', v)}
          sx={{ flexWrap: 'wrap', gap: 0.5 }}
        >
          {STATUSES.map(s => (
            <ToggleButton key={s.value} value={s.value} size="small"
              sx={{ fontSize: '0.75rem', py: 0.5, px: 1.5, textTransform: 'none',
                border: '1px solid #bdbdbd !important', borderRadius: '4px !important' }}>
              {s.label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Box>

      {/* Standard Deduction Qualifiers */}
      <SectionHeader title="Additional Standard Deduction Qualifiers (Line 12d)" />
      <Box sx={{ p: 2, borderBottom: '1px solid #e0e0e0', display: 'flex', flexWrap: 'wrap' }}>
        {[
          ['youBornBefore1961',    'You were born before January 2, 1961'],
          ['youAreBlind',          'You are blind'],
          ['spouseBornBefore1961', 'Spouse was born before January 2, 1961'],
          ['spouseIsBlind',        'Spouse is blind'],
        ].map(([field, label]) => (
          <FormControlLabel key={field} sx={{ mr: 3 }}
            control={<Checkbox size="small" checked={!!form[field]} onChange={e => setField(field, e.target.checked)} />}
            label={<Typography variant="body2" sx={{ fontSize: '0.8rem' }}>{label}</Typography>}
          />
        ))}
        <Divider sx={{ width: '100%', my: 1 }} />
        {[
          ['someoneClaimsYouAsDependent', 'Someone can claim you (or your spouse) as a dependent (Line 12a)'],
          ['spouseItemizes',              'Spouse itemizes on a separate return (Line 12b)'],
          ['isDualStatusAlien',           'You were a dual-status alien (Line 12c)'],
        ].map(([field, label]) => (
          <FormControlLabel key={field} sx={{ mr: 3 }}
            control={<Checkbox size="small" checked={!!form[field]} onChange={e => setField(field, e.target.checked)} />}
            label={<Typography variant="body2" sx={{ fontSize: '0.8rem' }}>{label}</Typography>}
          />
        ))}
      </Box>

      {/* Digital Assets */}
      <SectionHeader title="Digital Assets" />
      <Box sx={{ p: 2 }}>
        <Typography variant="body2" sx={{ fontSize: '0.8rem', mb: 1 }}>
          At any time during 2025, did you receive, sell, exchange, or otherwise dispose of a digital asset?
        </Typography>
        <RadioGroup row value={form.digitalAssets} onChange={e => setField('digitalAssets', e.target.value)}>
          <FormControlLabel value="yes" control={<Radio size="small" />} label={<Typography variant="body2">Yes</Typography>} />
          <FormControlLabel value="no"  control={<Radio size="small" />} label={<Typography variant="body2">No</Typography>} />
        </RadioGroup>
      </Box>
    </Box>
  );
}
