// Product information transcribed from the ASVA INDIA candidate assessment.
// Prices are kept in USD exactly as supplied; no taxes, shipping or conversions are assumed.
export const products = [
  {
    id: 'asva-curve-2',
    name: 'ASVA Curve 2',
    model: 'ASVA-CRV-02',
    category: 'Curve',
    series: 'Curve Series',
    suction: '1,400 m³/h',
    motor: '200W',
    noise: '<54 dB',
    sizes: ['60 cm', '75 cm', '90 cm'],
    prices: { '60 cm': '56.5', '75 cm': '59', '90 cm': '61.5' },
    features: ['Motion sensor', 'Filterless', '200W motor'],
    description: 'A curved-profile chimney with motion-sensor operation and a filterless design.'
  },
  {
    id: 'asva-pyramid-1',
    name: 'ASVA Pyramid 1',
    model: 'ASVA-PYR-01',
    category: 'Pyramid',
    series: 'Pyramid Series',
    suction: '1,400 m³/h',
    motor: '200W',
    noise: '<54 dB',
    sizes: ['60 cm', '75 cm', '90 cm'],
    prices: { '60 cm': '36.5', '75 cm': '39', '90 cm': '41.5' },
    features: ['3-speed push button', '2 baffle filters', '200W motor'],
    description: 'A pyramid-style model with three-speed push-button control and two baffle filters.'
  },
  {
    id: 'asva-bldc-curve-1',
    name: 'ASVA BLDC Curve 1',
    model: 'ASVA-BLDC-CRV1',
    category: 'BLDC',
    series: 'BLDC Series',
    suction: '1,800 m³/h',
    motor: '130W',
    noise: '<57 dB',
    sizes: ['60 cm', '75 cm', '90 cm'],
    prices: { '60 cm': '56.5', '75 cm': '60', '90 cm': '64' },
    features: ['Motion sensor', 'Metal blower & housing', 'Filterless'],
    description: 'A BLDC curved model featuring a metal blower, metal housing and filterless design.'
  }
]

export const categories = ['All', 'Curve', 'Pyramid', 'BLDC']
