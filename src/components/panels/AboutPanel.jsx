'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DataObjectIcon from '@mui/icons-material/DataObject';
import ArticleIcon from '@mui/icons-material/Article';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import SaveIcon from '@mui/icons-material/Save';
import StorageIcon from '@mui/icons-material/Storage';
import CalculateIcon from '@mui/icons-material/Calculate';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

function NavyHeader({ children }) {
  return (
    <Box sx={{ bgcolor: '#1a3a5c', px: 2, py: 0.8, borderRadius: '4px 4px 0 0', mb: 0 }}>
      <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '0.88rem', letterSpacing: 0.2 }}>
        {children}
      </Typography>
    </Box>
  );
}

function Card({ header, children, sx }) {
  return (
    <Box sx={{ border: '1px solid #0d2540', borderRadius: 1, overflow: 'hidden', mb: 2, ...sx }}>
      <NavyHeader>{header}</NavyHeader>
      <Box sx={{ p: 2, bgcolor: '#fff' }}>{children}</Box>
    </Box>
  );
}

function FeatureRow({ icon, title, description }) {
  return (
    <Box sx={{ display: 'flex', gap: 1.5, mb: 1.25 }}>
      <Box sx={{ mt: 0.15, flexShrink: 0, color: '#1a3a5c' }}>{icon}</Box>
      <Box>
        <Typography sx={{ fontSize: '0.82rem', fontWeight: 700, color: '#1a1a1a', lineHeight: 1.3 }}>
          {title}
        </Typography>
        <Typography sx={{ fontSize: '0.78rem', color: '#555', lineHeight: 1.5 }}>
          {description}
        </Typography>
      </Box>
    </Box>
  );
}

function IrsLink({ href, children }) {
  return (
    <Box component="a" href={href} target="_blank" rel="noopener noreferrer"
      sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.3, color: '#1565c0', fontSize: '0.78rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
      <OpenInNewIcon sx={{ fontSize: 12 }} />{children}
    </Box>
  );
}

export default function AboutPanel() {
  return (
    <Box sx={{ maxWidth: 780, mx: 'auto', px: 2.5, py: 2 }}>

      {/* App title */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
        <InfoOutlinedIcon sx={{ fontSize: 22, color: '#1a3a5c' }} />
        <Typography variant="h6" fontWeight={800} color="#1a3a5c">About this App</Typography>
        <Chip size="small" label="Tax Year 2025" color="primary" sx={{ fontSize: '0.6rem', height: 18 }} />
        <Chip size="small" label="Estimator Only" sx={{ bgcolor: '#fff8e1', color: '#e65100', fontSize: '0.6rem', height: 18, border: '1px solid #ffe082' }} />
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5, fontSize: '0.82rem', lineHeight: 1.6 }}>
        An interactive, browser-based estimator modeled after IRS Form 1040 for the 2025 tax year
        (returns filed in 2026). All calculations run entirely in your browser — no data is ever
        sent to a server.
      </Typography>

      <Divider sx={{ mb: 2.5 }} />

      {/* Data sources */}
      <Card header="Data Sources & Accuracy">
        <Typography sx={{ fontSize: '0.80rem', color: '#333', mb: 1.5, lineHeight: 1.6 }}>
          All tax rules, rates, thresholds, and phase-outs are sourced directly from:
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75, mb: 1.5, pl: 1 }}>
          <IrsLink href="https://www.irs.gov/pub/irs-pdf/f1040.pdf">
            IRS Form 1040 (Tax Year 2025)
          </IrsLink>
          <IrsLink href="https://www.irs.gov/pub/irs-pdf/i1040gi.pdf">
            IRS Form 1040 Instructions (Tax Year 2025, published Feb 25, 2026)
          </IrsLink>
          <IrsLink href="https://www.irs.gov/instructions/i1040gi">
            IRS Form 1040 Instructions — HTML version
          </IrsLink>
        </Box>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {[
            ['Standard Deductions', 'Single $15,750 · MFJ $31,500 · HOH $23,625'],
            ['Tax Brackets', '10 % – 37 % across 7 marginal brackets'],
            ['Child Tax Credit', '$2,200 per qualifying child'],
            ['SS Wage Base', '$176,100'],
            ['EIC', 'Up to $8,046 (3+ children)'],
            ['LTCG Rates', '0 % / 15 % / 20 % by income'],
          ].map(([k, v]) => (
            <Box key={k} sx={{ border: '1px solid #e0e0e0', borderRadius: 1, px: 1.25, py: 0.5, bgcolor: '#fafafa', minWidth: 0 }}>
              <Typography sx={{ fontSize: '0.62rem', color: '#888', textTransform: 'uppercase', letterSpacing: 0.4 }}>{k}</Typography>
              <Typography sx={{ fontSize: '0.72rem', fontFamily: 'monospace', fontWeight: 600, color: '#1a3a5c' }}>{v}</Typography>
            </Box>
          ))}
        </Box>
      </Card>

      {/* Key features */}
      <Card header="Key Features">
        <FeatureRow
          icon={<ArticleIcon sx={{ fontSize: 19 }} />}
          title="W-2 Import via JSON"
          description="Add one W-2 per employer. Box 1 wages and Box 2 federal withholding flow automatically into Lines 1a and 25a. Paste a JSON array directly using the { } JSON button on the W-2 panel — no manual re-entry required."
        />
        <FeatureRow
          icon={<DataObjectIcon sx={{ fontSize: 19 }} />}
          title="Scoped JSON Editors"
          description="Each panel (Form 1040 lines, W-2 forms, Taxpayer Info) has its own { } JSON button. Open it to inspect, bulk-edit, or paste pre-prepared data for that scope only. Validates live with Format / Minify toolbar."
        />
        <FeatureRow
          icon={<SaveIcon sx={{ fontSize: 19 }} />}
          title="Named Profiles"
          description="Save and reload multiple tax returns by name using the profile dropdown in the top bar. Profile names are derived automatically from the taxpayer's name and SSN — from W-2 employee fields when available, or from the Taxpayer Info panel."
        />
        <FeatureRow
          icon={<StorageIcon sx={{ fontSize: 19 }} />}
          title="Browser-Only Storage (IndexedDB)"
          description="Profiles are stored in your browser's local IndexedDB — nothing leaves your device. Clearing your browser data will delete saved profiles. Export the JSON if you need a durable backup."
        />
        <FeatureRow
          icon={<CalculateIcon sx={{ fontSize: 19 }} />}
          title="Live Calculations"
          description="The summary bar updates in real time as you type. It shows Gross Income, AGI, Taxable Income, Income Tax, Total Tax, Total Payments, effective rate, marginal rate, and your refund or balance due."
        />
        <FeatureRow
          icon={<MenuBookIcon sx={{ fontSize: 19 }} />}
          title="Embedded IRS Instructions"
          description="The Instructions tab mirrors the IRS Form 1040 instructions table of contents. Each section is summarized in plain language with the exact 2025 thresholds, and links directly to the corresponding page of the official IRS PDF."
        />
      </Card>

      {/* What's calculated */}
      <Card header="What Is and Isn't Calculated">
        <Typography sx={{ fontSize: '0.80rem', color: '#333', mb: 1, lineHeight: 1.6 }}>
          The following Form 1040 lines are computed automatically:
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 1.5 }}>
          {['Line 1z (total wages)','Line 6b (taxable SS)','Line 9 (total income)','Line 11 (AGI)',
            'Line 12 (standard deduction)','Line 14 (total deductions)','Line 15 (taxable income)',
            'Line 16 (income tax)','Line 19 (child tax credit, optional auto)','Line 21 (total credits)',
            'Line 24 (total tax)','Line 27a (EIC, optional auto)','Line 32 (other credits)',
            'Line 33 (total payments)','Line 34 (refund)','Line 37 (amount owed)','Line 38 (penalty)',
            'Effective rate','Marginal rate',
          ].map(l => (
            <Chip key={l} size="small" label={l} sx={{ bgcolor: '#e8f0fe', color: '#1565c0', fontSize: '0.62rem', height: 20 }} />
          ))}
        </Box>
        <Typography sx={{ fontSize: '0.78rem', color: '#777', lineHeight: 1.6 }}>
          Lines requiring separate schedules (Schedule A itemized deductions, Schedule C business
          income, Schedule D full capital gains computation, AMT worksheet, Form 8962 Premium Tax
          Credit reconciliation) are accepted as manual inputs but not independently computed.
        </Typography>
      </Card>

      {/* Disclaimer */}
      <Box sx={{ border: '1px solid #ffe082', borderRadius: 1, bgcolor: '#fffde7', p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.75 }}>
          <WarningAmberIcon sx={{ fontSize: 18, color: '#e65100' }} />
          <Typography sx={{ fontSize: '0.80rem', fontWeight: 700, color: '#e65100' }}>Disclaimer</Typography>
        </Box>
        <Typography sx={{ fontSize: '0.78rem', color: '#555', lineHeight: 1.7 }}>
          This tool is provided for <strong>estimation and educational purposes only</strong>. It
          does not constitute tax advice. Complex situations — including the Alternative Minimum
          Tax, passive activity loss rules, foreign tax credits, multi-state returns, and
          business income schedules — may require additional forms not covered here. Always verify
          your return with a qualified tax professional or the IRS Free File program before filing.
        </Typography>
      </Box>

    </Box>
  );
}
