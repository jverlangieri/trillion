// mTrade color palette metadata for documentation and display purposes
export const colorPalette = {
  'mt-blue': {
    name: 'mT-Blue',
    description: 'Main brand color for CTAs, links, and primary actions',
    colors: [
      { shade: '50', hex: '#EBF8FF', hsl: 'hsl(var(--mt-blue-50))', usage: 'Lightest backgrounds' },
      { shade: '100', hex: '#BEE3F8', hsl: 'hsl(var(--mt-blue-100))', usage: 'Light backgrounds' },
      { shade: '200', hex: '#90CDF4', hsl: 'hsl(var(--mt-blue-200))', usage: 'Subtle backgrounds' },
      { shade: '300', hex: '#63B3ED', hsl: 'hsl(var(--mt-blue-300))', usage: 'Disabled states' },
      { shade: '400', hex: '#4299E1', hsl: 'hsl(var(--mt-blue-400))', usage: 'Hover states' },
      { shade: '500', hex: '#3182CE', hsl: 'hsl(var(--mt-blue-500))', usage: 'Default state' },
      { shade: '600', hex: '#106FB6', hsl: 'hsl(var(--mt-blue-600))', usage: 'Primary brand color' },
      { shade: '700', hex: '#0C5A96', hsl: 'hsl(var(--mt-blue-700))', usage: 'Active states' },
      { shade: '800', hex: '#084576', hsl: 'hsl(var(--mt-blue-800))', usage: 'Dark variants' },
      { shade: '900', hex: '#053056', hsl: 'hsl(var(--mt-blue-900))', usage: 'Darkest variants' },
    ]
  },
  'mt-green': {
    name: 'mT-Green',
    description: 'Brand green color for profit indicators and positive financial data',
    colors: [
      { shade: '50', hex: '#E5F6EA', hsl: 'hsl(var(--mt-green-50))', usage: 'Lightest backgrounds' },
      { shade: '100', hex: '#D0EED5', hsl: 'hsl(var(--mt-green-100))', usage: 'Light backgrounds' },
      { shade: '200', hex: '#99DCAB', hsl: 'hsl(var(--mt-green-200))', usage: 'Subtle backgrounds' },
      { shade: '300', hex: '#66CB81', hsl: 'hsl(var(--mt-green-300))', usage: 'Disabled states' },
      { shade: '400', hex: '#33B957', hsl: 'hsl(var(--mt-green-400))', usage: 'Hover states' },
      { shade: '500', hex: '#00A82D', hsl: 'hsl(var(--mt-green-500))', usage: 'Default state' },
      { shade: '600', hex: '#007F22', hsl: 'hsl(var(--mt-green-600))', usage: 'Alt Default state' },
      { shade: '700', hex: '#006D1E', hsl: 'hsl(var(--mt-green-700))', usage: 'Active states' },
      { shade: '800', hex: '#04551B', hsl: 'hsl(var(--mt-green-800))', usage: 'Dark variants' },
      { shade: '900', hex: '#044718', hsl: 'hsl(var(--mt-green-900))', usage: 'Darkest variants' },
    ]
  },
  semantic: {
    name: 'Semantic Colors',
    description: 'Colors for success, warning, error, and informational states',
    colors: [
      { name: 'Success', hex: '#16A34A', hsl: 'hsl(var(--success))', usage: 'General success states, confirmations' },
      { name: 'Warning', hex: '#F59E0B', hsl: 'hsl(var(--warning))', usage: 'Caution, pending states, alerts' },
      { name: 'Error', hex: '#EF4444', hsl: 'hsl(var(--destructive))', usage: 'Error states, destructive actions' },
      { name: 'Info', hex: '#00BFFF', hsl: 'hsl(var(--accent))', usage: 'Information, highlights, accent' },
    ]
  },
  neutral: {
    name: 'Neutral Colors',
    description: 'Grays for text, backgrounds, and UI elements',
    colors: [
      { shade: '50', hex: '#F8FAFC', hsl: 'hsl(var(--background))', usage: 'Page backgrounds' },
      { shade: '100', hex: '#F1F5F9', hsl: 'hsl(var(--muted))', usage: 'Card backgrounds' },
      { shade: '200', hex: '#E2E8F0', hsl: 'hsl(var(--border))', usage: 'Borders, dividers' },
      { shade: '300', hex: '#CBD5E1', hsl: 'hsl(var(--input))', usage: 'Input borders' },
      { shade: '400', hex: '#94A3B8', hsl: 'hsl(var(--muted-foreground))', usage: 'Placeholder text' },
      { shade: '500', hex: '#64748B', hsl: 'hsl(215, 16%, 47%)', usage: 'Secondary text' },
      { shade: '600', hex: '#475569', hsl: 'hsl(215, 19%, 35%)', usage: 'Primary text' },
      { shade: '700', hex: '#334155', hsl: 'hsl(215, 25%, 27%)', usage: 'Headings' },
      { shade: '800', hex: '#1E293B', hsl: 'hsl(217, 33%, 17%)', usage: 'Dark text' },
      { shade: '900', hex: '#0F172A', hsl: 'hsl(var(--foreground))', usage: 'Darkest text' },
    ]
  }
};