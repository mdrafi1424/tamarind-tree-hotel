export const SITE_CONFIG = {
  name: 'The Tamarind Tree',
  shortName: 'Tamarind Tree',
  tagline: 'Your Island Retreat in the Andamans',
  description: 'Experience warm hospitality at The Tamarind Tree Hotel & Restaurant — a 3-star hotel in Sri Vijaya Puram (Port Blair), Andaman and Nicobar Islands. Enjoy delicious food, comfortable rooms, and easy access to pristine beaches.',
  phone: '+91 87770 96604',
  phoneRaw: '918777096604',
  email: 'thetamarindtreehotel@gmail.com',
  address: 'Platinum Tours and Travels office, Dudhline Junction, 15/1, Shadipur Rd, Shadipur, Sri Vijaya Puram, Andaman and Nicobar Islands 744106',
  addressShort: 'Dudhline Junction, Shadipur Rd, Sri Vijaya Puram, A&N Islands',
  whatsapp: '918777096604',
  checkinTime: '11:00 AM',
  checkoutTime: '8:00 AM',
  rating: 4.4,
  totalReviews: 38,
  starRating: 3,
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.8!2d92.7247!3d11.6656!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x308f6b9!2sThe+Tamarind+Tree+Hotel+%26+Restaurant!5e0!3m2!1sen!2sin!4v1700000000000',
  mapLink: 'https://maps.google.com/?q=The+Tamarind+Tree+Hotel+and+Restaurant+Sri+Vijaya+Puram',
  socials: {
    instagram: 'https://instagram.com/thetamarindtreehotel',
    facebook: 'https://facebook.com/thetamarindtreehotel',
  },
};

export const ROOMS = [
  {
    id: 'deluxe-double',
    name: 'Deluxe Double Room',
    slug: 'deluxe-double',
    shortDesc: 'Spacious room with king bed and mood lighting',
    description: 'Our Deluxe Double Room features a comfortable king-sized bed with premium linens, LED mood lighting, wooden flooring, a full-length mirror, wall-mounted TV, and an attached bathroom. Perfect for couples and solo travelers seeking comfort and style.',
    price: 2500,
    priceNote: 'per night',
    currency: '₹',
    capacity: 2,
    size: 'Spacious',
    bed: 'King',
    image: '/images/room-deluxe.webp',
    features: ['King Bed', 'AC', 'Free Wi-Fi', 'TV', 'Attached Bath', 'Room Service'],
  },
  {
    id: 'standard-room',
    name: 'Standard Room',
    slug: 'standard-room',
    shortDesc: 'Comfortable room with all essential amenities',
    description: 'A well-appointed Standard Room with a double bed, air conditioning, work desk and chair, window with curtains, wooden flooring, and attached bathroom. Ideal for solo travelers and short business stays.',
    price: 1800,
    priceNote: 'per night',
    currency: '₹',
    capacity: 2,
    size: 'Comfortable',
    bed: 'Double',
    image: '/images/room-single.jpg',
    features: ['Double Bed', 'AC', 'Free Wi-Fi', 'TV', 'Work Desk', 'Mineral Water'],
  },
  {
    id: 'family-room',
    name: 'Family Room',
    slug: 'family-room',
    shortDesc: 'Extra spacious room ideal for families',
    description: 'Our Family Room is designed for families and groups with extra space, comfortable bedding for up to 4 guests, air conditioning, TV, and all essential amenities. Enjoy complimentary breakfast and easy access to our restaurant and common areas.',
    price: 3500,
    priceNote: 'per night',
    currency: '₹',
    capacity: 4,
    size: 'Extra Spacious',
    bed: 'King + Extra',
    image: '/images/room-deluxe.webp',
    features: ['King Bed + Extra', 'AC', 'Free Wi-Fi', 'TV', 'Free Breakfast', 'Mini Fridge'],
  },
];

export const GALLERY_IMAGES = [
  { src: '/images/hotel-exterior.jpg', alt: 'The Tamarind Tree Hotel exterior view', category: 'Exterior' },
  { src: '/images/room-deluxe.webp', alt: 'Deluxe double room with king bed', category: 'Rooms' },
  { src: '/images/room-single.jpg', alt: 'Standard room with amenities', category: 'Rooms' },
  { src: '/images/lobby.jpg', alt: 'Hotel lobby with decorative lanterns', category: 'Lobby' },
  { src: '/images/lounge.webp', alt: 'Guest lounge seating area', category: 'Lounge' },
  { src: '/images/restaurant.jpg', alt: 'Rooftop restaurant with sea views', category: 'Restaurant' },
];

export const PRICING_DATA = [
  {
    category: 'Room Tariff',
    items: [
      { name: 'Standard Room', offSeason: 1500, regular: 1800, peak: 2200 },
      { name: 'Deluxe Double Room', offSeason: 2000, regular: 2500, peak: 3000 },
      { name: 'Family Room', offSeason: 2800, regular: 3500, peak: 4200 },
    ],
  },
  {
    category: 'Food & Dining',
    items: [
      { name: 'Breakfast (Complimentary)', offSeason: 0, regular: 0, peak: 0 },
      { name: 'Lunch Buffet (per person)', offSeason: 350, regular: 350, peak: 400 },
      { name: 'Dinner Buffet (per person)', offSeason: 450, regular: 450, peak: 500 },
      { name: 'Room Service (per order charge)', offSeason: 100, regular: 100, peak: 100 },
    ],
  },
  {
    category: 'Add-On Services',
    items: [
      { name: 'Airport Transfer (one-way)', offSeason: 500, regular: 500, peak: 500 },
      { name: 'Island Tour Package (per person)', offSeason: 1500, regular: 1800, peak: 2000 },
      { name: 'Snorkelling / Water Sports', offSeason: 800, regular: 1000, peak: 1200 },
    ],
  },
];

export const AMENITIES_GROUPED = [
  { title: 'Food & Drinks', icon: '🍽️', items: ['Restaurant (Halal, Kosher)', 'Bar', 'Dining Area', 'Indian Chef', 'Buffet Dinner', '24hr Room Service', 'Free Breakfast', 'Vending Machines'] },
  { title: 'Room Amenities', icon: '🛏️', items: ['Air Conditioning', 'Mineral Water', 'Mini Fridge', 'Iron/Ironing Board', 'Dental Kit'] },
  { title: 'Services', icon: '🛎️', items: ['24hr Front Desk', 'Housekeeping (Daily)', 'Baggage Storage', 'Full-service Laundry', 'Wake Up Calls', 'Turndown Service'] },
  { title: 'Parking & Transport', icon: '🚗', items: ['Free Parking', 'Self Parking', 'Airport Shuttle (Paid)'] },
  { title: 'Activities', icon: '🏄', items: ['Snorkelling', 'Scuba Diving', 'Water Skiing'] },
  { title: 'Safety & Security', icon: '🔒', items: ['CCTV', 'Fire Extinguishers', 'Smoke Detector', 'First-aid Services'] },
];

export const REVIEWS = [
  { text: 'All the service, location and hotel staff is good.', author: 'Google Reviewer', rating: 5 },
  { text: 'Very nice experience and staff behaviour.', author: 'Google Reviewer', rating: 5 },
  { text: 'Awesome people, mind-blowing food and services.', author: 'Google Reviewer', rating: 5 },
];

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/rooms', label: 'Rooms' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];
