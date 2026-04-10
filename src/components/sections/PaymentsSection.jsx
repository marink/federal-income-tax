'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import Chip from '@mui/material/Chip';
import SectionHeader from '@/components/ui/SectionHeader';
import LineField from '@/components/ui/LineField';
import { useTaxForm } from '@/context/TaxFormContext';

export default function PaymentsSection() {
  const { form, computed, setField } = useTaxForm();
  const hasW2s      = (form.w2s      || []).length > 0;
  const hasInt1099s = (form.int1099s || []).length > 0;

  return (
    <Box>
      <SectionHeader title="Payments and Refundable Credits" />

      <LineField lineId="25a"
        label={hasW2s ? 'Federal income tax withheld — W-2 box 2 (auto-calculated from Documents → W-2 forms)' : 'Federal income tax withheld — Form(s) W-2, box 2'}
        helpKey="line25a"
        value={hasW2s ? computed.line25a : form.line25a}
        onChange={hasW2s ? undefined : v => setField('line25a', v)}
        computed={hasW2s}
      />
      <LineField lineId="25b"
        label={hasInt1099s ? 'Federal income tax withheld — Form(s) 1099 (auto-calculated from Documents → 1099-INT forms)' : 'Federal income tax withheld — Form(s) 1099'}
        helpKey="line25b"
        value={hasInt1099s ? computed.line25b : form.line25b}
        onChange={hasInt1099s ? undefined : v => setField('line25b', v)}
        computed={hasInt1099s}
        indent={1}
      />
      <LineField lineId="25c" label="Federal income tax withheld — Other forms (W-2G, 8959…)"  helpKey="line25c" value={form.line25c} onChange={v => setField('line25c', v)} indent={1} />
      <LineField lineId="25d" label="Add lines 25a through 25c — Total federal income tax withheld" value={computed.line25d} computed />
      <LineField lineId="26"  label="2025 estimated tax payments and amount applied from 2024 return" helpKey="line26" value={form.line26} onChange={v => setField('line26', v)} />

      {/* EIC section */}
      <Box sx={{ px: 2, py: 0.75, borderBottom: '1px solid #e0e0e0', bgcolor: '#fffde7', display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
        <FormControlLabel
          control={<Switch size="small" checked={form.autoEIC} onChange={e => setField('autoEIC', e.target.checked)} />}
          label={<Typography variant="body2" sx={{ fontSize: '0.8rem' }}>Auto-calculate Earned Income Credit (EIC)</Typography>}
        />
        {form.autoEIC && (
          <FormControl size="small" sx={{ minWidth: 180 }}>
            <InputLabel sx={{ fontSize: '0.8rem' }}>Qualifying Children for EIC</InputLabel>
            <Select value={form.numEICChildren} onChange={e => setField('numEICChildren', e.target.value)} label="Qualifying Children for EIC" sx={{ fontSize: '0.8rem' }}>
              {[0,1,2,3].map(n => <MenuItem key={n} value={n}>{n} {n===3?'or more':''}</MenuItem>)}
            </Select>
          </FormControl>
        )}
        {form.autoEIC && computed.eicAuto > 0 && (
          <Chip size="small" color="success" variant="outlined" label={`EIC: $${computed.eicAuto.toLocaleString()}`} />
        )}
      </Box>

      {form.autoEIC
        ? <LineField lineId="27a" label="Earned income credit (EIC) — auto-calculated" helpKey="line27a" value={computed.line27a} computed />
        : <LineField lineId="27a" label="Earned income credit (EIC)" helpKey="line27a" value={form.line27a} onChange={v => setField('line27a', v)} />
      }

      <LineField lineId="28" label="Additional child tax credit (ACTC) from Schedule 8812"     helpKey="line28" value={form.line28} onChange={v => setField('line28', v)} />
      <LineField lineId="29" label="American opportunity credit from Form 8863, line 8"         helpKey="line29" value={form.line29} onChange={v => setField('line29', v)} />
      <LineField lineId="30" label="Refundable adoption credit from Form 8839, line 13"        helpKey="line30" value={form.line30} onChange={v => setField('line30', v)} />
      <LineField lineId="31" label="Amount from Schedule 3, line 15 (refundable credits)"      helpKey="line31" value={form.line31} onChange={v => setField('line31', v)} />
      <LineField lineId="32" label="Add lines 27a, 28, 29, 30, and 31 — Total other payments and refundable credits" value={computed.line32} computed />
      <LineField lineId="33" label="Add lines 25d, 26, and 32. These are your total payments"  value={computed.line33} computed highlight="total" />
    </Box>
  );
}
