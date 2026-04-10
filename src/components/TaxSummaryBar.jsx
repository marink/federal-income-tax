'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import SaveIcon from '@mui/icons-material/Save';
import DeleteIcon from '@mui/icons-material/Delete';
import PersonIcon from '@mui/icons-material/Person';
import PrintIcon from '@mui/icons-material/Print';
import { useTaxForm } from '@/context/TaxFormContext';

const fmt = v => `$${Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

function StatItem({ label, value, color, tooltip }) {
  return (
    <Tooltip title={tooltip || ''} arrow>
      <Box sx={{ textAlign: 'center', cursor: 'help', flexShrink: 0 }}>
        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.65)', display: 'block', fontSize: '0.58rem', textTransform: 'uppercase', letterSpacing: 0.4, lineHeight: 1.2 }}>
          {label}
        </Typography>
        <Typography sx={{ color: color || '#fff', fontWeight: 600, fontFamily: 'monospace', fontSize: '0.82rem', lineHeight: 1.2 }}>
          {value}
        </Typography>
      </Box>
    </Tooltip>
  );
}

export default function TaxSummaryBar({ profiles = [], onSave, onLoad, onDelete, savedFlash }) {
  const { form, computed } = useTaxForm();
  const { line9, line11, line15, line16, line24, line33, line34, line37, line38, effectiveRate, marginalRate } = computed;

  const isRefund = line34 > 0;
  const isOwed   = line37 > 0;
  const netColor = isRefund ? '#a5d6a7' : isOwed ? '#ef9a9a' : '#fff';
  const netLabel = isRefund ? 'REFUND' : isOwed ? 'OWED' : 'EVEN';
  const netValue = isRefund ? fmt(line34) : isOwed ? fmt(line37) : '$0';

  const currentProfileId = form._profileId || '';

  return (
    <Box sx={{ bgcolor: '#1a3a5c', color: '#fff', px: 2, py: 0, borderBottom: '3px solid #0d2540', zIndex: 100, boxShadow: 3, flexShrink: 0 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, height: 48, maxWidth: 1600, mx: 'auto', overflow: 'hidden' }}>

        {/* Logo — compact single line */}
        <Typography sx={{ fontWeight: 800, fontSize: '0.85rem', whiteSpace: 'nowrap', flexShrink: 0 }}>
          Form 1040
          <Typography component="span" sx={{ fontWeight: 400, fontSize: '0.68rem', color: 'rgba(255,255,255,0.55)', ml: 0.75 }}>
            · Federal Income Tax · 2025
          </Typography>
        </Typography>

        <Divider orientation="vertical" flexItem sx={{ bgcolor: 'rgba(255,255,255,0.18)', my: 1 }} />

        <StatItem label="Gross Income"   value={fmt(line9)}  tooltip="Line 9 — Total income" />
        <StatItem label="AGI"            value={fmt(line11)} tooltip="Line 11 — Adjusted Gross Income" />
        <StatItem label="Taxable Income" value={fmt(line15)} tooltip="Line 15 — Income subject to tax" />
        <StatItem label="Income Tax"     value={fmt(line16)} tooltip="Line 16 — Tax before credits" />
        <StatItem label="Total Tax"      value={fmt(line24)} tooltip="Line 24 — Total tax liability" />
        <StatItem label="Payments"       value={fmt(line33)} tooltip="Line 33 — Total payments" />

        <Divider orientation="vertical" flexItem sx={{ bgcolor: 'rgba(255,255,255,0.18)', my: 1 }} />

        <StatItem label="Eff. Rate"  value={`${effectiveRate}%`} tooltip="Total tax ÷ Gross income" />
        <StatItem label="Marg. Rate" value={`${marginalRate}%`}  tooltip="Rate on your last dollar of taxable income" />

        <Divider orientation="vertical" flexItem sx={{ bgcolor: 'rgba(255,255,255,0.18)', my: 1 }} />

        {/* Result badge */}
        <Box sx={{
          textAlign: 'center', flexShrink: 0,
          bgcolor: isRefund ? '#1b5e20' : isOwed ? '#7f0000' : '#37474f',
          borderRadius: 1, px: 1.5, py: 0.4, minWidth: 110,
        }}>
          <Typography sx={{ color: netColor, fontWeight: 700, fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: 0.8, lineHeight: 1 }}>
            {netLabel}
          </Typography>
          <Typography sx={{ color: netColor, fontWeight: 800, fontSize: '1rem', fontFamily: 'monospace', lineHeight: 1.1 }}>
            {netValue}
          </Typography>
        </Box>

        {line38 > 0 && (
          <Chip size="small" label={`Penalty: ${fmt(line38)}`}
            sx={{ bgcolor: '#e65100', color: '#fff', fontSize: '0.65rem', height: 20, flexShrink: 0 }} />
        )}

        {/* Push right */}
        <Box sx={{ flex: 1 }} />

        <Divider orientation="vertical" flexItem sx={{ bgcolor: 'rgba(255,255,255,0.18)', my: 1 }} />

        {/* Profile selector */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexShrink: 0 }}>
          <PersonIcon sx={{ fontSize: 14, color: 'rgba(255,255,255,0.5)' }} />
          <Select
            size="small" displayEmpty value={currentProfileId}
            onChange={e => onLoad?.(e.target.value)}
            renderValue={val => {
              if (!val) return <em style={{ color: '#888', fontSize: '0.72rem' }}>— New / Blank Return —</em>;
              const p = profiles.find(x => x.id === val);
              return <span style={{ fontSize: '0.72rem' }}>{p?.displayName ?? val}</span>;
            }}
            sx={{
              fontSize: '0.72rem', height: 26, minWidth: 190,
              bgcolor: 'rgba(255,255,255,0.07)',
              '& .MuiSelect-select': { py: 0.2, px: 0.75, color: '#fff', fontSize: '0.72rem' },
              '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.2)' },
              '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.45)' },
              '& .MuiSvgIcon-root': { color: 'rgba(255,255,255,0.6)' },
            }}
          >
            <MenuItem value="" sx={{ fontSize: '0.78rem', fontStyle: 'italic', color: '#888' }}>
              — New / Blank Return —
            </MenuItem>
            {profiles.length > 0 && <Divider />}
            {profiles.map(p => (
              <MenuItem key={p.id} value={p.id}>
                <Box>
                  <Typography variant="body2" sx={{ fontSize: '0.78rem', fontWeight: 600 }}>{p.displayName}</Typography>
                  <Typography variant="caption" sx={{ fontSize: '0.62rem', color: '#888' }}>
                    Saved {new Date(p.savedAt).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </Typography>
                </Box>
              </MenuItem>
            ))}
          </Select>

          <Tooltip title={currentProfileId ? 'Update saved profile' : 'Save as new profile'}>
            <IconButton size="small" onClick={onSave}
              sx={{ color: savedFlash ? '#a5d6a7' : 'rgba(255,255,255,0.7)', p: 0.4, transition: 'color .3s' }}>
              <SaveIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>

          {currentProfileId && (
            <Tooltip title="Delete profile">
              <IconButton size="small" onClick={onDelete} sx={{ color: '#ef9a9a', p: 0.4 }}>
                <DeleteIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          )}
        </Box>

        <Divider orientation="vertical" flexItem sx={{ bgcolor: 'rgba(255,255,255,0.18)', my: 1 }} />

        <Tooltip title="Print / Save as PDF">
          <IconButton size="small" onClick={() => window.print()} sx={{ color: 'rgba(255,255,255,0.75)', p: 0.4, flexShrink: 0 }}>
            <PrintIcon sx={{ fontSize: 17 }} />
          </IconButton>
        </Tooltip>

      </Box>
    </Box>
  );
}
