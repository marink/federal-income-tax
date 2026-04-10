'use client';
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Dialog from '@mui/material/Dialog';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import CloseIcon from '@mui/icons-material/Close';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import CompressIcon from '@mui/icons-material/Compress';
import RefreshIcon from '@mui/icons-material/Refresh';
import DataObjectIcon from '@mui/icons-material/DataObject';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import ErrorOutlinedIcon from '@mui/icons-material/ErrorOutlined';
import { json } from '@codemirror/lang-json';
import { oneDark } from '@codemirror/theme-one-dark';

const CodeMirror = dynamic(() => import('@uiw/react-codemirror'), { ssr: false });

function ToolbarButton({ onClick, disabled, icon, label, active }) {
  return (
    <Tooltip title={label}>
      <span>
        <Button size="small" onClick={onClick} disabled={disabled} startIcon={icon}
          sx={{
            color: active ? '#a5d6a7' : disabled ? '#555' : '#ccc',
            fontSize: '0.72rem', textTransform: 'none', px: 1, py: 0.4, minWidth: 0,
            '&:hover': { bgcolor: 'rgba(255,255,255,0.08)' },
            '&.Mui-disabled': { color: '#555 !important' },
          }}>
          {label}
        </Button>
      </span>
    </Tooltip>
  );
}

/**
 * Reusable JSON editor dialog.
 *
 * Props:
 *   open       – boolean
 *   onClose    – () => void
 *   title      – string (dialog heading)
 *   data       – any (initial data; object or array)
 *   onApply    – (parsed: any) => void  (called when user clicks Apply)
 *   readonly   – boolean (hide Apply button, show info message instead)
 */
export default function JsonDataDialog({ open, onClose, title = 'Raw Data', data, onApply, readonly = false }) {
  const [value, setValue] = useState('');
  const [copied, setCopied] = useState(false);

  // Snapshot data when dialog opens
  useEffect(() => {
    if (open) setValue(JSON.stringify(data, null, 2));
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  // Live validation — allow objects AND arrays
  let parsed = null;
  let parseError = null;
  try {
    parsed = JSON.parse(value);
    if (parsed === null || parsed === undefined) parseError = 'Value cannot be null';
  } catch (e) {
    parseError = e.message;
  }
  const isValid = !parseError;

  const handleFormat  = () => { if (isValid) setValue(JSON.stringify(parsed, null, 2)); };
  const handleMinify  = () => { if (isValid) setValue(JSON.stringify(parsed)); };
  const handleCopy    = async () => {
    try { await navigator.clipboard.writeText(value); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  };
  const handleReset   = () => setValue(JSON.stringify(data, null, 2));
  const handleApply   = () => { if (!isValid || readonly) return; onApply?.(parsed); onClose(); };

  const byteSize   = new TextEncoder().encode(value).length;
  const lineCount  = value.split('\n').length;
  const fieldCount = isValid && parsed && typeof parsed === 'object' && !Array.isArray(parsed)
    ? Object.keys(parsed).length
    : isValid && Array.isArray(parsed) ? parsed.length : 0;
  const countLabel = Array.isArray(parsed) ? `${fieldCount} items` : `${fieldCount} fields`;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth
      slotProps={{ paper: { sx: { height: '82vh', display: 'flex', flexDirection: 'column', bgcolor: '#1e1e1e', backgroundImage: 'none' } } }}>

      {/* Title bar */}
      <Box sx={{ bgcolor: '#1a3a5c', px: 2, py: 0.75, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0, borderBottom: '1px solid #0d2540' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <DataObjectIcon sx={{ fontSize: 18, color: '#90caf9' }} />
          <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '0.88rem' }}>{title}</Typography>
          <Chip size="small"
            icon={isValid
              ? <CheckCircleOutlinedIcon sx={{ fontSize: '12px !important', color: '#a5d6a7 !important' }} />
              : <ErrorOutlinedIcon sx={{ fontSize: '12px !important', color: '#ef9a9a !important' }} />}
            label={isValid ? 'Valid JSON' : 'Invalid JSON'}
            sx={{ bgcolor: isValid ? 'rgba(46,125,50,0.35)' : 'rgba(198,40,40,0.35)', color: isValid ? '#a5d6a7' : '#ef9a9a', fontSize: '0.62rem', height: 18, border: `1px solid ${isValid ? '#388e3c' : '#c62828'}` }}
          />
          {readonly && <Chip size="small" label="read-only" sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)', fontSize: '0.6rem', height: 18 }} />}
        </Box>
        <IconButton size="small" onClick={onClose} sx={{ color: 'rgba(255,255,255,0.6)', p: 0.4 }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Toolbar */}
      <Box sx={{ bgcolor: '#252526', px: 1, py: 0.5, display: 'flex', alignItems: 'center', gap: 0.25, flexShrink: 0, borderBottom: '1px solid #3c3c3c' }}>
        <ToolbarButton onClick={handleFormat} disabled={!isValid} icon={<FormatAlignLeftIcon sx={{ fontSize: 15 }} />} label="Format" />
        <ToolbarButton onClick={handleMinify} disabled={!isValid} icon={<CompressIcon sx={{ fontSize: 15 }} />} label="Minify" />
        <Divider orientation="vertical" flexItem sx={{ bgcolor: '#444', mx: 0.5, my: 0.5 }} />
        <ToolbarButton onClick={handleCopy} icon={<ContentCopyIcon sx={{ fontSize: 15 }} />} label={copied ? 'Copied!' : 'Copy'} active={copied} />
        <Divider orientation="vertical" flexItem sx={{ bgcolor: '#444', mx: 0.5, my: 0.5 }} />
        <ToolbarButton onClick={handleReset} icon={<RefreshIcon sx={{ fontSize: 15 }} />} label="Reset to current" />
        <Box sx={{ flex: 1 }} />
        {!isValid && (
          <Typography variant="caption" sx={{ color: '#f48771', fontSize: '0.65rem', pr: 1, maxWidth: 260, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {parseError}
          </Typography>
        )}
      </Box>

      {/* Editor */}
      <Box sx={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
        <CodeMirror
          value={value}
          height="100%"
          style={{ height: '100%', fontSize: '13px' }}
          extensions={[json()]}
          theme={oneDark}
          onChange={setValue}
          readOnly={readonly}
          basicSetup={{ lineNumbers: true, highlightActiveLineGutter: true, foldGutter: true, bracketMatching: true, closeBrackets: !readonly, autocompletion: !readonly, highlightActiveLine: true, highlightSelectionMatches: true, searchKeymap: true }}
        />
        {!isValid && (
          <Box sx={{ position: 'absolute', inset: 0, pointerEvents: 'none', border: '2px solid rgba(198,40,40,0.5)' }} />
        )}
      </Box>

      {/* Status bar */}
      <Box sx={{ bgcolor: '#007acc', px: 2, py: 0.4, display: 'flex', alignItems: 'center', flexShrink: 0, borderTop: '1px solid #005a9e' }}>
        <Typography sx={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.65rem', fontFamily: 'monospace' }}>
          {lineCount} lines · {isValid ? countLabel : 'invalid'} · {byteSize} bytes
        </Typography>
        <Box sx={{ flex: 1 }} />
        <Button size="small" onClick={onClose}
          sx={{ color: 'rgba(255,255,255,0.75)', textTransform: 'none', fontSize: '0.72rem', px: 1.5, mr: 0.5 }}>
          {readonly ? 'Close' : 'Cancel'}
        </Button>
        {!readonly && (
          <Button size="small" variant="contained" onClick={handleApply} disabled={!isValid}
            sx={{ textTransform: 'none', fontSize: '0.72rem', px: 1.5, bgcolor: 'rgba(255,255,255,0.15)', '&:hover': { bgcolor: 'rgba(255,255,255,0.25)' }, '&.Mui-disabled': { bgcolor: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.3)' } }}>
            Apply to Form
          </Button>
        )}
      </Box>
    </Dialog>
  );
}
