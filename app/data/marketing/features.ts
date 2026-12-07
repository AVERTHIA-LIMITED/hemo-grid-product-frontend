export interface Feature {
  icon: string
  title: string
  text: string
  tags: string[]
}


export const lagosFeatures: Feature[] = [
  {
    icon: 'hugeicons:route-01',
    title: 'Ranked by travel time, not distance',
    text: 'Traffic decides how fast blood arrives, so banks are ranked by travel time in current traffic.',
    tags: ['Traffic-aware travel time', 'Stock fit', 'Data freshness'],
  },
  {
    icon: 'hugeicons:whatsapp',
    title: 'Works on WhatsApp and SMS',
    text: 'Banks can update stock and confirm requests on WhatsApp, with SMS as a fallback.',
    tags: ['WhatsApp', 'SMS', 'Web'],
  },
  {
    icon: 'hugeicons:wifi-disconnected-01',
    title: 'Ready for weak networks',
    text: 'An installable web app that keeps working offline and sends updates when the connection returns.',
    tags: ['Installable app', 'Offline queue'],
  },
  {
    icon: 'hugeicons:license',
    title: 'Licensed banks only',
    text: 'Every organisation is verified before it joins, and its licences are re-checked every year.',
    tags: ['CAC', 'NBMS', 'LSBTS', 'HEFAMAA', 'MLSCN'],
  },
  {
    icon: 'hugeicons:incognito',
    title: 'No patient names',
    text: 'Requests carry the blood group, component, units, urgency and your own reference. Never patient names or phone numbers.',
    tags: ['NDPA 2023', 'Pseudonymous requests'],
  },
  {
    icon: 'hugeicons:file-validation',
    title: 'Every step on record',
    text: 'Each request, match, confirmation and handover is timestamped in an audit trail.',
    tags: ['Audit trail', 'Timestamps', 'Cold-box ID'],
  },
]
