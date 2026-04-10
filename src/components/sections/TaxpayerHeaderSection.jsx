'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import ArticleIcon from '@mui/icons-material/Article';
import { useTaxForm } from '@/context/TaxFormContext';

// Split a combined "First [MI] Last" string into parts
function parseName(full) {
  if (!full) return { first: '', mi: '', last: '' };
  const parts = full.trim().split(/\s+/);
  if (parts.length === 1) return { first: parts[0], mi: '', last: '' };
  if (parts.length === 2) return { first: parts[0], mi: '', last: parts[1] };
  // 3+ parts: if second-to-last is a single char, treat as MI
  const last = parts[parts.length - 1];
  const maybeMI = parts[parts.length - 2];
  if (maybeMI.length === 1) {
    return { first: parts.slice(0, -2).join(' '), mi: maybeMI, last };
  }
  return { first: parts.slice(0, -1).join(' '), mi: '', last };
}

// A single read-only field styled like the IRS paper form
function IrsField({ label, value, sx }) {
  const hasValue = !!value;
  return (
    <Box sx={{
      border: '1px solid #aaa',
      display: 'flex', flexDirection: 'column',
      bgcolor: '#fff',
      ...sx,
    }}>
      <Typography sx={{
        fontSize: '0.52rem', color: '#555', px: 0.75, pt: 0.4, lineHeight: 1.3,
        fontStyle: 'italic', userSelect: 'none',
      }}>
        {label}
      </Typography>
      <Typography sx={{
        px: 0.75, pb: 0.5,
        fontFamily: 'monospace', fontSize: '0.82rem', fontWeight: hasValue ? 600 : 400,
        color: hasValue ? '#111' : '#ccc', minHeight: 20, lineHeight: 1.5,
        letterSpacing: hasValue ? '0.02em' : 0,
      }}>
        {value || '—'}
      </Typography>
    </Box>
  );
}

export default function TaxpayerHeaderSection() {
  const { form } = useTaxForm();

  const w2s = form.w2s || [];
  const primaryW2 = w2s.find(w => w.owner === 'taxpayer' && w.employeeName) || w2s.find(w => w.employeeName);
  const spouseW2  = w2s.find(w => w.owner === 'spouse'   && w.employeeName);
  const fromW2 = !!(primaryW2 && !form.firstName);

  // Primary taxpayer name — prefer explicit demographic fields, fall back to W-2
  const parsed = fromW2
    ? parseName(primaryW2.employeeName)
    : { first: form.firstName || '', mi: form.middleInitial || '', last: form.lastName || '' };

  const ssn    = form.ssn || primaryW2?.employeeSSN || '';
  const showSpouse = ['mfj', 'mfs', 'qss'].includes(form.filingStatus) || !!spouseW2;

  // Address — prefer explicit form fields, fall back to primary W-2 box (f)
  const address = form.address || primaryW2?.employeeAddress || '';
  const city    = form.city    || primaryW2?.employeeCity    || '';
  const state   = form.state   || primaryW2?.employeeState   || '';
  const zip     = form.zip     || primaryW2?.employeeZip     || '';

  // Spouse name — prefer explicit fields, fall back to spouse W-2
  const spouseParsed = parseName(spouseW2?.employeeName || '');
  const spouseFirst = [form.spouseFirstName || spouseParsed.first, form.spouseMiddleInitial || spouseParsed.mi].filter(Boolean).join(' ');
  const spouseLast  = form.spouseLastName  || spouseParsed.last  || '';
  const spouseSSN   = form.spouseSSN       || spouseW2?.employeeSSN || '';

  return (
    <Box sx={{ mb: 1.5, border: '1px solid #aaa', borderRadius: 0.5, overflow: 'hidden', bgcolor: '#fff' }}>

      {/* Section label */}
      <Box sx={{ bgcolor: '#1a3a5c', borderBottom: '1px solid #0d2540', px: 2, py: 0.75, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: '#fff', textTransform: 'uppercase', letterSpacing: 0.5 }}>
          Your name, address, and SSN
        </Typography>
        {fromW2 && (
          <Chip
            size="small"
            icon={<ArticleIcon sx={{ fontSize: '11px !important', color: '#90caf9 !important' }} />}
            label="derived from W-2"
            sx={{ bgcolor: 'rgba(144,202,249,0.15)', color: '#90caf9', fontSize: '0.58rem', height: 16, border: '1px solid rgba(144,202,249,0.35)' }}
          />
        )}
      </Box>

      {/* Row 1 — Primary taxpayer name + SSN */}
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr 180px', borderBottom: '1px solid #aaa' }}>
        <IrsField
          label="Your first name and middle initial"
          value={[parsed.first, parsed.mi].filter(Boolean).join(' ')}
          sx={{ borderRight: '1px solid #aaa' }}
        />
        <IrsField
          label="Last name"
          value={parsed.last}
          sx={{ borderRight: '1px solid #aaa' }}
        />
        <IrsField label="Your social security number" value={ssn} />
      </Box>

      {/* Row 2 — Spouse (only when applicable) */}
      {showSpouse && (
        <>
          {spouseW2 && !form.spouseFirstName && (
            <Box sx={{ px: 2, py: 0.4, bgcolor: '#1a3a5c', borderBottom: '1px solid #0d2540', display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: '#fff', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                Spouse
              </Typography>
              <Chip
                size="small"
                icon={<ArticleIcon sx={{ fontSize: '11px !important', color: '#90caf9 !important' }} />}
                label="derived from W-2"
                sx={{ bgcolor: 'rgba(144,202,249,0.15)', color: '#90caf9', fontSize: '0.58rem', height: 16, border: '1px solid rgba(144,202,249,0.35)' }}
              />
            </Box>
          )}
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr 180px', borderBottom: '1px solid #aaa' }}>
            <IrsField
              label="If joint return, spouse's first name and middle initial"
              value={spouseFirst}
              sx={{ borderRight: '1px solid #aaa' }}
            />
            <IrsField
              label="Last name"
              value={spouseLast}
              sx={{ borderRight: '1px solid #aaa' }}
            />
            <IrsField label="Spouse's social security number" value={spouseSSN} />
          </Box>
        </>
      )}

      {/* Row 3 — Street address */}
      <Box sx={{ borderBottom: '1px solid #aaa' }}>
        <IrsField
          label="Home address (number and street). If you have a P.O. box, see instructions."
          value={address}
        />
      </Box>

      {/* Row 4 — City / State / ZIP */}
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 60px 120px' }}>
        <IrsField
          label="City, town, or post office. If you have a foreign address, also complete spaces below."
          value={city}
          sx={{ borderRight: '1px solid #aaa' }}
        />
        <IrsField label="State" value={state} sx={{ borderRight: '1px solid #aaa' }} />
        <IrsField label="ZIP code" value={zip} />
      </Box>

    </Box>
  );
}
