export interface Photo {
  src: string
  alt: string
  /** CSS object-position, when a crop would otherwise cut off the subject. */
  position?: string
}

export interface Audience {
  id: string
  name: string
  description: string
  photo: Photo
  detail: {
    label: string
    headline: string
    points: string[]
    photo: Photo
  }
}

export const audiences: Audience[] = [
  {
    id: 'hospitals',
    name: 'Hospitals',
    description:
      'Send one request with the blood group, component, units and urgency. See which licensed banks can fill it, how soon, and how recently their stock was updated. Free for hospitals.',
    photo: {
      src: '/images/home/audience-hospitals.jpg',
      alt: 'A nurse and a doctor talking on a hospital ward',
      position: '50% 15%',
    },
    detail: {
      label: 'For hospitals',
      headline: 'Send one request. See who can fill it.',
      points: [
        'Request by blood group, component, units and urgency, with your own reference. No patient names.',
        'See matching banks ranked by stock, travel time in current traffic and how recently stock was updated, with the reason for each.',
        'You choose the bank. Units are reserved only when the bank confirms.',
        'Free for hospitals.',
      ],
      photo: {
        src: '/images/home/partner-hospitals.jpg',
        alt: 'A nurse in scrubs checking a tablet',
      },
    },
  },
  {
    id: 'blood-banks',
    name: 'Licensed blood banks',
    description:
      'Keep your stock up to date on the web or WhatsApp, and receive requests you can actually fill. Units are only reserved once you confirm. Free during the pilot.',
    photo: {
      src: '/images/home/audience-blood-banks.jpg',
      alt: 'A health worker holding a rack of blood sample tubes beside a centrifuge',
    },
    detail: {
      label: 'For licensed blood banks',
      headline: 'Keep stock current. Get requests you can fill.',
      points: [
        'Update stock on the web or with a quick WhatsApp check-in.',
        'Receive requests that match your stock. Ranking is never for sale.',
        'Confirm or decline each request. Every action is timestamped.',
        'Free during the pilot. Licensed banks only.',
      ],
      photo: {
        src: '/images/home/partner-blood-banks.jpg',
        alt: 'A laboratory scientist in protective gear holding up a tube of blood',
      },
    },
  },
  {
    id: 'state-services',
    name: 'State blood services',
    description:
      'See requests and stock across the network in one place, with records structured to match the fields of the National Blood Management System.',
    photo: {
      src: '/images/home/audience-state-services.jpg',
      alt: 'A team meeting around a table in a Lagos office',
    },
    detail: {
      label: 'For state blood services',
      headline: 'A clear view of blood coordination across the state.',
      points: [
        'See requests, stock and how quickly requests are filled across the network.',
        'Records structured to match the National Blood Management System.',
        'Only licensed, verified facilities join, and licences are re-checked every year.',
        'No public stock map, to keep blood banks safe.',
      ],
      photo: {
        src: '/images/home/partner-state-services.jpg',
        alt: 'Hands reviewing printed reports beside a tablet',
      },
    },
  },
]
