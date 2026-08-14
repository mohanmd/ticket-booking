export const INITIAL_TICKET_TYPES = [
  {
    id: 'general',
    name: 'General Admission',
    description: 'Self-guided access to Mutrah Fort, watchtowers, cannons, and panoramic Corniche views.',
    priceAdult: 4.00,
    priceChild: 2.00,
    childEligible: true,
    badge: 'Most Popular',
    color: '#c85a32',
    includes: [
      'Access to upper and lower fort ramparts',
      'Panoramic view of Mutrah Souq & Harbor',
      'Historical information plaques',
      'Visitor center & photo spots'
    ]
  },
  {
    id: 'guided',
    name: 'Guided Heritage Tour',
    description: 'Comprehensive 45-minute tour led by a certified Omani heritage guide.',
    priceAdult: 8.00,
    priceChild: 4.00,
    childEligible: true,
    badge: 'Recommended',
    color: '#1e3a5f',
    includes: [
      'Everything in General Admission',
      '45-min tour with certified Omani guide',
      'Access to restored inner commander chambers',
      'Complimentary traditional Omani coffee & dates'
    ]
  },
  {
    id: 'family',
    name: 'Family Pass',
    description: 'Special value pass for up to 2 Adults and 3 Children with interactive kids activity map.',
    priceAdult: 12.00, // covers family package up to 2 ad + 3 ch
    priceChild: 0,
    childEligible: true,
    badge: 'Best Value',
    color: '#d99b26',
    includes: [
      'Entry for 2 Adults + up to 3 Children',
      'Mutrah Fort Explorer activity booklet for kids',
      'Fast-track entrance lane access',
      'Souvenir digital photo voucher'
    ]
  },
  {
    id: 'sunset',
    name: 'Sunset View Pass',
    description: 'Exclusive afternoon entry (4:30 PM - 7:30 PM) for breathtaking sunset views over the Gulf of Oman.',
    priceAdult: 6.00,
    priceChild: 3.00,
    childEligible: true,
    badge: 'Prime Hours',
    color: '#a84320',
    includes: [
      'Entry during sunset peak hours',
      'Reserved watchtower terrace access',
      'Complimentary Omani tea beverage',
      'Live Omani oud music performance'
    ]
  },
  {
    id: 'vip',
    name: 'VIP Royal Experience',
    description: 'Private guided experience with exclusive lounge access and heritage gift hamper.',
    priceAdult: 18.00,
    priceChild: 10.00,
    childEligible: true,
    badge: 'Premium',
    color: '#0f233d',
    includes: [
      'Private 60-minute personal guide',
      'Access to private Sultan view suite',
      'Premium Omani refreshments & sweets',
      'Authentic Frankincense gift souvenir'
    ]
  }
];

export const INITIAL_BOOKINGS = [
  {
    ticketNumber: 'MF-2026-8819',
    qrCode: 'MF-2026-8819-QR-VALID',
    visitorName: 'Tariq Al-Busaidi',
    nationality: 'Oman',
    email: 'tariq.busaidi@example.om',
    mobile: '+968 9123 4567',
    adults: 2,
    children: 1,
    visitDate: '2026-08-13',
    ticketType: 'General Admission',
    quantity: 3,
    totalAmount: 10.00,
    status: 'Valid',
    paymentStatus: 'Success',
    paymentReference: 'PAY-OMN-99812',
    createdAt: '2026-08-13 09:15'
  },
  {
    ticketNumber: 'MF-2026-7420',
    qrCode: 'MF-2026-7420-QR-USED',
    visitorName: 'Sophie Muller',
    nationality: 'Germany',
    email: 'sophie.m@example.de',
    mobile: '+49 171 5550192',
    adults: 2,
    children: 0,
    visitDate: '2026-08-13',
    ticketType: 'Guided Heritage Tour',
    quantity: 2,
    totalAmount: 16.00,
    status: 'Used',
    paymentStatus: 'Success',
    paymentReference: 'PAY-EUR-77341',
    createdAt: '2026-08-13 08:30'
  },
  {
    ticketNumber: 'MF-2026-6105',
    qrCode: 'MF-2026-6105-QR-VALID',
    visitorName: 'Marcus Vance',
    nationality: 'United Kingdom',
    email: 'marcus.v@example.co.uk',
    mobile: '+44 7700 900077',
    adults: 1,
    children: 0,
    visitDate: '2026-08-14',
    ticketType: 'Sunset View Pass',
    quantity: 1,
    totalAmount: 6.00,
    status: 'Valid',
    paymentStatus: 'Success',
    paymentReference: 'PAY-GBP-41920',
    createdAt: '2026-08-12 16:45'
  },
  {
    ticketNumber: 'MF-2026-5590',
    qrCode: 'MF-2026-5590-QR-CANCELLED',
    visitorName: 'Fatima Al-Zahra',
    nationality: 'United Arab Emirates',
    email: 'fatima.z@example.ae',
    mobile: '+971 50 123 4567',
    adults: 2,
    children: 2,
    visitDate: '2026-08-11',
    ticketType: 'Family Pass',
    quantity: 4,
    totalAmount: 12.00,
    status: 'Cancelled',
    paymentStatus: 'Success',
    paymentReference: 'PAY-UAE-30219',
    createdAt: '2026-08-10 11:20'
  },
  {
    ticketNumber: 'MF-2026-4431',
    qrCode: 'MF-2026-4431-QR-EXPIRED',
    visitorName: 'Johnathan Miller',
    nationality: 'United States',
    email: 'jmiller@example.com',
    mobile: '+1 415 555 2671',
    adults: 1,
    children: 0,
    visitDate: '2026-08-10',
    ticketType: 'General Admission',
    quantity: 1,
    totalAmount: 4.00,
    status: 'Expired',
    paymentStatus: 'Success',
    paymentReference: 'PAY-USD-88120',
    createdAt: '2026-08-09 14:10'
  },
  {
    ticketNumber: 'MF-2026-3980',
    qrCode: 'MF-2026-3980-QR-FAIL',
    visitorName: 'Rohan Sharma',
    nationality: 'India',
    email: 'rohan.s@example.in',
    mobile: '+91 98765 43210',
    adults: 2,
    children: 0,
    visitDate: '2026-08-13',
    ticketType: 'Guided Heritage Tour',
    quantity: 2,
    totalAmount: 16.00,
    status: 'Cancelled',
    paymentStatus: 'Failed',
    paymentReference: 'PAY-IND-FAIL-001',
    createdAt: '2026-08-13 10:05'
  }
];

export const COUNTRIES = [
  'Oman', 'United Arab Emirates', 'Saudi Arabia', 'Kuwait', 'Qatar', 'Bahrain',
  'Afghanistan', 'Albania', 'Algeria', 'Argentina', 'Australia', 'Austria',
  'Bangladesh', 'Belgium', 'Brazil', 'Bulgaria', 'Cambodia', 'Canada',
  'Chile', 'China', 'Colombia', 'Croatia', 'Czech Republic', 'Denmark',
  'Egypt', 'Ethiopia', 'Finland', 'France', 'Georgia', 'Germany', 'Ghana',
  'Greece', 'Hungary', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland',
  'Italy', 'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Lebanon', 'Libya',
  'Malaysia', 'Maldives', 'Mexico', 'Morocco', 'Nepal', 'Netherlands',
  'New Zealand', 'Nigeria', 'Norway', 'Pakistan', 'Palestine', 'Philippines',
  'Poland', 'Portugal', 'Romania', 'Russia', 'Singapore', 'South Africa',
  'South Korea', 'Spain', 'Sri Lanka', 'Sweden', 'Switzerland', 'Syria',
  'Tanzania', 'Thailand', 'Tunisia', 'Turkey', 'Uganda', 'Ukraine',
  'United Kingdom', 'United States', 'Vietnam', 'Yemen', 'Zimbabwe'
];

export const COUNTRY_CODES = [
  { code: '+968', flag: '🇴🇲', name: '+968 Oman' },
  { code: '+971', flag: '🇦🇪', name: '+971 UAE' },
  { code: '+966', flag: '🇸🇦', name: '+966 Saudi Arabia' },
  { code: '+965', flag: '🇰🇼', name: '+965 Kuwait' },
  { code: '+974', flag: '🇶🇦', name: '+974 Qatar' },
  { code: '+973', flag: '🇧🇭', name: '+973 Bahrain' },
  { code: '+44',  flag: '🇬🇧', name: '+44 UK' },
  { code: '+1',   flag: '🇺🇸', name: '+1 USA / Canada' },
  { code: '+49',  flag: '🇩🇪', name: '+49 Germany' },
  { code: '+91',  flag: '🇮🇳', name: '+91 India' },
  { code: '+33',  flag: '🇫🇷', name: '+33 France' },
  { code: '+39',  flag: '🇮🇹', name: '+39 Italy' },
  { code: '+34',  flag: '🇪🇸', name: '+34 Spain' },
  { code: '+81',  flag: '🇯🇵', name: '+81 Japan' },
  { code: '+86',  flag: '🇨🇳', name: '+86 China' },
  { code: '+61',  flag: '🇦🇺', name: '+61 Australia' },
  { code: '+65',  flag: '🇸🇬', name: '+65 Singapore' },
  { code: '+92',  flag: '🇵🇰', name: '+92 Pakistan' },
  { code: '+880', flag: '🇧🇩', name: '+880 Bangladesh' },
  { code: '+63',  flag: '🇵🇭', name: '+63 Philippines' },
  { code: '+62',  flag: '🇮🇩', name: '+62 Indonesia' },
  { code: '+66',  flag: '🇹🇭', name: '+66 Thailand' },
  { code: '+20',  flag: '🇪🇬', name: '+20 Egypt' },
  { code: '+212', flag: '🇲🇦', name: '+212 Morocco' },
  { code: '+90',  flag: '🇹🇷', name: '+90 Turkey' },
  { code: '+7',   flag: '🇷🇺', name: '+7 Russia' },
];

export const INITIAL_HOLIDAYS = [
  '2026-11-18', // Oman National Day
  '2026-11-19', // National Day Holiday
  '2026-07-23', // Renaissance Day
  '2026-12-25'  // Maintenance closure
];

export const DEFAULT_SYSTEM_CONFIG = {
  maxVisitorsPerBooking: 10,
  advanceBookingDays: 30,
  openingTime: '08:00',
  closingTime: '20:00',
  slotDurationMinutes: 60,
  taxRatePercent: 5,
  gatewayProvider: 'Thawani Pay (Oman)',
  gatewayApiKey: 'thw_live_883912940291',
  testMode: true,
  currency: 'OMR'
};

export const INITIAL_EMAIL_TEMPLATE = {
  subject: 'Your Official Mutrah Fort Entry Ticket - {{ticket_number}}',
  body: `Dear {{visitor_name}},

Thank you for booking your visit to Mutrah Fort, Oman's iconic heritage landmark.

BOOKING DETAILS:
----------------------------------------
Ticket Number: {{ticket_number}}
Visit Date: {{visit_date}}
Ticket Type: {{ticket_type}}
Visitors: {{adults}} Adult(s), {{children}} Child(ren)
Total Amount Paid: {{total_amount}} OMR
Payment Reference: {{payment_ref}}

PLEASE PRESENT YOUR TICKET:
Show the attached QR code at the main entrance gate scanner for fast-track entry.

Fort Location: Mutrah Corniche, Muscat, Sultanate of Oman
Opening Hours: 08:00 AM - 08:00 PM Daily

We look forward to welcoming you!
Mutrah Fort Management`
};
