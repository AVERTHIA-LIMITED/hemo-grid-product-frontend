// Illustrative data for the hero demo. Not real banks or real requests.

export interface DemoBank {
  id: string
  name: string
  unitsAvailable: number
  travelMinutes: number
  canFillInFull: boolean
  reason: string
}

export const demoRequest = {
  bloodGroup: 'O−',
  component: 'Red cells',
  units: 4,
  clinicalCategory: 'Postpartum haemorrhage',
  receivedAt: '09:42',
  confirmedAt: '09:44',
}

export const demoBanks: DemoBank[] = [
  {
    id: 'ikeja',
    name: 'Ikeja blood bank',
    unitsAvailable: 2,
    travelMinutes: 9,
    canFillInFull: false,
    reason: 'Nearest, but only 2 of 4 units',
  },
  {
    id: 'surulere',
    name: 'Surulere blood bank',
    unitsAvailable: 4,
    travelMinutes: 18,
    canFillInFull: true,
    reason: 'Full stock, updated 12 min ago',
  },
  {
    id: 'yaba',
    name: 'Yaba blood bank',
    unitsAvailable: 4,
    travelMinutes: 26,
    canFillInFull: true,
    reason: 'Full stock, updated 3 h ago',
  },
]

/** Bank ids in Hemogrid's ranked order: stock fit first, then travel time and how fresh the stock data is. */
export const rankedBankIds = ['surulere', 'yaba', 'ikeja']
