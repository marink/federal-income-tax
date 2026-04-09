'use client';
import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Divider from '@mui/material/Divider';
import helpContent from '@/lib/helpContent';

// Minimal markdown-bold renderer: **text** → <strong>text</strong>
function renderHelp(text) {
  if (!text) return null;
  return text.split('\n').map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <Typography key={i} variant="body2" sx={{ mb: 0.75, fontSize: '0.82rem', lineHeight: 1.6 }}>
        {parts.map((part, j) =>
          part.startsWith('**') && part.endsWith('**')
            ? <strong key={j}>{part.slice(2, -2)}</strong>
            : part
        )}
      </Typography>
    );
  });
}

export default function HelpDrawer({ open, onClose, helpKey, lineId }) {
  const content = helpContent[helpKey] || helpContent[`line${lineId}`] || '';

  return (
    <Drawer anchor="right" open={open} onClose={onClose} slotProps={{ paper: { sx: { width: 360 } } }}>
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="subtitle1" fontWeight={700} color="primary">
            Line {lineId} Instructions
          </Typography>
          <IconButton size="small" onClick={onClose}><CloseIcon /></IconButton>
        </Box>
        <Divider sx={{ mb: 2 }} />
        <Box sx={{ color: '#333' }}>
          {content ? renderHelp(content) : (
            <Typography variant="body2" color="text.secondary">
              See the IRS Form 1040 Instructions for details on this line.
            </Typography>
          )}
        </Box>
        <Divider sx={{ mt: 2, mb: 1 }} />
        <Typography variant="caption" color="text.secondary">
          Source: IRS Form 1040 Instructions (Tax Year 2025)
        </Typography>
      </Box>
    </Drawer>
  );
}
