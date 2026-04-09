'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import Grid from '@mui/material/Grid';
import ArticleIcon from '@mui/icons-material/Article';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import DataObjectIcon from '@mui/icons-material/DataObject';
import { useTaxForm } from '@/context/TaxFormContext';
import { num } from '@/lib/taxCalculations';
import JsonDataDialog from '@/components/JsonDataDialog';

const BOX12_CODES = [
  { value: '',   label: '—' },
  { value: 'D',  label: 'D — 401(k) deferrals' },
  { value: 'E',  label: 'E — 403(b) deferrals' },
  { value: 'G',  label: 'G — 457(b) deferrals' },
  { value: 'S',  label: 'S — SIMPLE IRA deferrals' },
  { value: 'W',  label: 'W — Employer HSA contribution' },
  { value: 'DD', label: 'DD — Employer health insurance' },
  { value: 'AA', label: 'AA — Roth 401(k)' },
  { value: 'BB', label: 'BB — Roth 403(b)' },
];

function AmtField({ label, value, onChange, ...rest }) {
  return (
    <TextField
      fullWidth size="small" label={label} value={value}
      onChange={e => onChange(e.target.value.replace(/[^0-9.]/g, ''))}
      slotProps={{ input: { startAdornment: <Typography variant="body2" sx={{ mr: 0.5, color: '#888', fontSize: '0.78rem' }}>$</Typography> } }}
      sx={{ '& input': { fontFamily: 'monospace', fontSize: '0.82rem' } }}
      {...rest}
    />
  );
}

function W2Card({ w2, index, onUpdate, onRemove }) {
  const upd = (f, v) => onUpdate({ [f]: v });

  return (
    <Box sx={{ border: '1px solid #c5cae9', borderRadius: 1, mb: 2, overflow: 'hidden' }}>
      {/* Card header */}
      <Box sx={{ bgcolor: '#1a3a5c', px: 2, py: 0.75, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <ArticleIcon sx={{ fontSize: 15, color: '#90caf9' }} />
          <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700, fontSize: '0.78rem' }}>
            W-2 #{index + 1}{w2.employerName ? ` — ${w2.employerName}` : ''}
          </Typography>
        </Box>
        <Tooltip title="Remove this W-2">
          <IconButton size="small" onClick={onRemove} sx={{ color: '#ef9a9a', p: 0.25 }}>
            <DeleteOutlinedIcon sx={{ fontSize: 16 }} />
          </IconButton>
        </Tooltip>
      </Box>

      <Box sx={{ p: 2 }}>
        {/* Employer */}
        <Grid container spacing={1.5} sx={{ mb: 1.5 }}>
          <Grid xs={7}>
            <TextField fullWidth size="small" label="Employer / Payer Name"
              value={w2.employerName} onChange={e => upd('employerName', e.target.value)} />
          </Grid>
          <Grid xs={5}>
            <TextField fullWidth size="small" label="EIN (Box b)"
              value={w2.ein} onChange={e => upd('ein', e.target.value)} placeholder="XX-XXXXXXX" />
          </Grid>
        </Grid>

        {/* Wages + Withholding */}
        <Box sx={{ bgcolor: '#f5f7ff', border: '1px solid #e8eaf6', borderRadius: 0.5, p: 1.5, mb: 1.5 }}>
          <Typography variant="caption" sx={{ color: '#3949ab', fontWeight: 700, fontSize: '0.65rem', display: 'block', mb: 1 }}>
            WAGES &amp; FEDERAL WITHHOLDING
          </Typography>
          <Grid container spacing={1.5}>
            <Grid xs={6}>
              <AmtField label="Box 1 — Wages, tips, other compensation" value={w2.box1} onChange={v => upd('box1', v)} />
            </Grid>
            <Grid xs={6}>
              <AmtField label="Box 2 — Federal income tax withheld" value={w2.box2} onChange={v => upd('box2', v)} />
            </Grid>
          </Grid>
        </Box>

        {/* FICA */}
        <Box sx={{ bgcolor: '#f5f5f5', border: '1px solid #e0e0e0', borderRadius: 0.5, p: 1.5, mb: 1.5 }}>
          <Typography variant="caption" sx={{ color: '#555', fontWeight: 700, fontSize: '0.65rem', display: 'block', mb: 1 }}>
            SOCIAL SECURITY &amp; MEDICARE (FICA)
          </Typography>
          <Grid container spacing={1.5}>
            <Grid xs={6}><AmtField label="Box 3 — SS wages" value={w2.box3} onChange={v => upd('box3', v)} /></Grid>
            <Grid xs={6}><AmtField label="Box 4 — SS tax withheld" value={w2.box4} onChange={v => upd('box4', v)} /></Grid>
            <Grid xs={6}><AmtField label="Box 5 — Medicare wages" value={w2.box5} onChange={v => upd('box5', v)} /></Grid>
            <Grid xs={6}><AmtField label="Box 6 — Medicare tax withheld" value={w2.box6} onChange={v => upd('box6', v)} /></Grid>
          </Grid>
        </Box>

        {/* Box 12 */}
        <Box sx={{ bgcolor: '#fafafa', border: '1px solid #e0e0e0', borderRadius: 0.5, p: 1.5, mb: 1.5 }}>
          <Typography variant="caption" sx={{ color: '#555', fontWeight: 700, fontSize: '0.65rem', display: 'block', mb: 1 }}>
            BOX 12 — CODES (OPTIONAL)
          </Typography>
          <Grid container spacing={1.5}>
            <Grid xs={7}>
              <FormControl fullWidth size="small">
                <InputLabel>12a Code</InputLabel>
                <Select value={w2.box12a_code} onChange={e => upd('box12a_code', e.target.value)} label="12a Code">
                  {BOX12_CODES.map(c => <MenuItem key={c.value} value={c.value} sx={{ fontSize: '0.8rem' }}>{c.label}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
            <Grid xs={5}><AmtField label="12a Amount" value={w2.box12a_amt} onChange={v => upd('box12a_amt', v)} /></Grid>
            <Grid xs={7}>
              <FormControl fullWidth size="small">
                <InputLabel>12b Code</InputLabel>
                <Select value={w2.box12b_code} onChange={e => upd('box12b_code', e.target.value)} label="12b Code">
                  {BOX12_CODES.map(c => <MenuItem key={c.value} value={c.value} sx={{ fontSize: '0.8rem' }}>{c.label}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
            <Grid xs={5}><AmtField label="12b Amount" value={w2.box12b_amt} onChange={v => upd('box12b_amt', v)} /></Grid>
          </Grid>
        </Box>

        {/* State */}
        <Box sx={{ bgcolor: '#fafafa', border: '1px solid #e0e0e0', borderRadius: 0.5, p: 1.5 }}>
          <Typography variant="caption" sx={{ color: '#555', fontWeight: 700, fontSize: '0.65rem', display: 'block', mb: 1 }}>
            STATE WITHHOLDING (OPTIONAL)
          </Typography>
          <Grid container spacing={1.5}>
            <Grid xs={2}>
              <TextField fullWidth size="small" label="State"
                value={w2.stateCode||''} onChange={e => upd('stateCode', e.target.value)}
                slotProps={{ htmlInput: { maxLength: 2 } }} />
            </Grid>
            <Grid xs={5}><AmtField label="Box 16 — State wages" value={w2.box16} onChange={v => upd('box16', v)} /></Grid>
            <Grid xs={5}><AmtField label="Box 17 — State tax" value={w2.box17} onChange={v => upd('box17', v)} /></Grid>
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}

export default function W2Panel() {
  const { form, dispatch } = useTaxForm();
  const [jsonOpen, setJsonOpen] = useState(false);
  const w2s = form.w2s || [];
  const totalBox1 = w2s.reduce((s, w) => s + num(w.box1), 0);
  const totalBox2 = w2s.reduce((s, w) => s + num(w.box2), 0);

  return (
    <Box sx={{ maxWidth: 700, mx: 'auto', px: 3, py: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}>
        <Box>
          <Typography variant="h6" fontWeight={700} color="#1a3a5c">W-2 Forms</Typography>
          <Typography variant="caption" color="text.secondary">
            Add one W-2 per employer. Box 1 → Line 1a · Box 2 → Line 25a (auto-applied).
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0, ml: 2 }}>
          <Tooltip title="View / edit W-2 data as JSON" arrow>
            <Box onClick={() => setJsonOpen(true)}
              sx={{ display: 'flex', alignItems: 'center', gap: 0.5, px: 1, py: 0.4, borderRadius: 1, cursor: 'pointer', border: '1px solid #e0e0e0', bgcolor: '#f5f5f5', color: '#607d8b', fontSize: '0.68rem', fontWeight: 600, fontFamily: 'monospace', userSelect: 'none', '&:hover': { bgcolor: '#e8f0fe', borderColor: '#90a4ae', color: '#1a3a5c' }, transition: 'all 0.15s' }}>
              <DataObjectIcon sx={{ fontSize: 15 }} /><span>JSON</span>
            </Box>
          </Tooltip>
          <Button size="small" startIcon={<AddIcon />} variant="outlined"
            onClick={() => dispatch({ type: 'ADD_W2' })}>
            Add W-2
          </Button>
        </Box>
      </Box>

      {w2s.length === 0 && (
        <Box sx={{ py: 5, textAlign: 'center', color: '#999', border: '2px dashed #ddd', borderRadius: 1, mt: 2 }}>
          <ArticleIcon sx={{ fontSize: 40, color: '#ddd', display: 'block', mx: 'auto', mb: 1 }} />
          <Typography variant="body2">No W-2s added yet.</Typography>
          <Typography variant="caption" color="text.secondary">
            Add a W-2 for each employer who withheld federal income tax.
          </Typography>
        </Box>
      )}

      <Box sx={{ mt: 2 }}>
        {w2s.map((w2, i) => (
          <W2Card key={w2.id} w2={w2} index={i}
            onUpdate={vals => dispatch({ type: 'UPDATE_W2', id: w2.id, values: vals })}
            onRemove={() => dispatch({ type: 'REMOVE_W2', id: w2.id })} />
        ))}
      </Box>

      {w2s.length > 0 && (
        <Box sx={{ p: 2, bgcolor: '#e8f0fe', border: '1px solid #c5cae9', borderRadius: 1 }}>
          <Typography variant="caption" sx={{ fontWeight: 700, color: '#1a3a5c', display: 'block', mb: 0.75 }}>
            W-2 Totals — automatically applied to Form 1040
          </Typography>
          <Box sx={{ display: 'flex', gap: 4 }}>
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem', display: 'block' }}>
                Total Box 1 wages → Line 1a
              </Typography>
              <Typography variant="h6" sx={{ fontFamily: 'monospace', fontWeight: 800, color: '#1a3a5c', lineHeight: 1.2 }}>
                ${totalBox1.toLocaleString()}
              </Typography>
            </Box>
            <Divider orientation="vertical" flexItem />
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem', display: 'block' }}>
                Total Box 2 withheld → Line 25a
              </Typography>
              <Typography variant="h6" sx={{ fontFamily: 'monospace', fontWeight: 800, color: '#2e7d32', lineHeight: 1.2 }}>
                ${totalBox2.toLocaleString()}
              </Typography>
            </Box>
          </Box>
        </Box>
      )}

      <JsonDataDialog
        open={jsonOpen}
        onClose={() => setJsonOpen(false)}
        title="W-2 Forms — Raw Data"
        data={w2s}
        onApply={(parsed) => dispatch({ type: 'SET_MANY', values: { w2s: Array.isArray(parsed) ? parsed : w2s } })}
      />
    </Box>
  );
}
