export interface NavLink {
  label: string
  to: string
}

export const primaryNav: NavLink[] = [
  { label: 'How it works', to: '/#how-it-works' },
  { label: 'For hospitals', to: '/#hospitals' },
  { label: 'For blood banks', to: '/#blood-banks' },
]

export const partnerLink: NavLink = { label: 'Partner with us', to: '/partner' }

export const footerNav: { title: string, links: NavLink[] }[] = [
  {
    title: 'Hemogrid',
    links: [...primaryNav, { label: 'For state blood services', to: '/#state-services' }, partnerLink],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy policy', to: '/privacy' },
      { label: 'Terms of use', to: '/terms' },
    ],
  },
]
