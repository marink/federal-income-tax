'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Grid from '@mui/material/Grid';
import Chip from '@mui/material/Chip';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined';
import AddIcon from '@mui/icons-material/Add';
import HelpOutlineIcon from '@mui/icons-material/HelpOutlined';
import SectionHeader from '@/components/ui/SectionHeader';
import { useTaxForm } from '@/context/TaxFormContext';
import { useState } from 'react';
import HelpDrawer from '@/components/ui/HelpDrawer';

export default function DependentsSection() {
  const { form, dispatch } = useTaxForm();
  const [helpOpen, setHelpOpen] = useState(false);

  const addDep  = () => dispatch({ type: 'ADD_DEPENDENT' });
  const remDep  = id => dispatch({ type: 'REMOVE_DEPENDENT', id });
  const updDep  = (id, values) => dispatch({ type: 'UPDATE_DEPENDENT', id, values });

  const numCTC = form.dependents.filter(d => d.ctc).length;
  const numCOD = form.dependents.filter(d => d.cod).length;

  return (
    <Box>
      <SectionHeader
        title="Dependents"
        subtitle="Qualifying Child for Child Tax Credit and Credit for Other Dependents"
        inlineSubtitle
      />
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
            List each person you can claim as a dependent. Check "CTC" for each qualifying child under 17 with a valid SSN.
          </Typography>
          <Tooltip title="View IRS dependent qualification rules">
            <IconButton size="small" onClick={() => setHelpOpen(true)} sx={{ color: '#1565c0', p: 0.25 }}>
              <HelpOutlineIcon sx={{ fontSize: 14 }} />
            </IconButton>
          </Tooltip>
        </Box>

        {form.dependents.length > 0 && (
          <Box sx={{ mb: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <Chip size="small" label={`${numCTC} Child Tax Credit qualifier(s)`} color="primary" variant="outlined" />
            <Chip size="small" label={`${numCOD} Credit for Other Dependents`} color="secondary" variant="outlined" />
          </Box>
        )}

        {form.dependents.map((dep, idx) => (
          <Box key={dep.id} sx={{ border: '1px solid #e0e0e0', borderRadius: 1, p: 1.5, mb: 1.5, bgcolor: '#fafafa' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Typography variant="caption" fontWeight={700} color="primary">Dependent {idx + 1}</Typography>
              <IconButton size="small" onClick={() => remDep(dep.id)} sx={{ color: '#c62828' }}>
                <DeleteOutlineIcon fontSize="small" />
              </IconButton>
            </Box>
            <Grid container spacing={1}>
              <Grid xs={6} sm={3}>
                <TextField fullWidth size="small" label="First Name" value={dep.firstName}
                  onChange={e => updDep(dep.id, { firstName: e.target.value })}
                  sx={{ '& input': { fontFamily: 'monospace', fontSize: '0.82rem' } }} />
              </Grid>
              <Grid xs={6} sm={3}>
                <TextField fullWidth size="small" label="Last Name" value={dep.lastName}
                  onChange={e => updDep(dep.id, { lastName: e.target.value })}
                  sx={{ '& input': { fontFamily: 'monospace', fontSize: '0.82rem' } }} />
              </Grid>
              <Grid xs={6} sm={3}>
                <TextField fullWidth size="small" label="SSN" value={dep.ssn}
                  onChange={e => updDep(dep.id, { ssn: e.target.value })} placeholder="XXX-XX-XXXX"
                  sx={{ '& input': { fontFamily: 'monospace', fontSize: '0.82rem' } }} />
              </Grid>
              <Grid xs={6} sm={3}>
                <TextField fullWidth size="small" label="Relationship" value={dep.relationship}
                  onChange={e => updDep(dep.id, { relationship: e.target.value })} placeholder="Son, Daughter…"
                  sx={{ '& input': { fontFamily: 'monospace', fontSize: '0.82rem' } }} />
              </Grid>
            </Grid>
            <Box sx={{ mt: 1, display: 'flex', flexWrap: 'wrap' }}>
              {[
                ['livedWithYou',    'Lived with you >½ year (5a)'],
                ['fulltimeStudent', 'Full-time student (6)'],
                ['disabled',        'Permanently disabled (6)'],
                ['ctc',             'Child Tax Credit (under 17, valid SSN)'],
                ['cod',             'Credit for Other Dependents'],
              ].map(([k, lbl]) => (
                <FormControlLabel key={k}
                  control={<Checkbox size="small" checked={!!dep[k]} onChange={e => updDep(dep.id, { [k]: e.target.checked })} />}
                  label={<Typography variant="caption">{lbl}</Typography>}
                  sx={{ mr: 2, '& .MuiFormControlLabel-label': { fontSize: '0.72rem' } }}
                />
              ))}
            </Box>
          </Box>
        ))}

        <Button startIcon={<AddIcon />} onClick={addDep} variant="outlined" size="small" sx={{ mt: 1 }}>
          Add Dependent
        </Button>
      </Box>

      <HelpDrawer open={helpOpen} onClose={() => setHelpOpen(false)} helpKey="dependents" lineId="Dependents" />
    </Box>
  );
}
