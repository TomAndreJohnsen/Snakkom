import { Category, Problem } from '@/types';

export const categories: Category[] = [
  {
    id: 'data',
    name: 'Data',
    description: 'Problemer med datamaskiner, telefoner og teknologi',
    icon: '💻'
  },
  {
    id: 'tv-lyd',
    name: 'TV/LYD',
    description: 'Problemer med TV, radio og lydanlegg',
    icon: '📺'
  },
  {
    id: 'økonomi',
    name: 'Økonomi',
    description: 'Problemer med bank, betaling og økonomiske tjenester',
    icon: '💳'
  }
];

export const sampleProblems: Problem[] = [
  {
    id: '1',
    categoryId: 'data',
    title: 'Kan ikke koble til WiFi',
    description: 'Telefonen min vil ikke koble seg til hjemme-WiFi. Får feilmelding hele tiden.',
    createdAt: new Date('2024-01-15'),
    solutions: ['Sjekk om du skriver riktig passord', 'Prøv å restarte routeren']
  },
  {
    id: '2',
    categoryId: 'data',
    title: 'E-post fungerer ikke',
    description: 'Får ikke sendt e-post fra telefonen min. Står bare "sending" hele tiden.',
    createdAt: new Date('2024-01-14'),
  },
  {
    id: '3',
    categoryId: 'data',
    title: 'Apper forsvinner',
    description: 'Appene mine forsvinner fra hjemskjermen. Hvordan finner jeg dem igjen?',
    createdAt: new Date('2024-01-13'),
  },
  {
    id: '4',
    categoryId: 'tv-lyd',
    title: 'TV-en har ingen lyd',
    description: 'Bildet på TV-en er bra, men jeg får ingen lyd ut. Har prøvd å skru opp volumet.',
    createdAt: new Date('2024-01-12'),
  },
  {
    id: '5',
    categoryId: 'tv-lyd',
    title: 'Fjernkontrollen virker ikke',
    description: 'Fjernkontrollen til TV-en reagerer ikke. Har byttet batterier.',
    createdAt: new Date('2024-01-11'),
  },
  {
    id: '6',
    categoryId: 'økonomi',
    title: 'BankID på ny telefon',
    description: 'Har fått ny telefon og må få BankID til å fungere. Vet ikke hvordan.',
    createdAt: new Date('2024-01-10'),
  },
  {
    id: '7',
    categoryId: 'økonomi',
    title: 'Vipps fungerer ikke',
    description: 'Vipps-appen sier at kortet mitt er utløpt, men det er det ikke.',
    createdAt: new Date('2024-01-09'),
  }
];