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
import Chip from '@mui/material/Chip';
import ChildCareIcon from '@mui/icons-material/ChildCare';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import DataObjectIcon from '@mui/icons-material/DataObject';
import { useTaxForm } from '@/context/TaxFormContext';
import { num, getForm2441Rate, calculateForm2441Credit } from '@/lib/taxCalculations';
import JsonDataDialog from '@/components/JsonDataDialog';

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

function IrsLink({ href, children }) {
  return (
    <Typography
      component="a" href={href} target="_blank" rel="noopener noreferrer"
      variant="caption"
      sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.4, color: '#1565c0', fontSize: '0.72rem', textDecoration: 'none', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
    >
      {children}<OpenInNewIcon sx={{ fontSize: 11 }} />
    </Typography>
  );
}

function ProviderCard({ provider, index, onUpdate, onRemove }) {
  const upd = (f, v) => onUpdate({ [f]: v });
  return (
    <Box sx={{ border: '1px solid #ce93d8', borderRadius: 1, mb: 1.5, overflow: 'hidden' }}>
      <Box sx={{ bgcolor: '#1a3a5c', px: 2, py: 0.75, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700, fontSize: '0.78rem' }}>
          Provider #{index + 1}{provider.name ? ` — ${provider.name}` : ''}
        </Typography>
        <Tooltip title="Remove provider">
          <IconButton size="small" onClick={onRemove} sx={{ color: '#ef9a9a', p: 0.25 }}>
            <DeleteOutlinedIcon sx={{ fontSize: 16 }} />
          </IconButton>
        </Tooltip>
      </Box>
      <Box sx={{ p: 2 }}>
        <Grid container spacing={1.5} sx={{ mb: 1.5 }}>
          <Grid xs={7}>
            <TextField fullWidth size="small" label="Care Provider Name"
              value={provider.name || ''} onChange={e => upd('name', e.target.value)}
              placeholder="Daycare center, camp, or individual" />
          </Grid>
          <Grid xs={5}>
            <TextField fullWidth size="small" label="EIN or SSN"
              value={provider.ein || ''} onChange={e => upd('ein', e.target.value)}
              placeholder="XX-XXXXXXX" />
          </Grid>
        </Grid>
        <Grid container spacing={1.5}>
          <Grid xs={7}>
            <TextField fullWidth size="small" label="Address (optional)"
              value={provider.address || ''} onChange={e => upd('address', e.target.value)} />
          </Grid>
          <Grid xs={5}>
            <AmtField label="Amount paid to provider" value={provider.amountPaid || ''} onChange={v => upd('amountPaid', v)} />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

function PersonCard({ person, index, onUpdate, onRemove }) {
  const upd = (f, v) => onUpdate({ [f]: v });
  return (
    <Box sx={{ border: '1px solid #a5d6a7', borderRadius: 1, mb: 1.5, overflow: 'hidden' }}>
      <Box sx={{ bgcolor: '#1a3a5c', px: 2, py: 0.75, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700, fontSize: '0.78rem' }}>
          Qualifying Person #{index + 1}{person.name ? ` — ${person.name}` : ''}
        </Typography>
        <Tooltip title="Remove person">
          <IconButton size="small" onClick={onRemove} sx={{ color: '#ef9a9a', p: 0.25 }}>
            <DeleteOutlinedIcon sx={{ fontSize: 16 }} />
          </IconButton>
        </Tooltip>
      </Box>
      <Box sx={{ p: 2 }}>
        <Grid container spacing={1.5}>
          <Grid xs={5}>
            <TextField fullWidth size="small" label="Name"
              value={person.name || ''} onChange={e => upd('name', e.target.value)}
              placeholder="First Last" />
          </Grid>
          <Grid xs={4}>
            <TextField fullWidth size="small" label="SSN"
              value={person.ssn || ''} onChange={e => upd('ssn', e.target.value)}
              placeholder="XXX-XX-XXXX" />
          </Grid>
          <Grid xs={3}>
            <AmtField label="Qualifying expenses" value={person.qualifyingExpenses || ''} onChange={v => upd('qualifyingExpenses', v)} />
          </Grid>
        </Grid>
        <Typography variant="caption" sx={{ color: '#558b2f', fontSize: '0.62rem', mt: 0.75, display: 'block' }}>
          Child under 13, or disabled spouse/dependent who cannot care for themselves. Day camp qualifies — overnight camp does not.
        </Typography>
      </Box>
    </Box>
  );
}

export default function Form2441Panel({ onRemoveAll }) {
  const { form, dispatch, computed } = useTaxForm();
  const [jsonOpen, setJsonOpen] = useState(false);
  const providers = form.form2441Providers || [];
  const persons   = form.form2441Persons   || [];
  const dcap      = form.form2441Dcap      || '';

  const jsonData = { providers, persons, dcap };
  const handleApply = (parsed) => {
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      dispatch({ type: 'SET_MANY', values: {
        form2441Providers: Array.isArray(parsed.providers) ? parsed.providers.map((e, i) => ({ ...e, id: e.id ?? Date.now() + i })) : providers,
        form2441Persons:   Array.isArray(parsed.persons)   ? parsed.persons.map((e, i)   => ({ ...e, id: e.id ?? Date.now() + i + 100 })) : persons,
        form2441Dcap:      parsed.dcap ?? dcap,
      }});
    }
  };

  const totalExpenses = persons.reduce((s, p) => s + num(p.qualifyingExpenses), 0);
  const expCap        = persons.length >= 2 ? 6000 : persons.length === 1 ? 3000 : 0;
  const eligible      = Math.max(0, Math.min(totalExpenses, expCap) - num(dcap));
  const rate          = persons.length > 0 ? getForm2441Rate(computed.line11 || 0) : 0;
  const credit        = persons.length > 0 ? calculateForm2441Credit(persons, dcap, computed.line11 || 0) : 0;

  return (
    <Box sx={{ maxWidth: 700, mx: 'auto', px: 3, py: 2 }}>

      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 1.5 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.25 }}>
            <ChildCareIcon sx={{ fontSize: 22, color: '#1a3a5c' }} />
            <Typography variant="h6" fontWeight={700} color="#1a3a5c">Form 2441 — Child and Dependent Care</Typography>
          </Box>
          <Typography variant="caption" color="text.secondary">
            Credit for child and dependent care expenses → Schedule 3 Line 2 → Form 1040 Line 20
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, mt: 0.75 }}>
            <IrsLink href="https://www.irs.gov/pub/irs-pdf/f2441.pdf">Form 2441 (PDF)</IrsLink>
            <IrsLink href="https://www.irs.gov/pub/irs-pdf/i2441.pdf">Instructions</IrsLink>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0, ml: 2 }}>
          <Tooltip title="View / edit Form 2441 data as JSON" arrow>
            <Box onClick={() => setJsonOpen(true)}
              sx={{ display: 'flex', alignItems: 'center', gap: 0.5, px: 1, py: 0.4, borderRadius: 1, cursor: 'pointer', border: '1px solid #e0e0e0', bgcolor: '#f5f5f5', color: '#607d8b', fontSize: '0.68rem', fontWeight: 600, fontFamily: 'monospace', userSelect: 'none', '&:hover': { bgcolor: '#e8f0fe', borderColor: '#90a4ae', color: '#1a3a5c' }, transition: 'all 0.15s' }}>
              <DataObjectIcon sx={{ fontSize: 15 }} /><span>JSON</span>
            </Box>
          </Tooltip>
          {onRemoveAll && (
            <Tooltip title="Remove all Form 2441 data" arrow>
              <IconButton size="small"
                onClick={() => { if (window.confirm('Remove all Form 2441 data?')) { dispatch({ type: 'CLEAR_FORM2441' }); onRemoveAll(); } }}
                sx={{ color: '#b0bec5', border: '1px solid #e0e0e0', borderRadius: 1, p: 0.4, '&:hover': { color: '#c62828', bgcolor: 'rgba(198,40,40,0.06)', borderColor: '#ef9a9a' } }}>
                <DeleteOutlinedIcon sx={{ fontSize: 15 }} />
              </IconButton>
            </Tooltip>
          )}
        </Box>
      </Box>

      {/* Part I — Care Providers */}
      <Box sx={{ mb: 2.5 }}>
        <Box sx={{ bgcolor: '#1a3a5c', px: 2, py: 0.6, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '4px 4px 0 0' }}>
          <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.68rem', letterSpacing: 0.5 }}>
            Part I — Care Providers
          </Typography>
          <Button size="small" startIcon={<AddIcon />} onClick={() => dispatch({ type: 'ADD_2441_PROVIDER' })}
            sx={{ color: '#90caf9', fontSize: '0.68rem', py: 0, minWidth: 0, textTransform: 'none' }}>
            Add Provider
          </Button>
        </Box>
        <Box sx={{ border: '1px solid #ce93d8', borderTop: 'none', borderRadius: '0 0 4px 4px', p: providers.length ? 1.5 : 0 }}>
          {providers.length === 0 ? (
            <Box sx={{ py: 2.5, textAlign: 'center', color: '#aaa', borderTop: '1px solid #f3e5f5' }}>
              <Typography variant="caption">No providers added. Add the daycare, camp, or individual who provided care.</Typography>
            </Box>
          ) : (
            providers.map((p, i) => (
              <ProviderCard key={p.id} provider={p} index={i}
                onUpdate={vals => dispatch({ type: 'UPDATE_2441_PROVIDER', id: p.id, values: vals })}
                onRemove={() => dispatch({ type: 'REMOVE_2441_PROVIDER', id: p.id })} />
            ))
          )}
        </Box>
      </Box>

      {/* Part II — Qualifying Persons */}
      <Box sx={{ mb: 2.5 }}>
        <Box sx={{ bgcolor: '#1a3a5c', px: 2, py: 0.6, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '4px 4px 0 0' }}>
          <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.68rem', letterSpacing: 0.5 }}>
            Part II — Qualifying Persons
          </Typography>
          <Button size="small" startIcon={<AddIcon />} onClick={() => dispatch({ type: 'ADD_2441_PERSON' })}
            sx={{ color: '#90caf9', fontSize: '0.68rem', py: 0, minWidth: 0, textTransform: 'none' }}>
            Add Person
          </Button>
        </Box>
        <Box sx={{ border: '1px solid #a5d6a7', borderTop: 'none', borderRadius: '0 0 4px 4px', p: persons.length ? 1.5 : 0 }}>
          {persons.length === 0 ? (
            <Box sx={{ py: 2.5, textAlign: 'center', color: '#aaa', borderTop: '1px solid #e8f5e9' }}>
              <Typography variant="caption">No qualifying persons added. Add each child or dependent for whom care was provided.</Typography>
            </Box>
          ) : (
            persons.map((p, i) => (
              <PersonCard key={p.id} person={p} index={i}
                onUpdate={vals => dispatch({ type: 'UPDATE_2441_PERSON', id: p.id, values: vals })}
                onRemove={() => dispatch({ type: 'REMOVE_2441_PERSON', id: p.id })} />
            ))
          )}
        </Box>
      </Box>

      {/* Employer DCAP */}
      <Box sx={{ mb: 2.5, p: 2, bgcolor: '#fff8e1', border: '1px solid #ffe082', borderRadius: 1 }}>
        <Typography variant="caption" sx={{ fontWeight: 700, color: '#e65100', fontSize: '0.68rem', display: 'block', mb: 1, textTransform: 'uppercase', letterSpacing: 0.5 }}>
          Employer-Provided Dependent Care Benefits (W-2 Box 10)
        </Typography>
        <Grid container spacing={1.5} sx={{ alignItems: 'center' }}>
          <Grid xs={5}>
            <AmtField
              label="Total DCAP from W-2 Box 10"
              value={dcap}
              onChange={v => dispatch({ type: 'SET_FIELD', field: 'form2441Dcap', value: v })}
            />
          </Grid>
          <Grid xs={7}>
            <Typography variant="caption" sx={{ color: '#7f4f00', fontSize: '0.68rem', lineHeight: 1.5 }}>
              Employer-sponsored dependent care reduces your eligible expenses dollar-for-dollar.
              Check both W-2s for Box 10. If $0, leave blank.
            </Typography>
          </Grid>
        </Grid>
      </Box>

      {/* Credit Summary */}
      {persons.length > 0 && (
        <Box sx={{ p: 2, bgcolor: '#e8f5e9', border: '1px solid #a5d6a7', borderRadius: 1 }}>
          <Typography variant="caption" sx={{ fontWeight: 700, color: '#1a3a5c', display: 'block', mb: 1.25, textTransform: 'uppercase', fontSize: '0.68rem', letterSpacing: 0.5 }}>
            Credit Calculation Summary
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, mb: 1.5, fontSize: '0.78rem' }}>
            {[
              ['Total qualifying expenses', `$${totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 2 })}`],
              [`Expense limit (${persons.length >= 2 ? '2+ persons' : '1 person'})`, `$${expCap.toLocaleString()}`],
              ['Employer DCAP reduction', `−$${num(dcap).toLocaleString('en-US', { minimumFractionDigits: 2 })}`],
              ['Net eligible expenses', `$${eligible.toLocaleString('en-US', { minimumFractionDigits: 2 })}`],
              [`Credit rate (AGI-based, ${Math.round(rate * 100)}%)`, `× ${Math.round(rate * 100)}%`],
            ].map(([label, value]) => (
              <Box key={label} sx={{ display: 'flex', justifyContent: 'space-between', color: '#333' }}>
                <Typography variant="caption" sx={{ fontSize: '0.75rem', color: '#555' }}>{label}</Typography>
                <Typography variant="caption" sx={{ fontSize: '0.75rem', fontFamily: 'monospace', fontWeight: 600 }}>{value}</Typography>
              </Box>
            ))}
            <Divider sx={{ my: 0.5 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="caption" sx={{ fontSize: '0.78rem', fontWeight: 700, color: '#1a3a5c' }}>
                Estimated credit → Line 20
              </Typography>
              <Typography variant="h6" sx={{ fontFamily: 'monospace', fontWeight: 800, color: '#2e7d32', lineHeight: 1.2 }}>
                ${credit.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </Typography>
            </Box>
          </Box>

          <Typography variant="caption" sx={{ color: '#555', fontSize: '0.65rem', display: 'block' }}>
            Both spouses must have earned income (or be full-time students) to claim this credit.
            This credit is <strong>nonrefundable</strong> — it reduces tax owed to $0 but does not generate a refund.
          </Typography>
        </Box>
      )}

      <JsonDataDialog
        open={jsonOpen}
        onClose={() => setJsonOpen(false)}
        title="Form 2441 — Child and Dependent Care Data"
        data={jsonData}
        onApply={handleApply}
      />
    </Box>
  );
}
