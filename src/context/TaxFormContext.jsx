'use client';
import { createContext, useContext, useReducer, useMemo } from 'react';
import { computeAllLines } from '@/lib/taxCalculations';

const INITIAL = {
  // Profile identity (IndexedDB key)
  _profileId: null,
  // Personal
  firstName: '', lastName: '', ssn: '',
  spouseFirstName: '', spouseLastName: '', spouseSSN: '',
  address: '', city: '', state: '', zip: '',
  // W-2 forms
  w2s: [],
  // 1099-INT interest income
  int1099s: [],
  // Form 2441 — Child and Dependent Care
  form2441Providers: [],
  form2441Persons: [],
  form2441Dcap: '',
  // Form 8959 — Additional Medicare Tax
  form8959Active: false,
  // Filing Status
  filingStatus: 'single',
  digitalAssets: '',
  // Checkboxes
  youBornBefore1961: false,  youAreBlind: false,
  spouseBornBefore1961: false, spouseIsBlind: false,
  someoneClaimsYouAsDependent: false, spouseItemizes: false, isDualStatusAlien: false,
  livedApartAllYear: false,
  // Dependents
  dependents: [],
  // Income
  line1a: '', line1b: '', line1c: '', line1d: '', line1e: '', line1f: '', line1g: '', line1h: '',
  line1i: '', // combat pay election
  line2a: '', line2b: '',
  line3a: '', line3b: '',
  line4a: '', line4b: '',
  line5a: '', line5b: '',
  line6a: '',
  line7a: '',
  line8: '',
  // AGI
  line10: '',
  // Tax & Credits
  useItemizedDeductions: false,
  line12e_itemized: '',
  line13a: '', line13b: '',
  line17: '',
  autoCTC: true,
  line19: '',
  line20: '',
  line23: '',
  // Payments
  line25a: '', line25b: '', line25c: '',
  line26: '',
  autoEIC: false,
  numEICChildren: 0,
  line27a: '',
  line28: '', line29: '', line30: '', line31: '',
  // Misc
  priorYearTax: '',
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_FIELD': return { ...state, [action.field]: action.value };
    case 'SET_MANY':  return { ...state, ...action.values };
    case 'ADD_DEPENDENT':
      return { ...state, dependents: [...state.dependents, { id: Date.now(), firstName: '', lastName: '', ssn: '', relationship: '', livedWithYou: true, fulltimeStudent: false, disabled: false, ctc: false, cod: false }] };
    case 'UPDATE_DEPENDENT':
      return { ...state, dependents: state.dependents.map(d => d.id === action.id ? { ...d, ...action.values } : d) };
    case 'REMOVE_DEPENDENT':
      return { ...state, dependents: state.dependents.filter(d => d.id !== action.id) };
    case 'ADD_W2':
      return { ...state, w2s: [...(state.w2s||[]), { id: Date.now(), owner: '', employeeName: '', employeeSSN: '', employeeAddress: '', employeeCity: '', employeeState: '', employeeZip: '', employerName: '', ein: '', box1: '', box2: '', box3: '', box4: '', box5: '', box6: '', box12a_code: '', box12a_amt: '', box12b_code: '', box12b_amt: '', stateCode: '', box16: '', box17: '' }] };
    case 'UPDATE_W2':
      return { ...state, w2s: (state.w2s||[]).map(w => w.id === action.id ? { ...w, ...action.values } : w) };
    case 'REMOVE_W2':
      return { ...state, w2s: (state.w2s||[]).filter(w => w.id !== action.id) };
    case 'ADD_2441_PROVIDER':
      return { ...state, form2441Providers: [...(state.form2441Providers||[]), { id: Date.now(), name: '', address: '', ein: '', amountPaid: '' }] };
    case 'UPDATE_2441_PROVIDER':
      return { ...state, form2441Providers: (state.form2441Providers||[]).map(p => p.id === action.id ? { ...p, ...action.values } : p) };
    case 'REMOVE_2441_PROVIDER':
      return { ...state, form2441Providers: (state.form2441Providers||[]).filter(p => p.id !== action.id) };
    case 'ADD_2441_PERSON':
      return { ...state, form2441Persons: [...(state.form2441Persons||[]), { id: Date.now(), name: '', ssn: '', qualifyingExpenses: '' }] };
    case 'UPDATE_2441_PERSON':
      return { ...state, form2441Persons: (state.form2441Persons||[]).map(p => p.id === action.id ? { ...p, ...action.values } : p) };
    case 'REMOVE_2441_PERSON':
      return { ...state, form2441Persons: (state.form2441Persons||[]).filter(p => p.id !== action.id) };
    case 'ADD_1099INT':
      return { ...state, int1099s: [...(state.int1099s||[]), { id: Date.now(), owner: '', payerName: '', payerEIN: '', accountNumber: '', recipientName: '', box1: '', box4: '' }] };
    case 'UPDATE_1099INT':
      return { ...state, int1099s: (state.int1099s||[]).map(e => e.id === action.id ? { ...e, ...action.values } : e) };
    case 'REMOVE_1099INT':
      return { ...state, int1099s: (state.int1099s||[]).filter(e => e.id !== action.id) };
    case 'ADD_FORM8959':    return { ...state, form8959Active: true };
    case 'CLEAR_FORM8959':  return { ...state, form8959Active: false };
    case 'CLEAR_W2S':       return { ...state, w2s: [] };
    case 'CLEAR_1099INTS':  return { ...state, int1099s: [] };
    case 'CLEAR_FORM2441':  return { ...state, form2441Providers: [], form2441Persons: [], form2441Dcap: '' };
    case 'RESET': return INITIAL;
    default: return state;
  }
}

const TaxFormContext = createContext(null);

export function TaxFormProvider({ children }) {
  const [form, dispatch] = useReducer(reducer, INITIAL);

  const computed = useMemo(() => computeAllLines(form), [form]);

  const setField = (field, value) => dispatch({ type: 'SET_FIELD', field, value });
  const setMany  = (values)        => dispatch({ type: 'SET_MANY', values });

  return (
    <TaxFormContext.Provider value={{ form, computed, setField, setMany, dispatch }}>
      {children}
    </TaxFormContext.Provider>
  );
}

export function useTaxForm() {
  const ctx = useContext(TaxFormContext);
  if (!ctx) throw new Error('useTaxForm must be used within TaxFormProvider');
  return ctx;
}
