'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Tooltip from '@mui/material/Tooltip';
import Grid from '@mui/material/Grid';
import DataObjectIcon from '@mui/icons-material/DataObject';
import { useTaxForm } from '@/context/TaxFormContext';
import JsonDataDialog from '@/components/JsonDataDialog';

const STATUSES = [
  { value: 'single', label: 'Single' },
  { value: 'mfj',    label: 'Married Filing Jointly' },
  { value: 'mfs',    label: 'Married Filing Separately' },
  { value: 'hoh',    label: 'Head of Household' },
  { value: 'qss',    label: 'Qualifying Surviving Spouse' },
];

function SectionLabel({ children }) {
  return (
    <Typography variant="caption" sx={{
      display: 'block', fontWeight: 700, textTransform: 'uppercase',
      letterSpacing: 0.8, color: '#1a3a5c', fontSize: '0.65rem', mb: 0.75, mt: 2,
    }}>
      {children}
    </Typography>
  );
}

const TAXPAYER_FIELDS = ['filingStatus', 'firstName', 'lastName', 'middleInitial', 'ssn',
  'spouseFirstName', 'spouseLastName', 'spouseMiddleInitial', 'spouseSSN',
  'address', 'city', 'state', 'zip'];

export default function TaxpayerPanel() {
  const { form, setField, dispatch } = useTaxForm();
  const [jsonOpen, setJsonOpen] = useState(false);
  const showSpouse = ['mfj', 'mfs', 'qss'].includes(form.filingStatus);

  const taxpayerData = Object.fromEntries(TAXPAYER_FIELDS.map(k => [k, form[k] ?? '']));

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', px: 3, py: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 0.25 }}>
        <Box>
          <Typography variant="h6" fontWeight={700} color="#1a3a5c" sx={{ mb: 0.25 }}>Taxpayer Information</Typography>
          <Typography variant="caption" color="text.secondary">
            Personal information flows automatically into Form 1040.
          </Typography>
        </Box>
        <Tooltip title="View / edit taxpayer data as JSON" arrow>
          <Box onClick={() => setJsonOpen(true)}
            sx={{ display: 'flex', alignItems: 'center', gap: 0.5, px: 1, py: 0.4, borderRadius: 1, cursor: 'pointer', border: '1px solid #e0e0e0', bgcolor: '#f5f5f5', color: '#607d8b', fontSize: '0.68rem', fontWeight: 600, fontFamily: 'monospace', userSelect: 'none', flexShrink: 0, ml: 2, '&:hover': { bgcolor: '#e8f0fe', borderColor: '#90a4ae', color: '#1a3a5c' }, transition: 'all 0.15s' }}>
            <DataObjectIcon sx={{ fontSize: 15 }} /><span>JSON</span>
          </Box>
        </Tooltip>
      </Box>

      <SectionLabel>Filing Status</SectionLabel>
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

      <SectionLabel>Primary Taxpayer</SectionLabel>
      <Grid container spacing={1.5}>
        <Grid xs={5}>
          <TextField fullWidth size="small" label="First Name" value={form.firstName}
            onChange={e => setField('firstName', e.target.value)} />
        </Grid>
        <Grid xs={5}>
          <TextField fullWidth size="small" label="Last Name" value={form.lastName}
            onChange={e => setField('lastName', e.target.value)} />
        </Grid>
        <Grid xs={2}>
          <TextField fullWidth size="small" label="MI" value={form.middleInitial||''}
            onChange={e => setField('middleInitial', e.target.value)} slotProps={{ htmlInput: { maxLength: 1 } }} />
        </Grid>
        <Grid xs={12}>
          <TextField fullWidth size="small" label="Social Security Number" value={form.ssn}
            onChange={e => setField('ssn', e.target.value)} placeholder="XXX-XX-XXXX" />
        </Grid>
      </Grid>

      {showSpouse && (
        <>
          <SectionLabel>Spouse</SectionLabel>
          <Grid container spacing={1.5}>
            <Grid xs={5}>
              <TextField fullWidth size="small" label="Spouse First Name" value={form.spouseFirstName}
                onChange={e => setField('spouseFirstName', e.target.value)} />
            </Grid>
            <Grid xs={5}>
              <TextField fullWidth size="small" label="Spouse Last Name" value={form.spouseLastName}
                onChange={e => setField('spouseLastName', e.target.value)} />
            </Grid>
            <Grid xs={2}>
              <TextField fullWidth size="small" label="MI" value={form.spouseMiddleInitial||''}
                onChange={e => setField('spouseMiddleInitial', e.target.value)} slotProps={{ htmlInput: { maxLength: 1 } }} />
            </Grid>
            <Grid xs={12}>
              <TextField fullWidth size="small" label="Spouse Social Security Number" value={form.spouseSSN}
                onChange={e => setField('spouseSSN', e.target.value)} placeholder="XXX-XX-XXXX" />
            </Grid>
          </Grid>
        </>
      )}

      <SectionLabel>Home Address</SectionLabel>
      <Grid container spacing={1.5}>
        <Grid xs={12}>
          <TextField fullWidth size="small" label="Street Address (Number, Street, Apt. No.)"
            value={form.address} onChange={e => setField('address', e.target.value)} />
        </Grid>
        <Grid xs={6}>
          <TextField fullWidth size="small" label="City or Town" value={form.city}
            onChange={e => setField('city', e.target.value)} />
        </Grid>
        <Grid xs={2}>
          <TextField fullWidth size="small" label="State" value={form.state}
            onChange={e => setField('state', e.target.value)} slotProps={{ htmlInput: { maxLength: 2 } }} />
        </Grid>
        <Grid xs={4}>
          <TextField fullWidth size="small" label="ZIP Code" value={form.zip}
            onChange={e => setField('zip', e.target.value)} />
        </Grid>
      </Grid>

      <JsonDataDialog
        open={jsonOpen}
        onClose={() => setJsonOpen(false)}
        title="Taxpayer Info — Raw Data"
        data={taxpayerData}
        onApply={(parsed) => dispatch({ type: 'SET_MANY', values: parsed })}
      />
    </Box>
  );
}
