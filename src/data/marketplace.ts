import type { MarketplaceOffer, CustomerClaim } from "../types";
export const photos = {
  dining:
    "https://images.pexels.com/photos/7444790/pexels-photo-7444790.jpeg?auto=compress&cs=tinysrgb&w=1000",
  cinema:
    "https://images.pexels.com/photos/8263322/pexels-photo-8263322.jpeg?auto=compress&cs=tinysrgb&w=1000",
  recreation:
    "https://images.pexels.com/photos/7429513/pexels-photo-7429513.jpeg?auto=compress&cs=tinysrgb&w=1000",
  food: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85",
  celebration:
    "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1200&q=85",
};

export const categories = [
  {
    title: "Dining",
    description: "Shared tables, better tastes",
    image: photos.dining,
    count: "24 offers",
  },
  {
    title: "Cinema",
    description: "Big screens, bigger memories",
    image: photos.cinema,
    count: "12 offers",
  },
  {
    title: "Recreation",
    description: "Play, laugh, repeat",
    image: photos.recreation,
    count: "18 offers",
  },
];

export const deals = [
  {
    title: "The Long Table Brunch",
    venue: "Saffron by Jena",
    category: "Dining",
    image: photos.food,
    price: "BHD 12",
    oldPrice: "BHD 18",
    group: "4–8 people",
    badge: "Save 33%",
  },
  {
    title: "Movie Night Bundle",
    venue: "Cineco Seef",
    category: "Cinema",
    image: photos.cinema,
    price: "BHD 16",
    oldPrice: "BHD 24",
    group: "4 people",
    badge: "Popular",
  },
  {
    title: "Strike & Share",
    venue: "Funscape Bahrain",
    category: "Recreation",
    image: photos.recreation,
    price: "BHD 20",
    oldPrice: "BHD 30",
    group: "Up to 6",
    badge: "Save 35%",
  },
];

export const marketplaceOffers: MarketplaceOffer[] = [
  {
    id: "saffron-table",
    business: "Saffron Stories",
    title: "The Shared Table Brunch",
    category: "Dining",
    location: "Manama",
    price: 48,
    minGroup: 4,
    maxGroup: 6,
    image:
      "https://images.unsplash.com/photo-1699730148132-1409a3728479?auto=format&fit=crop&w=1400&q=85",
    description:
      "A generous weekend spread designed for sharing, with vibrant starters, signature mains, handmade desserts, and unlimited house refreshments in a warm, modern dining room.",
    terms: [
      "Available Thursday to Saturday from 12:00 PM to 4:00 PM.",
      "Advance reservation of at least 24 hours is required.",
      "Offer applies to one table and cannot be combined with other promotions.",
    ],
  },
  {
    id: "moonlight-movies",
    business: "Moonlight Screens",
    title: "Big Screen Night Bundle",
    category: "Cinema",
    location: "Seef",
    price: 32,
    minGroup: 4,
    maxGroup: 6,
    image:
      "https://images.unsplash.com/photo-1608170825938-a8ea0305d46c?auto=format&fit=crop&w=1400&q=85",
    description:
      "Settle into premium reclining seats for the latest release. Your group bundle includes tickets, two large popcorns, and a round of chilled drinks.",
    terms: [
      "Valid Sunday to Wednesday, excluding public holidays.",
      "Premium formats and special screenings may require an upgrade fee.",
      "Claim reference must be presented at the box office.",
    ],
  },
  {
    id: "alley-nine",
    business: "Alley Nine",
    title: "Strike & Share",
    category: "Recreation",
    location: "Juffair",
    price: 36,
    minGroup: 4,
    maxGroup: 8,
    image:
      "https://images.unsplash.com/photo-1763819527303-54f4dee70709?auto=format&fit=crop&w=1400&q=85",
    description:
      "Two lively hours of bowling on a private lane, complete with shoe hire, a sharing platter, and plenty of friendly competition.",
    terms: [
      "Valid daily before 8:00 PM, subject to lane availability.",
      "Bowling shoes are included for all registered participants.",
      "Additional games and menu items are charged separately.",
    ],
  },
  {
    id: "tide-bahrain",
    business: "Tide Bahrain",
    title: "Sunset Kayak Social",
    category: "Recreation",
    location: "Amwaj",
    price: 60,
    minGroup: 4,
    maxGroup: 10,
    image:
      "https://images.unsplash.com/photo-1671550363244-eaaae0b16d43?auto=format&fit=crop&w=1400&q=85",
    description:
      "Paddle across calm island waters as the sun dips over the horizon. A friendly guide, equipment, safety briefing, and post-paddle refreshments are included.",
    terms: [
      "Participants must be aged 12 or above and able to swim.",
      "Activity may be rescheduled in unsafe weather conditions.",
      "Comfortable sportswear and a change of clothes are recommended.",
    ],
  },
  {
    id: "clay-house",
    business: "Clay House Studio",
    title: "Make Your Own Mug",
    category: "Recreation",
    location: "Muharraq",
    price: 45,
    minGroup: 3,
    maxGroup: 6,
    image:
      "https://images.unsplash.com/photo-1780751379328-9271686e4e06?auto=format&fit=crop&w=1400&q=85",
    description:
      "Slow down with a guided hand-building pottery session. Each guest shapes and decorates a personal mug, ready for collection after glazing and firing.",
    terms: [
      "Finished pieces are available for collection within 14 days.",
      "All clay, tools, glazing, and firing are included.",
      "Sessions begin promptly; late arrivals may have less studio time.",
    ],
  },
  {
    id: "cipher-room",
    business: "Cipher BH",
    title: "The Neon Heist",
    category: "Recreation",
    location: "Seef",
    price: 50,
    minGroup: 4,
    maxGroup: 8,
    image:
      "https://images.unsplash.com/photo-1709483071040-eddd07754784?auto=format&fit=crop&w=1400&q=85",
    description:
      "Your crew has sixty minutes to crack the vault. Follow hidden clues through a cinematic neon world and see if your teamwork can beat the clock.",
    terms: [
      "Recommended for ages 15 and above.",
      "Groups arriving more than 15 minutes late may lose their slot.",
      "Photography and recording are not allowed inside the room.",
    ],
  },
  {
    id: "juniper-table",
    business: "Juniper Table",
    title: "Afternoon Tea Circle",
    category: "Dining",
    location: "Riffa",
    price: 42,
    minGroup: 3,
    maxGroup: 6,
    image:
      "https://images.unsplash.com/photo-1543603819-cb2d1c267265?auto=format&fit=crop&w=1400&q=85",
    description:
      "An elegant tower of savoury bites, warm scones, petite sweets, and specialty tea served in a light-filled garden lounge.",
    terms: [
      "Available daily between 2:00 PM and 6:00 PM.",
      "Please advise the venue of dietary needs when booking.",
      "Cake message personalization is available with 24 hours notice.",
    ],
  },
  {
    id: "ember-room",
    business: "Ember Room",
    title: "Korean Grill Feast",
    category: "Dining",
    location: "Juffair",
    price: 65,
    minGroup: 5,
    maxGroup: 10,
    image:
      "https://images.unsplash.com/photo-1581954548122-4dff8989c0f7?auto=format&fit=crop&w=1400&q=85",
    description:
      "Gather around the grill for marinated cuts, colourful banchan, steaming rice, and house-made sauces in a social feast built for sharing.",
    terms: [
      "Valid for dinner from Sunday through Thursday.",
      "One complimentary refill of selected side dishes is included.",
      "Unused portions cannot be packed for takeaway.",
    ],
  },
  {
    id: "projector-rooftop",
    business: "The Projector",
    title: "Rooftop Movie Evening",
    category: "Cinema",
    location: "Manama",
    price: 40,
    minGroup: 4,
    maxGroup: 8,
    image:
      "https://images.unsplash.com/photo-1620177088258-c84147ee601f?auto=format&fit=crop&w=1400&q=85",
    description:
      "Watch a cult favourite under the city lights from reserved lounge seating, with blankets, fresh popcorn, and a signature mocktail for every guest.",
    terms: [
      "Screenings are weather dependent and may be moved indoors.",
      "Film selection varies weekly and is confirmed after claiming.",
      "Outside food and beverages are not permitted.",
    ],
  },
  {
    id: "pixel-yard",
    business: "Pixel Yard",
    title: "Unlimited Arcade Hour",
    category: "Recreation",
    location: "Isa Town",
    price: 30,
    minGroup: 3,
    maxGroup: 6,
    image:
      "https://images.unsplash.com/photo-1558273246-57d22047406d?auto=format&fit=crop&w=1400&q=85",
    description:
      "Take over a retro-modern arcade for an hour of unlimited play, from racing simulators and air hockey to classic cabinets and rhythm games.",
    terms: [
      "Prize and redemption games are not included.",
      "Offer is valid before 9:00 PM every day.",
      "Each participant receives one refreshment voucher.",
    ],
  },
];

export const initialDemoClaims: CustomerClaim[] = [
  {
    reference: "GBH-2418",
    offerId: "moonlight-movies",
    activity: "Big Screen Night Bundle",
    business: "Moonlight Screens",
    participants: 4,
    date: "18 May 2025",
    status: "Approved",
  },
  {
    reference: "GBH-1937",
    offerId: "juniper-table",
    activity: "Afternoon Tea Circle",
    business: "Juniper Table",
    participants: 5,
    date: "02 May 2025",
    status: "Rejected",
  },
];

