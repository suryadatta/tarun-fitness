// Everything the site says about the gym lives here.
// A null value means "not confirmed yet": the page shows a marked placeholder
// and lists it in the owner's to-do note in the footer.

export const gym = {
  name: 'Tarun Fitness',
  nameBn: 'তরুণ ফিটনেস',
  addressLines: ['51/A Sarkar Lane', 'Simla, Kolkata'],
  geo: { lat: 22.5770782, lng: 88.375296 },
  mapsListing: 'https://share.google/ItzR62X5EKMq5shG2',

  // Digits only, with country code, e.g. '919812345678'. Null hides WhatsApp and Call.
  phone: null as string | null,

  // 24-hour clock, India time. From a directory listing; the owner should confirm.
  // Keep false while this is a prototype. Set true once the owner has approved the site,
  // so Google and other search engines can list it.
  showInSearch: false,
  hours: { open: 6, close: 23 },
  hoursConfirmed: false,

  // The plan names are a guess at what the gym offers; the owner should confirm them.
  // Set price to a string such as '₹800' once known, and plansConfirmed to true.
  plansConfirmed: false,
  fees: [
    { plan: 'Monthly', detail: 'One month', price: null as string | null },
    { plan: 'Quarterly', detail: 'Three months', price: null as string | null },
    { plan: 'Yearly', detail: 'Twelve months', price: null as string | null },
  ],
};

export const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export function clock(hour: number): string {
  const h = hour % 12 === 0 ? 12 : hour % 12;
  return `${h} ${hour < 12 ? 'am' : 'pm'}`;
}

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${gym.geo.lat},${gym.geo.lng}`;
export const mapEmbedUrl = `https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s${gym.geo.lat},${gym.geo.lng}!6i17`;
export const whatsappUrl = gym.phone
  ? `https://wa.me/${gym.phone}?text=${encodeURIComponent('Hi, I would like to know about joining Tarun Fitness.')}`
  : null;
export const callUrl = gym.phone ? `tel:+${gym.phone}` : null;
