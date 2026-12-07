export interface Faq {
  question: string
  answer: string
}

export const faqs: Faq[] = [
  {
    question: 'Is Hemogrid a blood bank?',
    answer:
      'No. Hemogrid is software. We never hold, transport or sell blood. Licensed blood banks keep full control of their stock, and hospital and bank staff make every decision.',
  },
  {
    question: 'Who can join?',
    answer:
      'Hospitals that transfuse blood, and blood banks licensed to operate in Nigeria. In Lagos, blood banks must be accredited by the Lagos State Blood Transfusion Service.',
  },
  {
    question: 'How do you check that a blood bank is licensed?',
    answer:
      'Before joining, each organisation shares its registration and licences, such as its CAC registration, NBMS certificate and LSBTS accreditation. We review them before the account goes live, re-check them every year, and suspend accounts when a licence expires.',
  },
  {
    question: 'What does it cost?',
    answer:
      'Hospitals use Hemogrid for free. Blood banks use it for free during the pilot, and we will share pricing before the pilot ends. We charge for software only: never per unit of blood, and no one can pay for a higher ranking.',
  },
  {
    question: 'How is patient data protected?',
    answer:
      'Requests never include patient names or phone numbers. They carry only the blood group, component, units, urgency, a clinical category and your own reference. Hemogrid is designed around the Nigeria Data Protection Act 2023.',
  },
  {
    question: 'Does it work on a weak connection?',
    answer:
      'Yes. Blood banks can update stock and respond on WhatsApp, with SMS as a fallback, and the web app keeps working offline and sends updates when the connection returns.',
  },
  {
    question: 'Where is Hemogrid available?',
    answer: 'We are starting with a pilot in Lagos, then expanding across Nigeria.',
  },
]
