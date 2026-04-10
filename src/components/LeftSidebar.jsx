'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Badge from '@mui/material/Badge';
import Collapse from '@mui/material/Collapse';
import Chip from '@mui/material/Chip';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PersonIcon from '@mui/icons-material/Person';
import ArticleIcon from '@mui/icons-material/Article';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import ChildCareIcon from '@mui/icons-material/ChildCare';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import AddIcon from '@mui/icons-material/Add';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import CloseIcon from '@mui/icons-material/Close';
import { useTaxForm } from '@/context/TaxFormContext';
import { TOC_GROUPS } from '@/components/instructions/tocData';

const NARROW = 56;
const WIDE   = 260;

const NAV_SECTIONS = [
  { id: 0, icon: AssignmentIcon,     title: 'Form 1040',     description: 'Income, deductions, credits, and tax', badgeFn: () => null,                                         clearType: null, showFn: () => true },
  { id: 1, icon: PersonIcon,         title: 'Taxpayer Info', description: 'Filing status, name, SSN, address',    badgeFn: (f) => f.firstName ? null : '!',                    clearType: null, showFn: () => true },
  { id: 2, icon: ArticleIcon,        title: 'W-2 Forms',     description: 'Wages and federal withholding',        badgeFn: (f) => (f.w2s            || []).length || null,     clearType: 'CLEAR_W2S',      showFn: (f) => (f.w2s || []).length > 0 },
  { id: 5, icon: AccountBalanceIcon, title: '1099-INT',       description: 'Interest income → Line 2b',           badgeFn: (f) => (f.int1099s       || []).length || null,     clearType: 'CLEAR_1099INTS', showFn: (f) => (f.int1099s || []).length > 0 },
  { id: 6, icon: ChildCareIcon,        title: 'Form 2441',  description: 'Child & Dependent Care → Line 20',    badgeFn: (f) => (f.form2441Persons || []).length || null,    clearType: 'CLEAR_FORM2441', showFn: (f) => (f.form2441Persons || []).length > 0 || (f.form2441Providers || []).length > 0 },
  { id: 7, icon: MedicalServicesIcon, title: 'Form 8959',  description: 'Additional Medicare Tax → Line 23',   badgeFn: () => null,                                         clearType: 'CLEAR_FORM8959', showFn: (f) => !!f.form8959Active },
];

const FORM_CATALOG = [
  { label: 'W-2',         description: 'Wages & withholding',          icon: ArticleIcon,        action: { type: 'ADD_W2' },          tabId: 2,    available: true },
  { label: '1099-INT',    description: 'Interest income',               icon: AccountBalanceIcon, action: { type: 'ADD_1099INT' },     tabId: 5,    available: true },
  { label: 'Form 2441',   description: 'Child & dependent care credit', icon: ChildCareIcon,        action: null, tabId: 6,    available: true },
  { label: 'Form 8959',   description: 'Additional Medicare Tax (0.9%)', icon: MedicalServicesIcon, action: { type: 'ADD_FORM8959' }, tabId: 7, available: true },
  { divider: true },
  { label: 'Schedule A',  description: 'Itemized deductions',           icon: ArticleIcon,        action: null,                        tabId: null, available: false },
  { label: 'Schedule B',  description: 'Interest & dividends',          icon: ArticleIcon,        action: null,                        tabId: null, available: false },
  { label: 'Schedule C',  description: 'Business income (self-emp)',    icon: ArticleIcon,        action: null,                        tabId: null, available: false },
  { label: 'Schedule D',  description: 'Capital gains and losses',      icon: ArticleIcon,        action: null,                        tabId: null, available: false },
  { label: 'Schedule E',  description: 'Rental & pass-through income',  icon: ArticleIcon,        action: null,                        tabId: null, available: false },
  { label: 'Schedule SE', description: 'Self-employment tax',           icon: ArticleIcon,        action: null,                        tabId: null, available: false },
];

export default function LeftSidebar({ activeTab, onTabChange, activeInstrSection, onInstrSelect }) {
  const [expanded, setExpanded]       = useState(false);
  const [instrOpen, setInstrOpen]     = useState(false);
  const [openGroups, setOpenGroups]   = useState(new Set());
  const [menuAnchor, setMenuAnchor]   = useState(null);
  const { form, dispatch } = useTaxForm();

  const isInstrActive = activeTab === 3;

  function toggleGroup(id) {
    setOpenGroups(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function handleInstrItem(itemId) {
    onTabChange(3);
    onInstrSelect?.(itemId);
  }

  function handleClear(e, section) {
    e.stopPropagation();
    if (window.confirm(`Remove all ${section.title} data?`)) {
      dispatch({ type: section.clearType });
    }
  }

  function handleAddForm(entry) {
    setMenuAnchor(null);
    if (!entry.available) return;
    if (entry.action) dispatch(entry.action);
    if (entry.tabId !== null) onTabChange(entry.tabId);
  }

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
        bgcolor: '#1a3a5c', display: 'flex', alignItems: 'center',
        justifyContent: expanded ? 'space-between' : 'center',
        px: expanded ? 1.25 : 0, minHeight: 40, flexShrink: 0,
      }}>
        {expanded && (
          <Typography variant="caption" sx={{ color: '#90caf9', fontWeight: 700, fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: 0.5, whiteSpace: 'nowrap' }}>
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

        {/* Regular nav sections */}
        {NAV_SECTIONS.filter(s => s.showFn(form)).map(section => {
          const Icon = section.icon;
          const badge = section.badgeFn(form);
          const isActive = activeTab === section.id;

          return expanded ? (
            <Box key={section.id}
              onClick={() => onTabChange(section.id)}
              sx={{ display: 'flex', alignItems: 'center', gap: 1.25, px: 1.5, py: 0.9, cursor: 'pointer', bgcolor: isActive ? '#e8f0fe' : 'transparent', borderLeft: isActive ? '3px solid #1565c0' : '3px solid transparent', transition: 'background 0.15s', '&:hover': { bgcolor: isActive ? '#e8f0fe' : '#f5f5f5' } }}
            >
              <Badge badgeContent={badge} color={badge === '!' ? 'warning' : 'primary'} sx={{ flexShrink: 0, '& .MuiBadge-badge': { fontSize: '0.6rem', height: 14, minWidth: 14 } }}>
                <Icon sx={{ fontSize: 20, color: isActive ? '#1565c0' : '#546e7a' }} />
              </Badge>
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: isActive ? 700 : 500, fontSize: '0.78rem', color: isActive ? '#1565c0' : '#212121', lineHeight: 1.3 }}>
                  {section.title}
                </Typography>
                <Typography variant="caption" sx={{ fontSize: '0.65rem', color: '#888', lineHeight: 1.3, display: 'block' }}>
                  {section.description}
                </Typography>
              </Box>
              {section.clearType && badge && (
                <Tooltip title={`Remove all ${section.title}`} placement="right" arrow>
                  <IconButton size="small" onClick={e => handleClear(e, section)}
                    sx={{ p: 0.25, color: '#bbb', flexShrink: 0, '&:hover': { color: '#c62828', bgcolor: 'rgba(198,40,40,0.08)' } }}>
                    <CloseIcon sx={{ fontSize: 13 }} />
                  </IconButton>
                </Tooltip>
              )}
            </Box>
          ) : (
            <Tooltip key={section.id} title={section.title} placement="right" arrow>
              <Box onClick={() => onTabChange(section.id)}
                sx={{ display: 'flex', justifyContent: 'center', py: 0.75, cursor: 'pointer', bgcolor: isActive ? '#e8f0fe' : 'transparent', borderLeft: isActive ? '3px solid #1565c0' : '3px solid transparent', '&:hover': { bgcolor: '#f5f5f5' } }}
              >
                <Badge badgeContent={badge} color={badge === '!' ? 'warning' : 'primary'} sx={{ '& .MuiBadge-badge': { fontSize: '0.6rem', height: 14, minWidth: 14 } }}>
                  <Icon sx={{ fontSize: 22, color: isActive ? '#1565c0' : '#546e7a' }} />
                </Badge>
              </Box>
            </Tooltip>
          );
        })}

        {/* Instructions */}
        {!expanded ? (
          <Tooltip title="Instructions" placement="right" arrow>
            <Box onClick={() => onTabChange(3)}
              sx={{ display: 'flex', justifyContent: 'center', py: 0.75, cursor: 'pointer', bgcolor: isInstrActive ? '#e8f0fe' : 'transparent', borderLeft: isInstrActive ? '3px solid #1565c0' : '3px solid transparent', '&:hover': { bgcolor: '#f5f5f5' } }}
            >
              <MenuBookIcon sx={{ fontSize: 22, color: isInstrActive ? '#1565c0' : '#546e7a' }} />
            </Box>
          </Tooltip>
        ) : (
          <Box>
            <Box
              onClick={() => { onTabChange(3); setInstrOpen(v => !v); }}
              sx={{ display: 'flex', alignItems: 'center', gap: 1.25, px: 1.5, py: 0.9, cursor: 'pointer', bgcolor: isInstrActive ? '#e8f0fe' : 'transparent', borderLeft: isInstrActive ? '3px solid #1565c0' : '3px solid transparent', '&:hover': { bgcolor: isInstrActive ? '#e8f0fe' : '#f5f5f5' } }}
            >
              <MenuBookIcon sx={{ fontSize: 20, color: isInstrActive ? '#1565c0' : '#546e7a', flexShrink: 0 }} />
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography variant="body2" sx={{ fontWeight: isInstrActive ? 700 : 500, fontSize: '0.78rem', color: isInstrActive ? '#1565c0' : '#212121', lineHeight: 1.3 }}>
                  Instructions
                </Typography>
                <Typography variant="caption" sx={{ fontSize: '0.65rem', color: '#888', lineHeight: 1.3, display: 'block' }}>
                  IRS Form 1040 line-by-line guide
                </Typography>
              </Box>
              <Box sx={{ flexShrink: 0, color: '#888' }}>
                {instrOpen ? <ExpandLessIcon sx={{ fontSize: 16 }} /> : <ExpandMoreIcon sx={{ fontSize: 16 }} />}
              </Box>
            </Box>

            <Collapse in={instrOpen}>
              <Box sx={{ borderLeft: '1px solid #e8eaf6', ml: 2.75, mb: 0.5 }}>
                {TOC_GROUPS.map(group => (
                  <Box key={group.id}>
                    <Box
                      onClick={() => toggleGroup(group.id)}
                      sx={{ display: 'flex', alignItems: 'center', gap: 0.75, px: 1, py: 0.5, cursor: 'pointer', '&:hover': { bgcolor: '#f5f5f5' } }}
                    >
                      <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: group.color, flexShrink: 0 }} />
                      <Typography sx={{ fontSize: '0.70rem', fontWeight: 600, color: '#333', flex: 1, lineHeight: 1.3 }}>
                        {group.label}
                      </Typography>
                      {group.badge && <Chip size="small" label={group.badge} sx={{ bgcolor: '#e8f5e9', color: '#2e7d32', fontSize: '0.52rem', height: 14, fontWeight: 700, px: 0 }} />}
                      {openGroups.has(group.id) ? <ExpandLessIcon sx={{ fontSize: 13, color: '#aaa', flexShrink: 0 }} /> : <ExpandMoreIcon sx={{ fontSize: 13, color: '#aaa', flexShrink: 0 }} />}
                    </Box>

                    <Collapse in={openGroups.has(group.id)}>
                      <Box sx={{ borderLeft: '1px solid #e0e0e0', ml: 1.25 }}>
                        {group.items.map(item => {
                          const isItemActive = activeInstrSection === item.id;
                          return (
                            <Box key={item.id} onClick={() => handleInstrItem(item.id)}
                              sx={{ px: 1.25, py: 0.4, cursor: 'pointer', fontSize: '0.68rem', color: isItemActive ? '#1565c0' : '#555', fontWeight: isItemActive ? 700 : 400, bgcolor: isItemActive ? '#e8f0fe' : 'transparent', borderLeft: isItemActive ? '2px solid #1565c0' : '2px solid transparent', lineHeight: 1.4, '&:hover': { bgcolor: '#f0f4ff', color: '#1565c0' } }}
                            >
                              {item.label}
                            </Box>
                          );
                        })}
                      </Box>
                    </Collapse>
                  </Box>
                ))}
              </Box>
            </Collapse>
          </Box>
        )}

      </Box>

      {/* Add Form button */}
      <Box sx={{ flexShrink: 0, borderTop: '1px solid #f0f0f0', px: 0.75, py: 0.75, display: 'flex', justifyContent: 'flex-end' }}>
        <Tooltip title="Add Form" placement="right" arrow>
          <IconButton
            onClick={e => setMenuAnchor(e.currentTarget)}
            size="small"
            sx={{
              bgcolor: '#1a3a5c', color: '#fff', width: 30, height: 30,
              '&:hover': { bgcolor: '#1565c0' },
              transition: 'background 0.15s',
              flexShrink: 0,
            }}
          >
            <AddIcon sx={{ fontSize: 17 }} />
          </IconButton>
        </Tooltip>

        <Menu
          anchorEl={menuAnchor}
          open={Boolean(menuAnchor)}
          onClose={() => setMenuAnchor(null)}
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
          transformOrigin={{ vertical: 'bottom', horizontal: 'left' }}
          slotProps={{ paper: { sx: { minWidth: 240, boxShadow: 3 } } }}
        >
          <Box sx={{ px: 2, py: 0.75, borderBottom: '1px solid #f0f0f0' }}>
            <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: '#90a4ae', textTransform: 'uppercase', letterSpacing: 0.5 }}>
              Add a Form
            </Typography>
          </Box>

          {FORM_CATALOG.map((entry, i) => {
            if (entry.divider) return <Divider key={`div-${i}`} sx={{ my: 0.5 }} />;
            const Icon = entry.icon;
            return (
              <MenuItem
                key={entry.label}
                onClick={() => handleAddForm(entry)}
                disabled={!entry.available}
                dense
                sx={{ py: 0.75, opacity: entry.available ? 1 : 0.45 }}
              >
                <ListItemIcon sx={{ minWidth: 32 }}>
                  <Icon sx={{ fontSize: 18, color: entry.available ? '#1565c0' : '#aaa' }} />
                </ListItemIcon>
                <ListItemText
                  primary={entry.label}
                  secondary={entry.available ? entry.description : `${entry.description} — coming soon`}
                  slotProps={{
                    primary: { sx: { fontSize: '0.80rem', fontWeight: 600, lineHeight: 1.3 } },
                    secondary: { sx: { fontSize: '0.65rem', lineHeight: 1.3 } },
                  }}
                />
              </MenuItem>
            );
          })}
        </Menu>
      </Box>

      {/* About — pinned at bottom */}
      <Box sx={{ flexShrink: 0, borderTop: '1px solid #e0e0e0' }}>
        {!expanded ? (
          <Tooltip title="About this App" placement="right" arrow>
            <Box onClick={() => onTabChange(4)}
              sx={{ display: 'flex', justifyContent: 'center', py: 0.75, cursor: 'pointer', bgcolor: activeTab === 4 ? '#e8f0fe' : 'transparent', borderLeft: activeTab === 4 ? '3px solid #1565c0' : '3px solid transparent', '&:hover': { bgcolor: '#f5f5f5' } }}>
              <InfoOutlinedIcon sx={{ fontSize: 20, color: activeTab === 4 ? '#1565c0' : '#90a4ae' }} />
            </Box>
          </Tooltip>
        ) : (
          <Box onClick={() => onTabChange(4)}
            sx={{ display: 'flex', alignItems: 'center', gap: 1.25, px: 1.5, py: 0.9, cursor: 'pointer', bgcolor: activeTab === 4 ? '#e8f0fe' : 'transparent', borderLeft: activeTab === 4 ? '3px solid #1565c0' : '3px solid transparent', '&:hover': { bgcolor: '#f5f5f5' } }}>
            <InfoOutlinedIcon sx={{ fontSize: 18, color: activeTab === 4 ? '#1565c0' : '#90a4ae' }} />
            <Typography variant="body2" sx={{ fontSize: '0.75rem', fontWeight: activeTab === 4 ? 700 : 400, color: activeTab === 4 ? '#1565c0' : '#888' }}>
              About this App
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
}
