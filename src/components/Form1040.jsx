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
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import UnfoldLessIcon from '@mui/icons-material/UnfoldLess';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PersonIcon from '@mui/icons-material/Person';
import ArticleIcon from '@mui/icons-material/Article';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import ChildCareIcon from '@mui/icons-material/ChildCare';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import CloseIcon from '@mui/icons-material/Close';
import DataObjectIcon from '@mui/icons-material/DataObject';
import TaxSummaryBar from './TaxSummaryBar';
import LeftSidebar from './LeftSidebar';
import TaxpayerPanel from './panels/TaxpayerPanel';
import W2Panel from './panels/W2Panel';
import Int1099Panel from './panels/Int1099Panel';
import Form2441Panel from './panels/Form2441Panel';
import Form8959Panel from './panels/Form8959Panel';
import InstructionsPanel from './panels/InstructionsPanel';
import AboutPanel from './panels/AboutPanel';
import JsonDataDialog from './JsonDataDialog';
import FilingStatusSection from './sections/FilingStatusSection';
import DependentsSection from './sections/DependentsSection';
import IncomeSection from './sections/IncomeSection';
import TotalIncomeAGISection from './sections/TotalIncomeAGISection';
import TaxCreditsSection from './sections/TaxCreditsSection';
import PaymentsSection from './sections/PaymentsSection';
import RefundSection from './sections/RefundSection';
import TaxpayerHeaderSection from './sections/TaxpayerHeaderSection';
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
  { id: 0, icon: AssignmentIcon,    label: () => 'Form 1040',        closeable: false },
  { id: 1, icon: PersonIcon,        label: () => 'Taxpayer Info',    closeable: true  },
  { id: 2, icon: ArticleIcon,       label: (w2s) => w2s > 0 ? `W-2 Forms (${w2s})` : 'W-2 Forms', closeable: true },
  { id: 5, icon: AccountBalanceIcon,label: (_, n) => n > 0 ? `1099-INT (${n})` : '1099-INT',       closeable: true },
  { id: 6, icon: ChildCareIcon,          label: () => 'Form 2441',                                       closeable: true },
  { id: 7, icon: MedicalServicesIcon,   label: () => 'Form 8959',                                       closeable: true },
  { id: 3, icon: MenuBookIcon,          label: () => 'Instructions',     closeable: true  },
];

// ── Closeable tab label ───────────────────────────────────────────────────────
function TabLabel({ tab, onClose, w2Count, int1099Count }) {
  const Icon = tab.icon;
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
      <Icon sx={{ fontSize: 15 }} />
      <span style={{ fontSize: '0.78rem' }}>{tab.label(w2Count, int1099Count)}</span>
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
  const primaryW2 = (form.w2s || []).find(w => w.employeeName);
  const name = [form.firstName, form.lastName].filter(Boolean).join(' ')
    || primaryW2?.employeeName
    || 'Unnamed Return';
  const ssn = form.ssn || primaryW2?.employeeSSN || '';
  return ssn ? `${name} — ${ssn}` : name;
}

// Fields excluded from the Form 1040 JSON view (they live in their own panels)
const EXCLUDED_FROM_FORM_JSON = new Set([
  'w2s', 'int1099s', 'form2441Providers', 'form2441Persons', 'form2441Dcap', '_profileId',
  'firstName', 'lastName', 'middleInitial', 'ssn',
  'spouseFirstName', 'spouseLastName', 'spouseMiddleInitial', 'spouseSSN',
  'address', 'city', 'state', 'zip',
]);

// ── Form 1040 accordion view ──────────────────────────────────────────────────
function Form1040View({ onReset }) {
  const { form, dispatch } = useTaxForm();
  const [jsonOpen, setJsonOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState(
    () => new Set(FORM_SECTIONS.slice(0, 3).map(s => s.id))
  );

  const allIds = FORM_SECTIONS.map(s => s.id);

  const formLineData = Object.fromEntries(
    Object.entries(form).filter(([k]) => !EXCLUDED_FROM_FORM_JSON.has(k))
  );

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto', px: 2, py: 1.5 }}>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 0.75, mb: 1 }}>
        <Tooltip title="Expand all sections" arrow>
          <Box onClick={() => setExpandedSections(new Set(allIds))}
            sx={{ display: 'flex', alignItems: 'center', gap: 0.4, px: 1, py: 0.4, borderRadius: 1, cursor: 'pointer', border: '1px solid #e0e0e0', bgcolor: '#f5f5f5', color: '#607d8b', fontSize: '0.68rem', fontWeight: 600, userSelect: 'none', '&:hover': { bgcolor: '#e8f0fe', borderColor: '#90a4ae', color: '#1a3a5c' }, transition: 'all 0.15s' }}>
            <UnfoldMoreIcon sx={{ fontSize: 15 }} /><span>Expand all</span>
          </Box>
        </Tooltip>
        <Tooltip title="Collapse all sections" arrow>
          <Box onClick={() => setExpandedSections(new Set())}
            sx={{ display: 'flex', alignItems: 'center', gap: 0.4, px: 1, py: 0.4, borderRadius: 1, cursor: 'pointer', border: '1px solid #e0e0e0', bgcolor: '#f5f5f5', color: '#607d8b', fontSize: '0.68rem', fontWeight: 600, userSelect: 'none', '&:hover': { bgcolor: '#e8f0fe', borderColor: '#90a4ae', color: '#1a3a5c' }, transition: 'all 0.15s' }}>
            <UnfoldLessIcon sx={{ fontSize: 15 }} /><span>Collapse all</span>
          </Box>
        </Tooltip>
        <Tooltip title="View / edit Form 1040 line data as JSON" arrow>
          <Box onClick={() => setJsonOpen(true)}
            sx={{ display: 'flex', alignItems: 'center', gap: 0.5, px: 1, py: 0.4, borderRadius: 1, cursor: 'pointer', border: '1px solid #e0e0e0', bgcolor: '#f5f5f5', color: '#607d8b', fontSize: '0.68rem', fontWeight: 600, fontFamily: 'monospace', userSelect: 'none', '&:hover': { bgcolor: '#e8f0fe', borderColor: '#90a4ae', color: '#1a3a5c' }, transition: 'all 0.15s' }}>
            <DataObjectIcon sx={{ fontSize: 15 }} /><span>JSON</span>
          </Box>
        </Tooltip>
      </Box>

      {/* Non-collapsible accordion-style wrapper for taxpayer name/address */}
      <Box sx={{ mb: 1, border: '1px solid #ddd', borderRadius: '4px', boxShadow: 1, overflow: 'hidden' }}>
        <Box sx={{ bgcolor: '#e8f0fe', borderBottom: '1px solid #e0e0e0', px: 2, minHeight: 40, display: 'flex', alignItems: 'center' }}>
          <Typography variant="body2" fontWeight={700} color="#1a3a5c" sx={{ fontSize: '0.82rem' }}>
            Taxpayer Info
          </Typography>
        </Box>
        <TaxpayerHeaderSection />
      </Box>

      {FORM_SECTIONS.map((section, idx) => {
        const Component = section.component;
        return (
          <Accordion key={section.id}
            expanded={expandedSections.has(section.id)}
            onChange={(_, isExpanded) => setExpandedSections(prev => {
              const next = new Set(prev);
              isExpanded ? next.add(section.id) : next.delete(section.id);
              return next;
            })}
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
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
          <strong>Disclaimer:</strong> For estimation purposes only. Complex situations (AMT, passive activity rules, foreign tax, etc.) may require additional schedules. Always verify with a qualified tax professional.
        </Typography>

        {/* IRS source links */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 1 }}>
          <Typography
            component="a"
            href="https://www.irs.gov/pub/irs-pdf/f1040.pdf"
            target="_blank" rel="noopener noreferrer"
            variant="caption"
            sx={{ color: '#1565c0', fontSize: '0.68rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
          >
            IRS Form 1040 (2025) PDF ↗
          </Typography>
          <Typography
            component="a"
            href="https://www.irs.gov/pub/irs-pdf/i1040gi.pdf"
            target="_blank" rel="noopener noreferrer"
            variant="caption"
            sx={{ color: '#1565c0', fontSize: '0.68rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
          >
            Form 1040 Instructions (Tax Year 2025) ↗
          </Typography>
        </Box>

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
  const [openTabs, setOpenTabs]     = useState(new Set([0]));
  const [activeTab, setActiveTab]   = useState(0);
  const [instrSection, setInstrSection] = useState(null);
  const [profiles, setProfiles]     = useState([]);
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

  const w2Count       = (form.w2s      || []).length;
  const int1099Count  = (form.int1099s || []).length;

  const visibleTabs = ALL_TABS.filter(t => openTabs.has(t.id));

  // Keep tabs open once they have data
  useEffect(() => {
    if (int1099Count > 0) setOpenTabs(prev => new Set([...prev, 5]));
  }, [int1099Count]); // eslint-disable-line react-hooks/exhaustive-deps

  const form2441Count = (form.form2441Persons || []).length;
  useEffect(() => {
    if (form2441Count > 0) setOpenTabs(prev => new Set([...prev, 6]));
  }, [form2441Count]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (form.form8959Active) setOpenTabs(prev => new Set([...prev, 7]));
    else { setOpenTabs(prev => { const s = new Set(prev); s.delete(7); return s; }); if (activeTab === 7) setActiveTab(0); }
  }, [form.form8959Active]); // eslint-disable-line react-hooks/exhaustive-deps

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

        <LeftSidebar
          activeTab={activeTab}
          onTabChange={openTab}
          activeInstrSection={instrSection}
          onInstrSelect={(id) => { openTab(3); setInstrSection(id); }}
        />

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
                  label={<TabLabel tab={tab} onClose={closeTab} w2Count={w2Count} int1099Count={int1099Count} />}
                />
              ))}
            </Tabs>
          </Box>

          {/* Scrollable content only */}
          <Box sx={{ flex: 1, overflowY: 'auto' }}>
            {activeTab === 0 && <Form1040View onReset={handleReset} />}
            {activeTab === 1 && <TaxpayerPanel />}
            {activeTab === 2 && <W2Panel      onRemoveAll={() => closeTab(2)} />}
            {activeTab === 5 && <Int1099Panel  onRemoveAll={() => closeTab(5)} />}
            {activeTab === 6 && <Form2441Panel onRemoveAll={() => closeTab(6)} />}
            {activeTab === 7 && <Form8959Panel onRemoveAll={() => closeTab(7)} />}
            {activeTab === 3 && <InstructionsPanel section={instrSection} onSectionChange={setInstrSection} />}
            {activeTab === 4 && <AboutPanel />}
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
