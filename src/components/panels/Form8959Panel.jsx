'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Chip from '@mui/material/Chip';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import Alert from '@mui/material/Alert';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import { useTaxForm } from '@/context/TaxFormContext';
import { num } from '@/lib/taxCalculations';

const AMT_THRESHOLD = { single: 200000, mfj: 250000, mfs: 125000, hoh: 200000, qss: 200000 };

const FILING_LABELS = {
  single: 'Single',
  mfj: 'Married Filing Jointly',
  mfs: 'Married Filing Separately',
  hoh: 'Head of Household',
  qss: 'Qualifying Surviving Spouse',
};

function fmt(n) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function Form8959Panel({ onRemoveAll }) {
  const { form, computed, dispatch } = useTaxForm();

  const w2s = form.w2s || [];
  const fs = form.filingStatus || 'single';
  const threshold = AMT_THRESHOLD[fs] || 200000;

  const w2Rows = w2s.map(w => ({
    id: w.id,
    employer: w.employerName || w.employeeName || `W-2 #${w.id}`,
    owner: w.owner || 'taxpayer',
    box5: num(w.box5),
    box6: num(w.box6),
  }));

  const totalBox5 = w2Rows.reduce((s, r) => s + r.box5, 0);
  const totalBox6 = w2Rows.reduce((s, r) => s + r.box6, 0);
  const excess = Math.max(0, totalBox5 - threshold);
  const additionalTax = computed.additionalMedicareTax ?? 0;
  const line23 = computed.line23 ?? 0;

  const hasW2s = w2s.length > 0;

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto', px: 2, py: 2 }}>

      {/* Panel header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <MedicalServicesIcon sx={{ color: '#1a3a5c', fontSize: 22 }} />
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1rem', color: '#1a3a5c', lineHeight: 1.2 }}>
              Form 8959 — Additional Medicare Tax
            </Typography>
            <Typography variant="caption" sx={{ color: '#666', fontSize: '0.70rem' }}>
              0.9% on Medicare wages above the filing-status threshold · flows to Form 1040 Line 23
            </Typography>
          </Box>
        </Box>
        <Tooltip title="Remove Form 8959" arrow>
          <IconButton size="small" onClick={() => {
            if (window.confirm('Remove Form 8959 data?')) {
              dispatch({ type: 'CLEAR_FORM8959' });
              onRemoveAll?.();
            }
          }}
            sx={{ color: '#bbb', '&:hover': { color: '#c62828', bgcolor: 'rgba(198,40,40,0.08)' } }}>
            <DeleteOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>

      {!hasW2s && (
        <Alert severity="info" sx={{ mb: 2, fontSize: '0.80rem' }}>
          No W-2 forms found. Add W-2 forms with Box 5 (Medicare wages) to compute Additional Medicare Tax.
        </Alert>
      )}

      {/* Filing status / threshold */}
      <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mb: 2, alignItems: 'center' }}>
        <Typography variant="body2" sx={{ fontSize: '0.78rem', color: '#555' }}>Filing status:</Typography>
        <Chip size="small" label={FILING_LABELS[fs] || fs} color="primary" variant="outlined" sx={{ fontSize: '0.70rem' }} />
        <Typography variant="body2" sx={{ fontSize: '0.78rem', color: '#555' }}>Threshold:</Typography>
        <Chip size="small" label={`$${threshold.toLocaleString()}`} color="secondary" variant="outlined" sx={{ fontSize: '0.70rem' }} />
      </Box>

      {/* W-2 breakdown table */}
      {hasW2s && (
        <Box sx={{ border: '1px solid #e0e0e0', borderRadius: 1, overflow: 'hidden', mb: 2 }}>
          <Box sx={{ bgcolor: '#1a3a5c', px: 2, py: 0.75 }}>
            <Typography variant="caption" sx={{ color: '#90caf9', fontWeight: 700, fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: 0.5 }}>
              W-2 Medicare Wages &amp; Withholding
            </Typography>
          </Box>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                <TableCell sx={{ fontSize: '0.72rem', fontWeight: 700, py: 0.75 }}>Employer</TableCell>
                <TableCell sx={{ fontSize: '0.72rem', fontWeight: 700, py: 0.75 }}>Owner</TableCell>
                <TableCell align="right" sx={{ fontSize: '0.72rem', fontWeight: 700, py: 0.75 }}>Box 5 — Medicare wages</TableCell>
                <TableCell align="right" sx={{ fontSize: '0.72rem', fontWeight: 700, py: 0.75 }}>Box 6 — Medicare tax withheld</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {w2Rows.map(row => (
                <TableRow key={row.id} sx={{ '&:hover': { bgcolor: '#fafafa' } }}>
                  <TableCell sx={{ fontSize: '0.78rem', py: 0.6 }}>{row.employer}</TableCell>
                  <TableCell sx={{ py: 0.6 }}>
                    <Chip size="small" label={row.owner} variant="outlined"
                      sx={{ fontSize: '0.62rem', height: 18,
                        borderColor: row.owner === 'taxpayer' ? '#1565c0' : row.owner === 'spouse' ? '#6a1b9a' : '#546e7a',
                        color:       row.owner === 'taxpayer' ? '#1565c0' : row.owner === 'spouse' ? '#6a1b9a' : '#546e7a',
                      }} />
                  </TableCell>
                  <TableCell align="right" sx={{ fontSize: '0.78rem', fontFamily: 'monospace', py: 0.6 }}>
                    ${fmt(row.box5)}
                  </TableCell>
                  <TableCell align="right" sx={{ fontSize: '0.78rem', fontFamily: 'monospace', py: 0.6 }}>
                    ${fmt(row.box6)}
                  </TableCell>
                </TableRow>
              ))}
              {/* Totals row */}
              <TableRow sx={{ bgcolor: '#e8f0fe' }}>
                <TableCell colSpan={2} sx={{ fontSize: '0.78rem', fontWeight: 700, py: 0.75 }}>Total</TableCell>
                <TableCell align="right" sx={{ fontSize: '0.78rem', fontFamily: 'monospace', fontWeight: 700, py: 0.75 }}>
                  ${fmt(totalBox5)}
                </TableCell>
                <TableCell align="right" sx={{ fontSize: '0.78rem', fontFamily: 'monospace', fontWeight: 700, py: 0.75 }}>
                  ${fmt(totalBox6)}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Box>
      )}

      {/* Calculation breakdown */}
      <Box sx={{ border: '1px solid #e0e0e0', borderRadius: 1, overflow: 'hidden', mb: 2 }}>
        <Box sx={{ bgcolor: '#f8f9fa', px: 2, py: 0.75, borderBottom: '1px solid #e0e0e0' }}>
          <Typography variant="caption" sx={{ fontWeight: 700, fontSize: '0.72rem', color: '#1a3a5c', textTransform: 'uppercase', letterSpacing: 0.4 }}>
            Calculation
          </Typography>
        </Box>

        {[
          { label: 'Total Medicare wages (combined Box 5)',    value: `$${fmt(totalBox5)}`,                               highlight: false },
          { label: `Minus: filing-status threshold`,           value: `− $${fmt(threshold)}`,                            highlight: false },
          { label: 'Excess Medicare wages',                    value: `$${fmt(excess)}`,                                 highlight: excess > 0 },
          { label: '× 0.9% rate',                             value: '0.9%',                                             highlight: false, sub: true },
          { label: 'Additional Medicare Tax (→ Line 23)',      value: `$${fmt(additionalTax)}`,                          highlight: true, total: true },
        ].map((row, i) => (
          <Box key={i} sx={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            px: 2, py: row.total ? 1 : 0.6,
            borderBottom: i < 4 ? '1px solid #f0f0f0' : 'none',
            bgcolor: row.total ? '#e8f5e9' : 'transparent',
          }}>
            <Typography variant="body2" sx={{ fontSize: row.sub ? '0.70rem' : '0.80rem', color: '#444', pl: row.sub ? 2 : 0 }}>
              {row.label}
            </Typography>
            <Typography variant="body2" sx={{
              fontSize: row.total ? '0.95rem' : '0.82rem',
              fontFamily: 'monospace',
              fontWeight: row.total ? 800 : row.highlight ? 600 : 400,
              color: row.total ? '#2e7d32' : row.highlight && excess > 0 ? '#e65100' : '#333',
            }}>
              {row.value}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* Disclosure */}
      <Alert severity="info" sx={{ fontSize: '0.75rem' }} icon={false}>
        <strong>Form 8959</strong> applies when combined Medicare wages exceed{' '}
        <strong>${threshold.toLocaleString()}</strong> ({FILING_LABELS[fs]}). The 0.9% Additional Medicare Tax
        is separate from the standard 1.45% Medicare Tax already withheld by employers (Box 6).
        The amount shown flows to <strong>Form 1040, Line 23</strong>.
      </Alert>
    </Box>
  );
}
