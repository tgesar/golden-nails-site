// The one price list. The home page, the booking form and the chat assistant all read
// from here, so a price only ever needs changing in this file.
export const SERVICES = {
  'Manicure/Pedicure': {
    description: 'Pamper your hands and feet with our relaxing manicures and pedicures.',
    services: [
      { name: 'Basic Manicure', price: '$32' },
      { name: 'Basic Manicure Gel', price: '$42' },
      { name: 'Express Pedicure Gel', price: '$50' },
    ],
  },
  'Waxing': {
    description: 'Smooth and clean results with our gentle waxing services.',
    services: [
      { name: 'Eyebrows', price: '$15+' },
      { name: 'Eyebrow and Lip', price: '$25+' },
      { name: 'Chin', price: '$15+' },
      { name: 'Underarms', price: '$30+' },
      { name: 'Face Wax', price: '$40+' },
    ],
  },
  'Add-ons': {
    description: 'Customize your nails with fun extras and enhancements.',
    services: [
      { name: 'Color (Dip Powder)', price: '$50+' },
      { name: 'French (Dip Powder)', price: '$55+' },
      { name: 'Gel Nail Polish Change', price: '$25+' },
      { name: 'Gel Toe Polish Change', price: '$35+' },
      { name: 'Regular Nail Polish Change', price: '$15+' },
      { name: 'Regular Toe Polish Change', price: '$20+' },
      { name: 'Nail Repair', price: '$5+' },
      { name: 'Nail Design', price: '$5+' },
      { name: 'Callus Removal', price: '$5' },
      { name: 'Nail Removal', price: '$20+' },
    ],
  },
  'Full Set': {
    description: 'Fresh full sets to achieve the perfect length and shape.',
    services: [
      { name: 'Gel Powder', price: '$50' },
      { name: 'Ombre', price: '$70' },
      { name: 'Liquid Gel', price: '$55' },
      { name: 'Pink & White Powder', price: '$70' },
      { name: 'Pink & White Liquid', price: '$80' },
      { name: 'Overlay Gel Powder', price: '$45' },
    ],
  },
  'Fill In': {
    description: 'Keep your nails fresh and flawless with our fill-in services.',
    services: [
      { name: 'Gel Powder', price: '$40' },
      { name: 'Liquid Gel', price: '$45' },
      { name: 'Pink & White Powder', price: '$60' },
      { name: 'Ombre', price: '$60' },
      { name: 'Pink & White Liquid', price: '$75' },
    ],
  },
};
