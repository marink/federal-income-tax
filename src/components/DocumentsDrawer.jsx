'use client';
import { useState } from 'react';
import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import IconButton from '@mui/material/IconButton';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import Grid from '@mui/material/Grid';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import ArticleIcon from '@mui/icons-material/Article';
import { useTaxForm } from '@/context/TaxFormContext';
import { num } from '@/lib/taxCalculations';

const STATUSES = [
  { value: 'single', label: 'Single' },
  { value: 'mfj',    label: 'Married Filing Jointly' },
  { value: 'mfs',    label: 'Married Filing Separately' },
  { value: 'hoh',    label: 'Head of Household' },
  { value: 'qss',    label: 'Qualifying Surviving Spouse' },
];

const BOX12_CODES = [
  { value: '',   label: '—' },
  { value: 'D',  label: 'D — 401(k) deferrals' },
  { value: 'E',  label: 'E — 403(b) deferrals' },
  { value: 'G',  label: 'G — 457(b) deferrals' },
  { value: 'S',  label: 'S — SIMPLE IRA deferrals' },
  { value: 'W',  label: 'W — Employer HSA contribution' },
  { value: 'DD', label: 'DD — Employer health insurance' },
  { value: 'AA', label: 'AA — Roth 401(k) contributions' },
  { value: 'BB', label: 'BB — Roth 403(b) contributions' },
];

const fmt = v => {
  const n = num(v);
  return n === 0 ? '' : n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
};

function SectionLabel({ children }) {
  return (
    <Typography variant="caption" sx={{
      display: 'block', fontWeight: 700, textTransform: 'uppercase',
      letterSpacing: 0.8, color: '#1a3a5c', fontSize: '0.65rem', mb: 0.75, mt: 1.5,
    }}>
      {children}
    </Typography>
  );
}

function AmtField({ label, value, onChange, ...rest }) {
  return (
    <TextField
      fullWidth size="small" label={label} value={value}
      onChange={e => onChange(e.target.value.replace(/[^0-9.]/g, ''))}
      slotProps={{ input: { startAdornment: <Typography variant="body2" sx={{ mr: 0.5, color: '#555', fontSize: '0.78rem' }}>$</Typography> } }}
      sx={{ '& input': { fontFamily: 'monospace', fontSize: '0.82rem' } }}
      {...rest}
    />
  );
}

// ─── Taxpayer Info Tab ────────────────────────────────────────────────────────

function TaxpayerTab() {
  const { form, setField } = useTaxForm();
  const showSpouse = ['mfj', 'mfs', 'qss'].includes(form.filingStatus);

  return (
    <Box sx={{ px: 2, py: 1 }}>
      <SectionLabel>Filing Status</SectionLabel>
      <ToggleButtonGroup
        value={form.filingStatus} exclusive
        onChange={(_, v) => v && setField('filingStatus', v)}
        sx={{ flexWrap: 'wrap', gap: 0.5 }}
      >
        {STATUSES.map(s => (
          <ToggleButton key={s.value} value={s.value} size="small"
            sx={{ fontSize: '0.72rem', py: 0.5, px: 1.25, textTransform: 'none',
              border: '1px solid #bdbdbd !important', borderRadius: '4px !important' }}>
            {s.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>

      <SectionLabel>Primary Taxpayer</SectionLabel>
      <Grid container spacing={1}>
        <Grid xs={6}>
          <TextField fullWidth size="small" label="First Name" value={form.firstName}
            onChange={e => setField('firstName', e.target.value)} />
        </Grid>
        <Grid xs={6}>
          <TextField fullWidth size="small" label="Last Name" value={form.lastName}
            onChange={e => setField('lastName', e.target.value)} />
        </Grid>
        <Grid xs={12}>
          <TextField fullWidth size="small" label="Social Security Number" value={form.ssn}
            onChange={e => setField('ssn', e.target.value)} placeholder="XXX-XX-XXXX" />
        </Grid>
      </Grid>

      {showSpouse && (
        <>
          <SectionLabel>Spouse</SectionLabel>
          <Grid container spacing={1}>
            <Grid xs={6}>
              <TextField fullWidth size="small" label="Spouse First Name" value={form.spouseFirstName}
                onChange={e => setField('spouseFirstName', e.target.value)} />
            </Grid>
            <Grid xs={6}>
              <TextField fullWidth size="small" label="Spouse Last Name" value={form.spouseLastName}
                onChange={e => setField('spouseLastName', e.target.value)} />
            </Grid>
            <Grid xs={12}>
              <TextField fullWidth size="small" label="Spouse SSN" value={form.spouseSSN}
                onChange={e => setField('spouseSSN', e.target.value)} placeholder="XXX-XX-XXXX" />
            </Grid>
          </Grid>
        </>
      )}

      <SectionLabel>Home Address</SectionLabel>
      <Grid container spacing={1}>
        <Grid xs={12}>
          <TextField fullWidth size="small" label="Street Address (Number, Street, Apt. No.)"
            value={form.address} onChange={e => setField('address', e.target.value)} />
        </Grid>
        <Grid xs={6}>
          <TextField fullWidth size="small" label="City" value={form.city}
            onChange={e => setField('city', e.target.value)} />
        </Grid>
        <Grid xs={2}>
          <TextField fullWidth size="small" label="State" value={form.state}
            onChange={e => setField('state', e.target.value)}
            slotProps={{ htmlInput: { maxLength: 2 } }} />
        </Grid>
        <Grid xs={4}>
          <TextField fullWidth size="small" label="ZIP Code" value={form.zip}
            onChange={e => setField('zip', e.target.value)} />
        </Grid>
      </Grid>
    </Box>
  );
}

// ─── W-2 Card ─────────────────────────────────────────────────────────────────

function W2Card({ w2, onUpdate, onRemove }) {
  const upd = (field, val) => onUpdate({ [field]: val });

  return (
    <Box sx={{ border: '1px solid #c5cae9', borderRadius: 1, mb: 2, overflow: 'hidden' }}>
      {/* Card header */}
      <Box sx={{ bgcolor: '#1a3a5c', px: 1.5, py: 0.75, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <ArticleIcon sx={{ fontSize: 14, color: '#90caf9' }} />
          <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700, fontSize: '0.75rem' }}>
            W-2 {w2.employerName ? `— ${w2.employerName}` : ''}
          </Typography>
        </Box>
        <Tooltip title="Remove this W-2">
          <IconButton size="small" onClick={onRemove} sx={{ color: '#ef9a9a', p: 0.25 }}>
            <DeleteOutlinedIcon sx={{ fontSize: 16 }} />
          </IconButton>
        </Tooltip>
      </Box>

      <Box sx={{ p: 1.5 }}>
        {/* Employer info */}
        <Grid container spacing={1} sx={{ mb: 1 }}>
          <Grid xs={7}>
            <TextField fullWidth size="small" label="Employer / Payer Name"
              value={w2.employerName} onChange={e => upd('employerName', e.target.value)} />
          </Grid>
          <Grid xs={5}>
            <TextField fullWidth size="small" label="EIN (b)"
              value={w2.ein} onChange={e => upd('ein', e.target.value)} placeholder="XX-XXXXXXX" />
          </Grid>
        </Grid>

        {/* Core wage/withholding boxes */}
        <Box sx={{ bgcolor: '#f5f7ff', border: '1px solid #e8eaf6', borderRadius: 0.5, p: 1, mb: 1 }}>
          <Typography variant="caption" sx={{ color: '#3949ab', fontWeight: 700, fontSize: '0.62rem', display: 'block', mb: 0.75 }}>
            WAGES & FEDERAL WITHHOLDING
          </Typography>
          <Grid container spacing={1}>
            <Grid xs={6}>
              <AmtField label="Box 1 — Wages, tips, other" value={w2.box1} onChange={v => upd('box1', v)} />
            </Grid>
            <Grid xs={6}>
              <AmtField label="Box 2 — Fed. income tax withheld" value={w2.box2} onChange={v => upd('box2', v)} />
            </Grid>
          </Grid>
        </Box>

        {/* FICA boxes */}
        <Box sx={{ bgcolor: '#f5f5f5', border: '1px solid #e0e0e0', borderRadius: 0.5, p: 1, mb: 1 }}>
          <Typography variant="caption" sx={{ color: '#555', fontWeight: 700, fontSize: '0.62rem', display: 'block', mb: 0.75 }}>
            SOCIAL SECURITY &amp; MEDICARE (FICA)
          </Typography>
          <Grid container spacing={1}>
            <Grid xs={6}>
              <AmtField label="Box 3 — SS wages" value={w2.box3} onChange={v => upd('box3', v)} />
            </Grid>
            <Grid xs={6}>
              <AmtField label="Box 4 — SS tax withheld" value={w2.box4} onChange={v => upd('box4', v)} />
            </Grid>
            <Grid xs={6}>
              <AmtField label="Box 5 — Medicare wages" value={w2.box5} onChange={v => upd('box5', v)} />
            </Grid>
            <Grid xs={6}>
              <AmtField label="Box 6 — Medicare tax" value={w2.box6} onChange={v => upd('box6', v)} />
            </Grid>
          </Grid>
        </Box>

        {/* Box 12 */}
        <Box sx={{ bgcolor: '#fafafa', border: '1px solid #e0e0e0', borderRadius: 0.5, p: 1, mb: 1 }}>
          <Typography variant="caption" sx={{ color: '#555', fontWeight: 700, fontSize: '0.62rem', display: 'block', mb: 0.75 }}>
            BOX 12 — CODES (OPTIONAL)
          </Typography>
          <Grid container spacing={1} sx={{ mb: 0.5 }}>
            <Grid xs={7}>
              <FormControl fullWidth size="small">
                <InputLabel sx={{ fontSize: '0.75rem' }}>12a Code</InputLabel>
                <Select value={w2.box12a_code} onChange={e => upd('box12a_code', e.target.value)} label="12a Code" sx={{ fontSize: '0.75rem' }}>
                  {BOX12_CODES.map(c => <MenuItem key={c.value} value={c.value} sx={{ fontSize: '0.75rem' }}>{c.label}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
            <Grid xs={5}>
              <AmtField label="12a Amount" value={w2.box12a_amt} onChange={v => upd('box12a_amt', v)} />
            </Grid>
            <Grid xs={7}>
              <FormControl fullWidth size="small">
                <InputLabel sx={{ fontSize: '0.75rem' }}>12b Code</InputLabel>
                <Select value={w2.box12b_code} onChange={e => upd('box12b_code', e.target.value)} label="12b Code" sx={{ fontSize: '0.75rem' }}>
                  {BOX12_CODES.map(c => <MenuItem key={c.value} value={c.value} sx={{ fontSize: '0.75rem' }}>{c.label}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
            <Grid xs={5}>
              <AmtField label="12b Amount" value={w2.box12b_amt} onChange={v => upd('box12b_amt', v)} />
            </Grid>
          </Grid>
        </Box>

        {/* State withholding */}
        <Box sx={{ bgcolor: '#fafafa', border: '1px solid #e0e0e0', borderRadius: 0.5, p: 1 }}>
          <Typography variant="caption" sx={{ color: '#555', fontWeight: 700, fontSize: '0.62rem', display: 'block', mb: 0.75 }}>
            STATE WITHHOLDING (OPTIONAL)
          </Typography>
          <Grid container spacing={1}>
            <Grid xs={2}>
              <TextField fullWidth size="small" label="State" value={w2.stateCode || ''}
                onChange={e => upd('stateCode', e.target.value)}
                slotProps={{ htmlInput: { maxLength: 2 } }} />
            </Grid>
            <Grid xs={5}>
              <AmtField label="Box 16 — State wages" value={w2.box16} onChange={v => upd('box16', v)} />
            </Grid>
            <Grid xs={5}>
              <AmtField label="Box 17 — State tax" value={w2.box17} onChange={v => upd('box17', v)} />
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}

// ─── W-2 Forms Tab ────────────────────────────────────────────────────────────

function W2FormsTab() {
  const { form, computed, dispatch } = useTaxForm();
  const w2s = form.w2s || [];
  const hasW2s = w2s.length > 0;

  const totalBox1 = w2s.reduce((s, w) => s + num(w.box1), 0);
  const totalBox2 = w2s.reduce((s, w) => s + num(w.box2), 0);

  return (
    <Box sx={{ px: 2, py: 1 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
        <Typography variant="body2" sx={{ fontWeight: 600, color: '#1a3a5c' }}>
          W-2 Wage and Tax Statements
        </Typography>
        <Button size="small" startIcon={<AddIcon />} variant="outlined"
          onClick={() => dispatch({ type: 'ADD_W2' })} sx={{ fontSize: '0.72rem' }}>
          Add W-2
        </Button>
      </Box>

      {!hasW2s && (
        <Box sx={{ py: 3, textAlign: 'center', color: '#999', border: '1px dashed #ccc', borderRadius: 1 }}>
          <ArticleIcon sx={{ fontSize: 32, mb: 0.5, color: '#bbb' }} />
          <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>No W-2s added yet.</Typography>
          <Typography variant="caption" color="text.secondary">
            Add a W-2 for each employer who withheld federal income tax.
          </Typography>
        </Box>
      )}

      {w2s.map(w2 => (
        <W2Card
          key={w2.id}
          w2={w2}
          onUpdate={vals => dispatch({ type: 'UPDATE_W2', id: w2.id, values: vals })}
          onRemove={() => dispatch({ type: 'REMOVE_W2', id: w2.id })}
        />
      ))}

      {hasW2s && (
        <Box sx={{ mt: 1, p: 1.5, bgcolor: '#e8f0fe', border: '1px solid #c5cae9', borderRadius: 1 }}>
          <Typography variant="caption" sx={{ fontWeight: 700, color: '#1a3a5c', display: 'block', mb: 0.5 }}>
            W-2 Totals — auto-applied to Form 1040
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontSize: '0.65rem' }}>
                Box 1 Total → Line 1a
              </Typography>
              <Typography variant="body2" sx={{ fontFamily: 'monospace', fontWeight: 700, color: '#1a3a5c' }}>
                ${totalBox1.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}
              </Typography>
            </Box>
            <Divider orientation="vertical" flexItem />
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontSize: '0.65rem' }}>
                Box 2 Total → Line 25a
              </Typography>
              <Typography variant="body2" sx={{ fontFamily: 'monospace', fontWeight: 700, color: '#2e7d32' }}>
                ${totalBox2.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}
              </Typography>
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
}

// ─── Main Drawer ──────────────────────────────────────────────────────────────

export default function DocumentsDrawer({ open, onClose }) {
  const [tab, setTab] = useState(0);

  return (
    <Drawer
      anchor="right" open={open} onClose={onClose}
      slotProps={{ paper: { sx: { width: 440, display: 'flex', flexDirection: 'column' } } }}
    >
      {/* Fixed header */}
      <Box sx={{ bgcolor: '#1a3a5c', px: 2, py: 1.25, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 700, fontSize: '0.9rem' }}>
          Tax Documents
        </Typography>
        <IconButton size="small" onClick={onClose} sx={{ color: 'rgba(255,255,255,0.8)' }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Tabs */}
      <Tabs
        value={tab} onChange={(_, v) => setTab(v)}
        sx={{ bgcolor: '#f5f7ff', borderBottom: '1px solid #e0e0e0', minHeight: 40, flexShrink: 0,
          '& .MuiTab-root': { minHeight: 40, fontSize: '0.78rem', textTransform: 'none', fontWeight: 600 } }}
      >
        <Tab label="Taxpayer Info" />
        <Tab label="W-2 Forms" />
      </Tabs>

      {/* Scrollable content */}
      <Box sx={{ flex: 1, overflowY: 'auto' }}>
        {tab === 0 && <TaxpayerTab />}
        {tab === 1 && <W2FormsTab />}
      </Box>

      {/* Footer */}
      <Box sx={{ px: 2, py: 1, bgcolor: '#fafafa', borderTop: '1px solid #e0e0e0', flexShrink: 0 }}>
        <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem' }}>
          Data is saved per profile. W-2 Box 1 auto-populates Line 1a; Box 2 auto-populates Line 25a.
        </Typography>
      </Box>
    </Drawer>
  );
}
