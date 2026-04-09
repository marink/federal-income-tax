'use client';
import { useState, useEffect, useCallback } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PersonIcon from '@mui/icons-material/Person';
import ArticleIcon from '@mui/icons-material/Article';
import CloseIcon from '@mui/icons-material/Close';
import DataObjectIcon from '@mui/icons-material/DataObject';
import TaxSummaryBar from './TaxSummaryBar';
import LeftSidebar from './LeftSidebar';
import TaxpayerPanel from './panels/TaxpayerPanel';
import W2Panel from './panels/W2Panel';
import JsonDataDialog from './JsonDataDialog';
import FilingStatusSection from './sections/FilingStatusSection';
import DependentsSection from './sections/DependentsSection';
import IncomeSection from './sections/IncomeSection';
import TotalIncomeAGISection from './sections/TotalIncomeAGISection';
import TaxCreditsSection from './sections/TaxCreditsSection';
import PaymentsSection from './sections/PaymentsSection';
import RefundSection from './sections/RefundSection';
import { useTaxForm } from '@/context/TaxFormContext';
import { listProfiles, saveProfile, deleteProfile } from '@/lib/db';

const FORM_SECTIONS = [
  { id: 'status',   title: 'Filing Status & Deduction Qualifiers', page: 'Page 1',      component: FilingStatusSection },
  { id: 'deps',     title: 'Dependents',                           page: 'Page 1',      component: DependentsSection },
  { id: 'income',   title: 'Income',                               page: 'Lines 1a–8',  component: IncomeSection },
  { id: 'agi',      title: 'Total Income & AGI',                   page: 'Lines 9–11',  component: TotalIncomeAGISection },
  { id: 'tax',      title: 'Tax and Credits',                      page: 'Lines 12–24', component: TaxCreditsSection },
  { id: 'payments', title: 'Payments',                             page: 'Lines 25–33', component: PaymentsSection },
  { id: 'refund',   title: 'Refund / Amount You Owe',              page: 'Lines 34–38', component: RefundSection },
];

// Tab definitions
const ALL_TABS = [
  { id: 0, icon: AssignmentIcon, label: () => 'Form 1040',        closeable: false },
  { id: 1, icon: PersonIcon,     label: () => 'Taxpayer Info',    closeable: true  },
  { id: 2, icon: ArticleIcon,    label: (w2s) => w2s > 0 ? `W-2 Forms (${w2s})` : 'W-2 Forms', closeable: true },
];

// ── Closeable tab label ───────────────────────────────────────────────────────
function TabLabel({ tab, onClose, w2Count }) {
  const Icon = tab.icon;
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
      <Icon sx={{ fontSize: 15 }} />
      <span style={{ fontSize: '0.78rem' }}>{tab.label(w2Count)}</span>
      {tab.closeable && (
        <Box
          component="span"
          onClick={e => { e.stopPropagation(); onClose(tab.id); }}
          sx={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: 16, height: 16, borderRadius: '50%', ml: 0.25,
            '&:hover': { bgcolor: 'rgba(0,0,0,0.12)' },
            cursor: 'pointer',
          }}
        >
          <CloseIcon sx={{ fontSize: 11, pointerEvents: 'none' }} />
        </Box>
      )}
    </Box>
  );
}

function buildDisplayName(form) {
  const name = [form.firstName, form.lastName].filter(Boolean).join(' ') || 'Unnamed Return';
  return form.ssn ? `${name} — ${form.ssn}` : name;
}

// Fields excluded from the Form 1040 JSON view (they live in their own panels)
const EXCLUDED_FROM_FORM_JSON = new Set([
  'w2s', '_profileId',
  'firstName', 'lastName', 'middleInitial', 'ssn',
  'spouseFirstName', 'spouseLastName', 'spouseMiddleInitial', 'spouseSSN',
  'address', 'city', 'state', 'zip',
]);

// ── Form 1040 accordion view ──────────────────────────────────────────────────
function Form1040View({ onReset }) {
  const { form, dispatch } = useTaxForm();
  const [jsonOpen, setJsonOpen] = useState(false);

  const formLineData = Object.fromEntries(
    Object.entries(form).filter(([k]) => !EXCLUDED_FROM_FORM_JSON.has(k))
  );

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto', px: 2, py: 1.5 }}>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
        <Tooltip title="View / edit Form 1040 line data as JSON" arrow>
          <Box onClick={() => setJsonOpen(true)}
            sx={{ display: 'flex', alignItems: 'center', gap: 0.5, px: 1, py: 0.4, borderRadius: 1, cursor: 'pointer', border: '1px solid #e0e0e0', bgcolor: '#f5f5f5', color: '#607d8b', fontSize: '0.68rem', fontWeight: 600, fontFamily: 'monospace', userSelect: 'none', '&:hover': { bgcolor: '#e8f0fe', borderColor: '#90a4ae', color: '#1a3a5c' }, transition: 'all 0.15s' }}>
            <DataObjectIcon sx={{ fontSize: 15 }} /><span>JSON</span>
          </Box>
        </Tooltip>
      </Box>

      {FORM_SECTIONS.map((section, idx) => {
        const Component = section.component;
        return (
          <Accordion key={section.id} defaultExpanded={idx <= 2}
            sx={{ mb: 1, border: '1px solid #ddd', borderRadius: '4px !important', '&:before': { display: 'none' }, boxShadow: 1 }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}
              sx={{ bgcolor: '#f8f9fa', borderBottom: '1px solid #e0e0e0', minHeight: 40,
                '&.Mui-expanded': { bgcolor: '#e8f0fe', minHeight: 40 },
                '& .MuiAccordionSummary-content': { my: 0.5 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Typography variant="body2" fontWeight={700} color="#1a3a5c" sx={{ fontSize: '0.82rem' }}>
                  {section.title}
                </Typography>
                <Chip size="small" label={section.page} variant="outlined" sx={{ fontSize: '0.62rem', height: 17 }} />
              </Box>
            </AccordionSummary>
            <AccordionDetails sx={{ p: 0 }}>
              <Paper elevation={0} sx={{ borderRadius: 0 }}>
                <Component />
              </Paper>
            </AccordionDetails>
          </Accordion>
        );
      })}

      <Box sx={{ mt: 1.5, p: 1.5, bgcolor: '#fff', border: '1px solid #e0e0e0', borderRadius: 1 }}>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.25 }}>
          <strong>Disclaimer:</strong> For estimation purposes only. Complex situations (AMT, passive activity rules, foreign tax, etc.) may require additional schedules. Always verify with a qualified tax professional.
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
          Sources: IRS Form 1040 (2025) · IRS Form 1040 Instructions (Tax Year 2025, pub. Feb 25, 2026)
        </Typography>
        <Typography
          variant="caption"
          onClick={onReset}
          sx={{ color: '#bdbdbd', fontSize: '0.65rem', cursor: 'pointer', textDecoration: 'underline', textDecorationStyle: 'dotted', '&:hover': { color: '#e57373' } }}
        >
          Reset all fields
        </Typography>
      </Box>

      <JsonDataDialog
        open={jsonOpen}
        onClose={() => setJsonOpen(false)}
        title="Form 1040 — Line Data"
        data={formLineData}
        onApply={(parsed) => dispatch({ type: 'SET_MANY', values: parsed })}
      />
    </Box>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function Form1040() {
  const { form, dispatch } = useTaxForm();

  // Tab open state — tab 0 always open
  const [openTabs, setOpenTabs]   = useState(new Set([0]));
  const [activeTab, setActiveTab] = useState(0);
  const [profiles, setProfiles]   = useState([]);
  const [savedFlash, setSavedFlash] = useState(false);
  const [errorMsg, setErrorMsg]     = useState('');

  const refreshProfiles = useCallback(async () => {
    try { setProfiles(await listProfiles()); } catch (e) { console.error(e); }
  }, []);
  useEffect(() => { refreshProfiles(); }, [refreshProfiles]);

  // Open a tab (from sidebar or tab bar)
  const openTab = (id) => {
    setOpenTabs(prev => new Set([...prev, id]));
    setActiveTab(id);
  };

  // Close a tab — fall back to Form 1040
  const closeTab = (id) => {
    if (id === 0) return;
    setOpenTabs(prev => { const s = new Set(prev); s.delete(id); return s; });
    if (activeTab === id) setActiveTab(0);
  };

  const handleSave = async () => {
    try {
      let id = form._profileId;
      if (!id) {
        id = crypto.randomUUID();
        dispatch({ type: 'SET_FIELD', field: '_profileId', value: id });
      }
      const { _profileId, ...formData } = form;
      await saveProfile(id, buildDisplayName(form), formData);
      await refreshProfiles();
      setSavedFlash(true);
    } catch { setErrorMsg('Failed to save profile.'); }
  };

  const handleLoad = (id) => {
    if (!id) { dispatch({ type: 'RESET' }); return; }
    const p = profiles.find(p => p.id === id);
    if (p) dispatch({ type: 'SET_MANY', values: { ...p.data, _profileId: id } });
  };

  const handleDelete = async () => {
    if (!form._profileId) return;
    if (!window.confirm(`Delete profile "${buildDisplayName(form)}"? This cannot be undone.`)) return;
    try {
      await deleteProfile(form._profileId);
      dispatch({ type: 'RESET' });
      await refreshProfiles();
    } catch { setErrorMsg('Failed to delete profile.'); }
  };

  const handleReset = () => {
    if (!window.confirm('Reset ALL fields? This will permanently clear everything you have entered. This cannot be undone.')) return;
    dispatch({ type: 'RESET' });
    setOpenTabs(new Set([0]));
    setActiveTab(0);
  };

  const w2Count = (form.w2s || []).length;

  // Auto-switch away from Taxpayer tab when W-2s are added
  useEffect(() => {
    if (w2Count > 0 && activeTab === 1) setActiveTab(0);
  }, [w2Count]); // eslint-disable-line react-hooks/exhaustive-deps

  // Tab 1 (Taxpayer Info) is only shown when no W-2s are present
  const visibleTabs = ALL_TABS.filter(t => openTabs.has(t.id) && (t.id !== 1 || w2Count === 0));

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden', bgcolor: '#f0f2f5' }}>

      <TaxSummaryBar
        profiles={profiles}
        onSave={handleSave}
        onLoad={handleLoad}
        onDelete={handleDelete}
        savedFlash={savedFlash}
      />

      <Box sx={{ display: 'flex', flex: 1, overflow: 'hidden' }}>

        <LeftSidebar activeTab={activeTab} onTabChange={openTab} />

        {/* Right column: header + sticky tab bar + scrollable content */}
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

          {/* Compact IRS header — does not scroll */}
          <Box sx={{ bgcolor: '#fff', borderBottom: '1px solid #e0e0e0', px: 3, py: 0.75, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
            <Box>
              <Typography variant="subtitle1" fontWeight={800} color="#1a3a5c" sx={{ lineHeight: 1.1 }}>
                Form <span style={{ fontSize: '1.3rem' }}>1040</span>
                <Typography component="span" variant="caption" sx={{ ml: 1.5, color: '#777', fontWeight: 400, fontSize: '0.7rem' }}>
                  U.S. Individual Income Tax Return · Internal Revenue Service
                </Typography>
              </Typography>
              <Typography variant="caption" sx={{ color: '#999', fontSize: '0.63rem' }}>
                Tax year Jan. 1–Dec. 31, 2025
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 0.75 }}>
              <Chip size="small" label="OMB No. 1545-0074" variant="outlined" sx={{ fontSize: '0.6rem', height: 18 }} />
              <Chip size="small" label="Tax Year 2025" color="primary" sx={{ fontSize: '0.6rem', height: 18 }} />
            </Box>
          </Box>

          {/* Tab bar — does not scroll */}
          <Box sx={{ bgcolor: '#fff', borderBottom: '2px solid #e8f0fe', display: 'flex', alignItems: 'center', flexShrink: 0, boxShadow: '0 2px 4px rgba(0,0,0,0.06)' }}>
            <Tabs
              value={visibleTabs.some(t => t.id === activeTab) ? activeTab : 0}
              onChange={(_, v) => setActiveTab(v)}
              sx={{
                minHeight: 38, px: 1, flex: 1,
                '& .MuiTab-root': { minHeight: 38, textTransform: 'none', fontWeight: 500, py: 0, px: 1.5 },
                '& .Mui-selected': { fontWeight: 700 },
              }}
            >
              {visibleTabs.map(tab => (
                <Tab
                  key={tab.id}
                  value={tab.id}
                  label={<TabLabel tab={tab} onClose={closeTab} w2Count={w2Count} />}
                />
              ))}
            </Tabs>
          </Box>

          {/* Scrollable content only */}
          <Box sx={{ flex: 1, overflowY: 'auto' }}>
            {activeTab === 0 && <Form1040View onReset={handleReset} />}
            {activeTab === 1 && w2Count === 0 && <TaxpayerPanel />}
            {activeTab === 2 && <W2Panel />}
          </Box>

        </Box>
      </Box>

      <Snackbar open={savedFlash} autoHideDuration={2000} onClose={() => setSavedFlash(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="success" onClose={() => setSavedFlash(false)}>
          Profile "{buildDisplayName(form)}" saved.
        </Alert>
      </Snackbar>
      <Snackbar open={!!errorMsg} autoHideDuration={4000} onClose={() => setErrorMsg('')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="error" onClose={() => setErrorMsg('')}>{errorMsg}</Alert>
      </Snackbar>
    </Box>
  );
}
