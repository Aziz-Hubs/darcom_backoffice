export interface Country {
  name: string
  code: string
  dialCode: string
}

export const countries: Country[] = [
  { name: 'Saudi Arabia', code: 'SA', dialCode: '+966' },
  { name: 'Jordan', code: 'JO', dialCode: '+962' },
  { name: 'United Arab Emirates', code: 'AE', dialCode: '+971' },
  { name: 'Egypt', code: 'EG', dialCode: '+20' },
  { name: 'Qatar', code: 'QA', dialCode: '+974' },
  { name: 'Kuwait', code: 'KW', dialCode: '+965' },
  { name: 'Oman', code: 'OM', dialCode: '+968' },
  { name: 'Bahrain', code: 'BH', dialCode: '+973' },
  { name: 'United States', code: 'US', dialCode: '+1' },
  { name: 'United Kingdom', code: 'GB', dialCode: '+44' },
  { name: 'Turkey', code: 'TR', dialCode: '+90' },
  { name: 'Lebanon', code: 'LB', dialCode: '+961' }
].sort((a, b) => a.name.localeCompare(b.name))

// Primary countries to show at the top
export const primaryCountries = ['SA', 'JO', 'AE', 'EG']
