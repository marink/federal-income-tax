'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import Grid from '@mui/material/Grid';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import DataObjectIcon from '@mui/icons-material/DataObject';
import Chip from '@mui/material/Chip';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import { useTaxForm } from '@/context/TaxFormContext';
import { num } from '@/lib/taxCalculations';
import JsonDataDialog from '@/components/JsonDataDialog';

const OWNER_OPTIONS = [
  { value: 'taxpayer', label: 'Taxpayer', color: '#1565c0', bg: '#e3f2fd' },
  { value: 'spouse',   label: 'Spouse',   color: '#6a1b9a', bg: '#f3e5f5' },
  { value: 'joint',    label: 'Joint',    color: '#37474f', bg: '#eceff1' },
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

function Int1099Card({ entry, index, onUpdate, onRemove }) {
  const upd = (f, v) => onUpdate({ [f]: v });

  return (
    <Box sx={{ border: '1px solid #c8e6c9', borderRadius: 1, mb: 2, overflow: 'hidden' }}>
      {/* Card header */}
      <Box sx={{ bgcolor: '#1a3a5c', px: 2, py: 0.75, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          <AccountBalanceIcon sx={{ fontSize: 15, color: '#90caf9' }} />
          <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700, fontSize: '0.78rem' }}>
            1099-INT #{index + 1}{entry.payerName ? ` — ${entry.payerName}` : ''}
          </Typography>
          {entry.owner && (() => {
            const opt = OWNER_OPTIONS.find(o => o.value === entry.owner);
            return opt ? (
              <Chip size="small" label={opt.label}
                sx={{ height: 16, fontSize: '0.62rem', fontWeight: 700, bgcolor: opt.bg, color: opt.color, border: `1px solid ${opt.color}40`, '& .MuiChip-label': { px: 0.75 } }} />
            ) : null;
          })()}
        </Box>
        <Tooltip title="Remove this 1099-INT">
          <IconButton size="small" onClick={onRemove} sx={{ color: '#ef9a9a', p: 0.25 }}>
            <DeleteOutlinedIcon sx={{ fontSize: 16 }} />
          </IconButton>
        </Tooltip>
      </Box>

      <Box sx={{ p: 2 }}>
        {/* Owner selector */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
          <Typography variant="caption" sx={{ color: '#555', fontSize: '0.68rem', whiteSpace: 'nowrap' }}>
            Belongs to:
          </Typography>
          <FormControl size="small" sx={{ minWidth: 160 }}>
            <Select
              value={entry.owner || ''}
              onChange={e => upd('owner', e.target.value)}
              displayEmpty
              sx={{ fontSize: '0.8rem' }}
            >
              <MenuItem value=""><em style={{ color: '#aaa' }}>— unassigned —</em></MenuItem>
              {OWNER_OPTIONS.map(o => (
                <MenuItem key={o.value} value={o.value} sx={{ fontSize: '0.8rem' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: o.color, flexShrink: 0 }} />
                    {o.label}
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* Payer info */}
        <Grid container spacing={1.5} sx={{ mb: 1.5 }}>
          <Grid xs={7}>
            <TextField fullWidth size="small" label="Payer Name"
              value={entry.payerName || ''} onChange={e => upd('payerName', e.target.value)}
              placeholder="Bank or financial institution" />
          </Grid>
          <Grid xs={5}>
            <TextField fullWidth size="small" label="Payer EIN (optional)"
              value={entry.payerEIN || ''} onChange={e => upd('payerEIN', e.target.value)}
              placeholder="XX-XXXXXXX" />
          </Grid>
        </Grid>

        {/* Recipient + account */}
        <Grid container spacing={1.5} sx={{ mb: 1.5 }}>
          <Grid xs={7}>
            <TextField fullWidth size="small" label="Recipient Name"
              value={entry.recipientName || ''} onChange={e => upd('recipientName', e.target.value)}
              placeholder="Taxpayer name(s) on account" />
          </Grid>
          <Grid xs={5}>
            <TextField fullWidth size="small" label="Account Number (optional)"
              value={entry.accountNumber || ''} onChange={e => upd('accountNumber', e.target.value)} />
          </Grid>
        </Grid>

        {/* Interest & withholding */}
        <Box sx={{ bgcolor: '#f1f8e9', border: '1px solid #c8e6c9', borderRadius: 0.5, p: 1.5 }}>
          <Typography variant="caption" sx={{ color: '#33691e', fontWeight: 700, fontSize: '0.65rem', display: 'block', mb: 1 }}>
            INTEREST INCOME &amp; WITHHOLDING
          </Typography>
          <Grid container spacing={1.5}>
            <Grid xs={6}>
              <AmtField label="Box 1 — Interest income" value={entry.box1 || ''} onChange={v => upd('box1', v)} />
            </Grid>
            <Grid xs={6}>
              <AmtField label="Box 4 — Federal tax withheld" value={entry.box4 || ''} onChange={v => upd('box4', v)} />
            </Grid>
          </Grid>
          <Typography variant="caption" sx={{ color: '#558b2f', fontSize: '0.62rem', mt: 0.75, display: 'block' }}>
            Box 1 → Line 2b (taxable interest) · Box 4 → Line 25b (federal withheld)
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default function Int1099Panel({ onRemoveAll }) {
  const { form, dispatch } = useTaxForm();
  const [jsonOpen, setJsonOpen] = useState(false);
  const entries = form.int1099s || [];
  const totalBox1 = entries.reduce((s, e) => s + num(e.box1), 0);
  const totalBox4 = entries.reduce((s, e) => s + num(e.box4), 0);

  return (
    <Box sx={{ maxWidth: 700, mx: 'auto', px: 3, py: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}>
        <Box>
          <Typography variant="h6" fontWeight={700} color="#1a3a5c">1099-INT — Interest Income</Typography>
          <Typography variant="caption" color="text.secondary">
            Add one entry per payer. Box 1 → Line 2b · Box 4 → Line 25b (auto-applied).
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0, ml: 2 }}>
          <Tooltip title="View / edit 1099-INT data as JSON" arrow>
            <Box onClick={() => setJsonOpen(true)}
              sx={{ display: 'flex', alignItems: 'center', gap: 0.5, px: 1, py: 0.4, borderRadius: 1, cursor: 'pointer', border: '1px solid #e0e0e0', bgcolor: '#f5f5f5', color: '#607d8b', fontSize: '0.68rem', fontWeight: 600, fontFamily: 'monospace', userSelect: 'none', '&:hover': { bgcolor: '#e8f0fe', borderColor: '#90a4ae', color: '#1a3a5c' }, transition: 'all 0.15s' }}>
              <DataObjectIcon sx={{ fontSize: 15 }} /><span>JSON</span>
            </Box>
          </Tooltip>
          {onRemoveAll && (
            <Tooltip title="Remove all 1099-INT entries" arrow>
              <IconButton size="small"
                onClick={() => { if (window.confirm('Remove all 1099-INT entries?')) { dispatch({ type: 'CLEAR_1099INTS' }); onRemoveAll(); } }}
                sx={{ color: '#b0bec5', border: '1px solid #e0e0e0', borderRadius: 1, p: 0.4, '&:hover': { color: '#c62828', bgcolor: 'rgba(198,40,40,0.06)', borderColor: '#ef9a9a' } }}>
                <DeleteOutlinedIcon sx={{ fontSize: 15 }} />
              </IconButton>
            </Tooltip>
          )}
          <Button size="small" startIcon={<AddIcon />} variant="outlined"
            onClick={() => dispatch({ type: 'ADD_1099INT' })}>
            Add 1099-INT
          </Button>
        </Box>
      </Box>

      {entries.length === 0 && (
        <Box sx={{ py: 5, textAlign: 'center', color: '#999', border: '2px dashed #ddd', borderRadius: 1, mt: 2 }}>
          <AccountBalanceIcon sx={{ fontSize: 40, color: '#ddd', display: 'block', mx: 'auto', mb: 1 }} />
          <Typography variant="body2">No 1099-INT forms added yet.</Typography>
          <Typography variant="caption" color="text.secondary">
            Add one entry for each bank or institution that paid you interest.
          </Typography>
        </Box>
      )}

      <Box sx={{ mt: 2 }}>
        {entries.map((entry, i) => (
          <Int1099Card key={entry.id} entry={entry} index={i}
            onUpdate={vals => dispatch({ type: 'UPDATE_1099INT', id: entry.id, values: vals })}
            onRemove={() => dispatch({ type: 'REMOVE_1099INT', id: entry.id })} />
        ))}
      </Box>

      {entries.length > 0 && (
        <Box sx={{ p: 2, bgcolor: '#f1f8e9', border: '1px solid #c8e6c9', borderRadius: 1 }}>
          <Typography variant="caption" sx={{ fontWeight: 700, color: '#1a3a5c', display: 'block', mb: 0.75 }}>
            1099-INT Totals — automatically applied to Form 1040
          </Typography>
          <Box sx={{ display: 'flex', gap: 4 }}>
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem', display: 'block' }}>
                Total Box 1 interest → Line 2b
              </Typography>
              <Typography variant="h6" sx={{ fontFamily: 'monospace', fontWeight: 800, color: '#1a3a5c', lineHeight: 1.2 }}>
                ${totalBox1.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </Typography>
            </Box>
            {totalBox4 > 0 && (
              <>
                <Divider orientation="vertical" flexItem />
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem', display: 'block' }}>
                    Total Box 4 withheld → Line 25b
                  </Typography>
                  <Typography variant="h6" sx={{ fontFamily: 'monospace', fontWeight: 800, color: '#2e7d32', lineHeight: 1.2 }}>
                    ${totalBox4.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </Typography>
                </Box>
              </>
            )}
          </Box>
        </Box>
      )}

      <JsonDataDialog
        open={jsonOpen}
        onClose={() => setJsonOpen(false)}
        title="1099-INT Forms — Raw Data"
        data={entries}
        onApply={(parsed) => {
          if (Array.isArray(parsed)) {
            const withIds = parsed.map((e, i) => ({ ...e, id: e.id ?? Date.now() + i }));
            dispatch({ type: 'SET_MANY', values: { int1099s: withIds } });
          }
        }}
      />
    </Box>
  );
}
