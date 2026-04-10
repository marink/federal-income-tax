import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export default function SectionHeader({ title, subtitle, inlineSubtitle }) {
  return (
    <Box sx={{ bgcolor: '#1a3a5c', px: 2, py: 0.75, borderTop: '2px solid #0d2540', display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
      <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, fontSize: '0.7rem' }}>
        {title}
      </Typography>
      {subtitle && !inlineSubtitle && (
        <Typography variant="caption" sx={{ color: '#90caf9', display: 'block', width: '100%', fontSize: '0.68rem' }}>
          {subtitle}
        </Typography>
      )}
      {subtitle && inlineSubtitle && (
        <Typography variant="caption" sx={{ color: '#90caf9', fontSize: '0.68rem' }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}
