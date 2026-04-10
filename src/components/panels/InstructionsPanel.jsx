'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { TOC_GROUPS, PDF, BASE, findItem } from '@/components/instructions/tocData';
import { SECTIONS } from '@/components/instructions/sectionContent';

// ── TOC overview (shown when no section is selected) ─────────────────────────
function TocOverview({ onSelect }) {
  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
        <MenuBookIcon sx={{ fontSize: 20, color: '#1a3a5c' }} />
        <Typography variant="h6" fontWeight={700} color="#1a3a5c">Form 1040 Instructions</Typography>
        <Chip size="small" label="Tax Year 2025" color="primary" sx={{ fontSize: '0.6rem', height: 18 }} />
      </Box>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
        IRS Form 1040 and 1040-SR · Published Feb 25, 2026 · Select a topic below or from the left sidebar.
      </Typography>

      <Box sx={{ display: 'flex', gap: 1, mb: 2.5 }}>
        <Box component="a" href={PDF} target="_blank" rel="noopener noreferrer"
          sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, px: 1.25, py: 0.5, borderRadius: 1, border: '1px solid #e0e0e0', color: '#c62828', fontSize: '0.7rem', fontWeight: 600, textDecoration: 'none', bgcolor: '#fff', '&:hover': { bgcolor: '#ffebee' } }}>
          <PictureAsPdfIcon sx={{ fontSize: 15 }} /> Full PDF ↗
        </Box>
        <Box component="a" href={BASE} target="_blank" rel="noopener noreferrer"
          sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, px: 1.25, py: 0.5, borderRadius: 1, border: '1px solid #e0e0e0', color: '#1565c0', fontSize: '0.7rem', fontWeight: 600, textDecoration: 'none', bgcolor: '#fff', '&:hover': { bgcolor: '#e8f0fe' } }}>
          <OpenInNewIcon sx={{ fontSize: 13 }} /> HTML ↗
        </Box>
      </Box>

      <Divider sx={{ mb: 2 }} />

      {TOC_GROUPS.map(group => (
        <Box key={group.id} sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.75 }}>
            <Box sx={{ width: 9, height: 9, borderRadius: '50%', bgcolor: group.color, flexShrink: 0 }} />
            <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: '#333' }}>{group.label}</Typography>
            {group.badge && <Chip size="small" label={group.badge} sx={{ bgcolor: '#e8f5e9', color: '#2e7d32', fontSize: '0.55rem', height: 16, fontWeight: 700 }} />}
          </Box>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, pl: 2 }}>
            {group.items.map(item => (
              <Box key={item.id} onClick={() => onSelect(item.id)}
                sx={{ px: 1, py: 0.35, borderRadius: 0.75, border: '1px solid #e8eaf6', bgcolor: '#f8f9ff', color: '#3949ab', fontSize: '0.72rem', cursor: 'pointer', '&:hover': { bgcolor: '#e8f0fe', borderColor: '#90a4ae', color: '#1565c0' }, transition: 'all 0.12s' }}>
                {item.label}
              </Box>
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  );
}

// ── Main panel ────────────────────────────────────────────────────────────────
export default function InstructionsPanel({ section, onSectionChange }) {
  const item = section ? findItem(section) : null;
  const ContentFn = section ? SECTIONS[section] : null;

  return (
    <Box sx={{ maxWidth: 780, mx: 'auto', px: 2.5, py: 2 }}>
      {section && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Tooltip title="Back to overview">
            <IconButton size="small" onClick={() => onSectionChange(null)} sx={{ color: '#546e7a' }}>
              <ArrowBackIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.72rem' }}>
            Instructions
          </Typography>
        </Box>
      )}

      {ContentFn
        ? <ContentFn />
        : <TocOverview onSelect={onSectionChange} />
      }
    </Box>
  );
}
