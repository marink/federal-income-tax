'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Badge from '@mui/material/Badge';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PersonIcon from '@mui/icons-material/Person';
import ArticleIcon from '@mui/icons-material/Article';
import { useTaxForm } from '@/context/TaxFormContext';

const NARROW = 56;
const WIDE   = 220;

const SECTIONS = [
  {
    id: 0,
    icon: AssignmentIcon,
    title: 'Form 1040',
    description: 'Income, deductions, credits, and tax',
    badgeFn: () => null,
  },
  {
    id: 1,
    icon: PersonIcon,
    title: 'Taxpayer Info',
    description: 'Filing status, name, SSN, address',
    badgeFn: (form) => form.firstName ? null : '!',
  },
  {
    id: 2,
    icon: ArticleIcon,
    title: 'W-2 Forms',
    description: 'Wages and federal withholding',
    badgeFn: (form) => (form.w2s || []).length || null,
  },
];

export default function LeftSidebar({ activeTab, onTabChange }) {
  const [expanded, setExpanded] = useState(false);
  const { form } = useTaxForm();

  return (
    <Box
      component="aside"
      sx={{
        width: expanded ? WIDE : NARROW,
        minWidth: expanded ? WIDE : NARROW,
        transition: 'width 0.22s ease, min-width 0.22s ease',
        bgcolor: '#fff',
        borderRight: '1px solid #e0e0e0',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        flexShrink: 0,
        zIndex: 10,
      }}
    >
      {/* Header strip */}
      <Box sx={{
        bgcolor: '#1a3a5c',
        display: 'flex',
        alignItems: 'center',
        justifyContent: expanded ? 'space-between' : 'center',
        px: expanded ? 1.25 : 0,
        minHeight: 40,
        flexShrink: 0,
      }}>
        {expanded && (
          <Typography variant="caption" sx={{
            color: '#90caf9', fontWeight: 700, fontSize: '0.68rem',
            textTransform: 'uppercase', letterSpacing: 0.5, whiteSpace: 'nowrap',
          }}>
            Forms
          </Typography>
        )}
        <Tooltip title={expanded ? 'Collapse' : 'Expand'} placement="right">
          <IconButton size="small" onClick={() => setExpanded(v => !v)} sx={{ color: 'rgba(255,255,255,0.75)', p: 0.5 }}>
            {expanded ? <ChevronLeftIcon fontSize="small" /> : <ChevronRightIcon fontSize="small" />}
          </IconButton>
        </Tooltip>
      </Box>

      {/* Nav items */}
      <Box sx={{ flex: 1, overflowY: 'auto', py: 0.5 }}>
        {SECTIONS.filter(s => s.id !== 1 || (form.w2s || []).length === 0).map(section => {
          const Icon = section.icon;
          const badge = section.badgeFn(form);
          const isActive = activeTab === section.id;

          return expanded ? (
            /* Wide tile */
            <Box
              key={section.id}
              onClick={() => onTabChange(section.id)}
              sx={{
                display: 'flex', alignItems: 'flex-start', gap: 1.25,
                px: 1.5, py: 1,
                cursor: 'pointer',
                bgcolor: isActive ? '#e8f0fe' : 'transparent',
                borderLeft: isActive ? '3px solid #1565c0' : '3px solid transparent',
                transition: 'background 0.15s',
                '&:hover': { bgcolor: isActive ? '#e8f0fe' : '#f5f5f5' },
              }}
            >
              <Badge badgeContent={badge} color={badge === '!' ? 'warning' : 'primary'}
                sx={{ mt: 0.25, '& .MuiBadge-badge': { fontSize: '0.6rem', height: 14, minWidth: 14 } }}>
                <Icon sx={{ fontSize: 20, color: isActive ? '#1565c0' : '#546e7a', flexShrink: 0 }} />
              </Badge>
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="body2" sx={{
                  fontWeight: isActive ? 700 : 500, fontSize: '0.78rem',
                  color: isActive ? '#1565c0' : '#212121', lineHeight: 1.3,
                }}>
                  {section.title}
                </Typography>
                <Typography variant="caption" sx={{ fontSize: '0.65rem', color: '#888', lineHeight: 1.3, display: 'block' }}>
                  {section.description}
                </Typography>
              </Box>
            </Box>
          ) : (
            /* Narrow icon */
            <Tooltip key={section.id} title={section.title} placement="right" arrow>
              <Box
                onClick={() => onTabChange(section.id)}
                sx={{
                  display: 'flex', justifyContent: 'center', py: 0.75, cursor: 'pointer',
                  bgcolor: isActive ? '#e8f0fe' : 'transparent',
                  borderLeft: isActive ? '3px solid #1565c0' : '3px solid transparent',
                  '&:hover': { bgcolor: '#f5f5f5' },
                }}
              >
                <Badge badgeContent={badge} color={badge === '!' ? 'warning' : 'primary'}
                  sx={{ '& .MuiBadge-badge': { fontSize: '0.6rem', height: 14, minWidth: 14 } }}>
                  <Icon sx={{ fontSize: 22, color: isActive ? '#1565c0' : '#546e7a' }} />
                </Badge>
              </Box>
            </Tooltip>
          );
        })}
      </Box>
    </Box>
  );
}
