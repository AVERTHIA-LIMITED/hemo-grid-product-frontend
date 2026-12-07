export const nextSteps = [
  {
    title: 'We read your request',
    text: 'Every request is read by our team, and we reply by email.',
  },
  {
    title: 'A short call',
    text: 'We learn how you request or supply blood today, and answer your questions.',
  },
  {
    title: 'We check your licences',
    text: 'Only licensed, verified organisations join the network.',
  },
  {
    title: 'Onboarding',
    text: 'We set up your team and support you through the pilot.',
  },
]

/** The licence checks from our verification checklist, by organisation type. */
export const requiredDocuments = [
  {
    title: 'Hospitals',
    items: [
      'CAC registration',
      'NBMS certificate',
      'HEFAMAA registration (private hospitals)',
      'Your medical director\'s MDCN licence',
      'A ministry letter (public hospitals)',
    ],
  },
  {
    title: 'Licensed blood banks',
    items: [
      'CAC registration',
      'NBMS certificate',
      'LSBTS accreditation number',
      'HEFAMAA registration (private facilities)',
      'MLSCN lab registration and your lab scientist\'s licence',
    ],
  },
]
