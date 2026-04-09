'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import HelpOutlineIcon from '@mui/icons-material/HelpOutlined';
import InputAdornment from '@mui/material/InputAdornment';
import HelpDrawer from './HelpDrawer';

const fmt = v => {
  if (v === '' || v === null || v === undefined) return '';
  const n = parseFloat(String(v).replace(/,/g, ''));
  if (isNaN(n)) return '';
  return n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
};

export default function LineField({
  lineId,          // e.g. "1a"
  label,           // e.g. "Total amount from Form(s) W-2, box 1"
  value,
  onChange,
  computed,        // if true, field is read-only (calculated)
  helpKey,         // key into helpContent map
  negative,        // allow negative values
  noAmount,        // no dollar input (e.g. checkboxes-only rows)
  indent = 0,
  highlight,       // 'refund' | 'owed' | 'total'
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const bgColor = computed
    ? '#f0f4ff'
    : highlight === 'refund' ? '#e8f5e9'
    : highlight === 'owed'   ? '#ffebee'
    : highlight === 'total'  ? '#fff8e1'
    : '#ffffff';

  const handleChange = e => {
    const raw = e.target.value.replace(/[^0-9.-]/g, '');
    if (onChange) onChange(raw);
  };

  return (
    <>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: '40px 1fr auto',
          alignItems: 'center',
          gap: 1,
          px: 1,
          py: 0.5,
          bgcolor: bgColor,
          borderBottom: '1px solid #e0e0e0',
          pl: 1 + indent * 2,
          '&:hover': { bgcolor: computed ? '#e8edff' : '#f9f9f9' },
        }}
      >
        {/* Line number */}
        <Typography variant="caption" sx={{ color: '#666', fontWeight: 700, fontFamily: 'monospace', minWidth: 32 }}>
          {lineId}
        </Typography>

        {/* Label */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Typography variant="body2" sx={{ fontSize: '0.78rem', lineHeight: 1.3 }}>
            {label}
          </Typography>
          {helpKey && (
            <Tooltip title="View IRS instructions">
              <IconButton size="small" onClick={() => setDrawerOpen(true)} sx={{ p: 0.25, color: '#1565c0' }}>
                <HelpOutlineIcon sx={{ fontSize: 14 }} />
              </IconButton>
            </Tooltip>
          )}
        </Box>

        {/* Amount field */}
        {!noAmount && (
          <TextField
            size="small"
            value={computed ? fmt(value) : value}
            onChange={handleChange}
            disabled={computed}
            onContextMenu={e => { e.preventDefault(); if (helpKey) setDrawerOpen(true); }}
            slotProps={{
              htmlInput: {
                style: {
                  textAlign: 'right',
                  fontFamily: 'monospace',
                  fontSize: '0.82rem',
                  padding: '3px 6px',
                  width: 110,
                },
                readOnly: computed,
              },
              input: {
                startAdornment: <InputAdornment position="start" sx={{ '& p': { fontSize: '0.78rem', color: '#555' } }}>$</InputAdornment>,
                sx: {
                  bgcolor: computed ? '#e8edff' : '#fff',
                  '& fieldset': { borderColor: computed ? '#90a4ae' : '#bdbdbd' },
                },
              },
            }}
            sx={{ width: 150 }}
          />
        )}
      </Box>

      <HelpDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} helpKey={helpKey} lineId={lineId} />
    </>
  );
}
