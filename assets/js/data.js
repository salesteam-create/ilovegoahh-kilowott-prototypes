/* I Love Goahh! web app data.
   Venues, artists and events are fictional and exist only for this prototype.
   Event dates are generated relative to today so the demo always looks live. */
(function () {
  const N = 'assets/night/';
  const I = 'assets/img/';

  /* ---------- shop ---------- */
  const products = [
    { id: 'cashew-spicy', img: 'p-spicy', name: 'Goan Cashews, Spicy', price: 440, cat: 'snacks', size: '250 g', tile: '#f1d6cc', badge: 'Hot pick', desc: 'Whole Goan cashews tossed in a proper chilli masala. Crunchy, smoky and a little dangerous.' },
    { id: 'cashew-salted', img: 'p-salted2', name: 'Goan Cashews, Salted', price: 440, cat: 'snacks', size: '250 g', tile: '#d8e9f3', desc: 'Small batch roasted and lightly salted with sea salt. The one everyone finishes first.' },
    { id: 'cashew-plain', img: 'p-plain', name: 'Goan Cashews, Plain', price: 399, cat: 'snacks', size: '250 g', tile: '#efe7da', badge: 'Bestseller', desc: 'Nothing added. Just whole Goan cashews, roasted for a clean, crisp bite.' },
    { id: 'perfume', img: 'p-perfume', name: 'Night Lover, Eau de Parfum', price: 500, cat: 'fragrance', size: '50 ml', tile: '#f3d4d7', badge: 'New', desc: 'Our eau de parfum for long evenings by the sea. Warm, a little sweet, made to be noticed.' },
    { id: 'coffee', img: 'p-coffee', name: 'Goahh! Coffee, High Caffeine', price: 600, cat: 'drinks', size: '250 g', tile: '#f2cf3f', desc: 'A 100% arabica high caffeine blend for mornings after long nights.' },
    { id: 'tea', img: 'p-tea2', name: 'I Love Goahh! Tea', price: 250, cat: 'drinks', size: '250 g', tile: '#e7dfd1', desc: 'High altitude leaf, grown at 1950 m. A slow cup of susegad.' },
    { id: 'water-tetra', img: 'p-water1', name: 'Mineral Water, Tetra Pack', price: 80, cat: 'drinks', size: '1 L', tile: '#2f6fd6', desc: 'Clean mineral water in a recyclable carton. Beach day essential.' },
    { id: 'water-bottle', img: 'p-water2', name: 'Packaged Drinking Water', price: 20, cat: 'drinks', size: '500 ml', tile: '#d6e6f4', desc: 'Cold, crisp and always in the bag.' },
    { id: 'tee-chest', img: 'p-tee1', name: 'Goahh! Tee, Chest Print', price: 499, cat: 'apparel', size: 'S to XXL', tile: '#e9e5df', desc: 'Heavyweight cotton tee with the I Love Goahh! chest print.' },
    { id: 'tee-neck', img: 'p-tee2', name: 'Goahh! Tee, Neck Print', price: 499, cat: 'apparel', size: 'S to XXL', tile: '#dcd7cf', desc: 'Relaxed fit tee with a small neck print. Comes in six colours.' }
  ];
  const cats = [
    { id: 'snacks', name: 'Cashews', img: 'cat-cashews' },
    { id: 'drinks', name: 'Drinks', img: 'cat-water' },
    { id: 'fragrance', name: 'Fragrance', img: 'cat-fragrance' },
    { id: 'apparel', name: 'Apparel', img: 'cat-apparel' },
    { id: 'coffee', name: 'Coffee', img: 'cat-coffee', to: 'drinks' }
  ];

  /* ---------- nightlife ---------- */
  const areas = ['All Goa', 'Anjuna', 'Vagator', 'Morjim', 'Baga', 'Assagao', 'Panjim', 'Candolim', 'Ashwem', 'Palolem'];
  const genres = [
    { id: 'techno', name: 'Techno', c: '#7b5cff' },
    { id: 'house', name: 'House', c: '#22d3ee' },
    { id: 'psy', name: 'Psytrance', c: '#c6ff3d' },
    { id: 'bolly', name: 'Bollywood', c: '#ff2d7a' },
    { id: 'hiphop', name: 'Hip-hop', c: '#ffb020' },
    { id: 'beach', name: 'Beach club', c: '#2fd6a3' },
    { id: 'sunset', name: 'Sunset', c: '#ff7a3d' },
    { id: 'live', name: 'Live music', c: '#e879f9' },
    { id: 'disco', name: 'Disco & funk', c: '#f472b6' },
    { id: 'cocktails', name: 'Cocktails', c: '#fbbf24' }
  ];

  const venues = [
    { id: 'aurora', name: 'Aurora Grounds', area: 'Vagator', type: 'Open-air arena', img: 'arena', cap: '4,000', rating: 4.8, reviews: 2140, mono: 'AG', c: '#7b5cff', about: 'A clifftop open-air ground with a 360 degree sound system, two stages and a view straight down to the Arabian Sea.', amen: ['Two stages', 'Clifftop views', 'Food court', 'Free water', 'Shuttle from Anjuna'] },
    { id: 'kaju', name: 'Club Kaju', area: 'Anjuna', type: 'Techno club', img: 'lasers-pink', cap: '900', rating: 4.7, reviews: 1622, mono: 'K', c: '#ff2d7a', about: 'Anjuna’s loudest room. A black box club with a laser rig, a raised DJ booth in the middle of the floor and a strict no-phones-on-the-floor policy after 1am.', amen: ['Laser rig', 'Booth in the round', 'Smoking deck', 'Cashless bar'] },
    { id: 'saltpan', name: 'Saltpan Social', area: 'Morjim', type: 'Beach club', img: 'pool-sunset', cap: '600', rating: 4.6, reviews: 1980, mono: 'SS', c: '#2fd6a3', about: 'Infinity pool, day beds and sunsets that stop the music for a minute. Day parties roll into night every weekend.', amen: ['Infinity pool', 'Day beds', 'Kitchen till 1am', 'Beach access'] },
    { id: 'basement', name: 'Basement 21', area: 'Assagao', type: 'Underground', img: 'warehouse', cap: '350', rating: 4.9, reviews: 812, mono: 'B21', c: '#c6ff3d', about: 'A converted warehouse under an old cashew store. Low ceiling, heavy sound, no VIP section. Strictly 21+.', amen: ['Funktion-One sound', 'No VIP', 'Late licence', 'Chill-out yard'] },
    { id: 'lowtide', name: 'Low Tide', area: 'Baga', type: 'Nightclub', img: 'red-room', cap: '1,200', rating: 4.4, reviews: 3310, mono: 'LT', c: '#ff7a3d', about: 'Baga’s big Saturday night. Bollywood, commercial and hip-hop across two floors with table service.', amen: ['Two floors', 'Table service', 'Valet', 'Couples entry'] },
    { id: 'cliff', name: 'Cliffhanger', area: 'Vagator', type: 'Clifftop bar', img: 'beams-orange', cap: '700', rating: 4.5, reviews: 1430, mono: 'CH', c: '#ffb020', about: 'Terraced dance floors cut into the cliff. Hip-hop on Thursdays, house at sunset, everything after midnight.', amen: ['Terraced floors', 'Sea views', 'Late kitchen', 'Parking'] },
    { id: 'tide', name: 'Tide & Tonic', area: 'Panjim', type: 'Rooftop cocktail bar', img: 'bar-gold', cap: '180', rating: 4.8, reviews: 960, mono: 'T&T', c: '#fbbf24', about: 'A rooftop above the Mandovi with a feni-led cocktail list, live jazz on weeknights and the best negroni in the state.', amen: ['Rooftop', 'Feni cocktails', 'Live jazz', 'River views'] },
    { id: 'vinyl', name: 'The Vinyl Verandah', area: 'Assagao', type: 'Record bar', img: 'vinyl-djs', cap: '220', rating: 4.9, reviews: 704, mono: 'VV', c: '#f472b6', about: 'A Portuguese villa verandah with 6,000 records, a rotary mixer and a vinyl-only rule. Disco, funk and Konkani rarities.', amen: ['Vinyl only', 'Garden seating', 'Natural wine', 'Small plates'] },
    { id: 'firefly', name: 'Firefly Beach', area: 'Ashwem', type: 'Beach bonfire', img: 'bonfire', cap: '400', rating: 4.7, reviews: 1150, mono: 'FB', c: '#ff7a3d', about: 'Bonfires, fairy lights and barefoot dance floors on the quietest stretch of Ashwem.', amen: ['Bonfires', 'Silent disco', 'Seafood grill', 'Barefoot floor'] },
    { id: 'sundown', name: 'Sundown Shack', area: 'Palolem', type: 'Beach shack', img: 'beach-dance', cap: '300', rating: 4.6, reviews: 1290, mono: 'SD', c: '#e879f9', about: 'South Goa’s favourite sunset spot. Afro house, cold beer and a crowd that dances in the sand till late.', amen: ['Sunset deck', 'Beach floor', 'Shack kitchen', 'Kayak hire by day'] },
    { id: 'palm', name: 'Palm Room', area: 'Candolim', type: 'Lounge & live', img: 'lounge', cap: '250', rating: 4.5, reviews: 640, mono: 'PR', c: '#22d3ee', about: 'A velvet lounge for live bands, Konkani indie nights and late conversations.', amen: ['Live stage', 'Lounge seating', 'Cocktails', 'Quiet room'] }
  ];

  const artists = [
    { id: 'kaju-k', name: 'Kaju Kollective', g: 'Techno', img: 'dj-red', c: '#ff2d7a' },
    { id: 'nova', name: 'Nova Rosa', g: 'Melodic house', img: 'dj-hand', c: '#7b5cff' },
    { id: 'susegad', name: 'Susegad Sound System', g: 'Afro house', img: 'dj-crowd', c: '#2fd6a3' },
    { id: 'luso', name: 'Lowkey Luso', g: 'Disco & funk', img: 'vinyl-djs', c: '#f472b6' },
    { id: 'moondhol', name: 'Moondhol', g: 'Bollywood x bass', img: 'stage-blue', c: '#ffb020' },
    { id: 'acid', name: 'Arambol Acid', g: 'Psytrance', img: 'lasers-green', c: '#c6ff3d' },
    { id: 'feni', name: 'The Feni Brothers', g: 'Live band', img: 'lounge', c: '#22d3ee' },
    { id: 'tidewalker', name: 'Tidewalker', g: 'Deep house', img: 'dj-decks', c: '#22d3ee' },
    { id: 'velvet', name: 'Velvet Monsoon', g: 'Jazz trio', img: 'bar-gold', c: '#fbbf24' },
    { id: 'kokum', name: 'Kokum', g: 'Hip-hop', img: 'hands-red', c: '#ff7a3d' }
  ];

  const T = (o) => Object.assign({ left: 999 }, o);
  const events = [
    {
      id: 'full-moon', title: 'Full Moon Rising', sub: 'Psytrance & techno under the full moon', venue: 'aurora', img: 'lasers-violet', day: 0, time: '21:00', end: '06:00', genres: ['psy', 'techno'], sold: 0.86, hot: true, featured: true, going: 2380, age: 21,
      lineup: ['acid', 'kaju-k', 'nova'],
      about: 'Nine hours, two stages and a full moon over Vagator. Arambol Acid opens the main stage at sunset, Kaju Kollective takes it through to sunrise.',
      tiers: [T({ id: 'eb', name: 'Early bird', desc: 'Entry only', price: 999, left: 0 }), T({ id: 'p2', name: 'Phase 2', desc: 'Entry only', price: 1499, left: 38 }), T({ id: 'cp', name: 'Couple pass', desc: 'Entry for 2 + 2 drinks', price: 3199, left: 12 }), T({ id: 'vip', name: 'VIP deck', desc: 'Clifftop deck, fast lane, 4 drinks', price: 4999, left: 6 })]
    },
    {
      id: 'sunset-12', title: 'Sunset Sessions Vol. 12', sub: 'Pool party into the night', venue: 'saltpan', img: 'pool-party', day: 0, time: '16:00', end: '23:30', genres: ['house', 'beach', 'sunset'], sold: 0.72, featured: true, going: 640, age: 18,
      lineup: ['tidewalker', 'susegad'],
      about: 'The longest-running sunset party in Morjim. Day beds, a deep house set as the sun goes down and Susegad Sound System till late.',
      tiers: [T({ id: 'ga', name: 'General entry', desc: 'Includes ₹500 cover', price: 999, left: 120 }), T({ id: 'bed', name: 'Day bed for 4', desc: '₹6,000 redeemable on food & drink', price: 6000, left: 3 })]
    },
    {
      id: 'kaju-after-dark', title: 'Kaju After Dark', sub: 'Lasers, low end and no phones on the floor', venue: 'kaju', img: 'lasers-pink', day: 1, time: '23:00', end: '05:00', genres: ['techno'], sold: 0.64, featured: true, going: 870, age: 21,
      lineup: ['kaju-k', 'nova'],
      about: 'Kaju Kollective take over their home room with a six hour back-to-back with Nova Rosa. Booth in the round, lasers all night.',
      tiers: [T({ id: 'p1', name: 'Phase 1', desc: 'Entry only', price: 1199, left: 0 }), T({ id: 'p2', name: 'Phase 2', desc: 'Entry only', price: 1499, left: 140 }), T({ id: 'table', name: 'Booth-side table', desc: 'Up to 6 guests, bottle included', price: 14999, left: 2 })]
    },
    {
      id: 'bolly-bass', title: 'Bollywood Bass Night', sub: 'Every hook you know, louder', venue: 'lowtide', img: 'stage-blue', day: 2, time: '22:00', end: '04:00', genres: ['bolly', 'hiphop'], sold: 0.58, going: 1210, age: 21,
      lineup: ['moondhol', 'kokum'],
      about: 'Moondhol flips Bollywood classics into bass-heavy edits. Kokum warms up the second floor with hip-hop.',
      tiers: [T({ id: 'stag', name: 'Stag entry', desc: 'Includes ₹1,000 cover', price: 1500, left: 210 }), T({ id: 'couple', name: 'Couple entry', desc: 'Includes ₹1,500 cover', price: 2000, left: 90 }), T({ id: 'ladies', name: 'Ladies entry', desc: 'Free before midnight', price: 0, left: 300 })]
    },
    {
      id: 'warehouse', title: 'Basement 21: Warehouse', sub: 'Six hours of raw techno', venue: 'basement', img: 'warehouse', day: 2, time: '23:30', end: '06:00', genres: ['techno'], sold: 0.94, hot: true, going: 340, age: 21,
      lineup: ['kaju-k'],
      about: 'Capacity is 350 and it will sell out. Low ceiling, heavy sound, no VIP and no guest list.',
      tiers: [T({ id: 'final', name: 'Final release', desc: 'Entry only', price: 1299, left: 9 })]
    },
    {
      id: 'vinyl-sunday', title: 'Vinyl Only Sundays', sub: 'Disco, funk and Konkani rarities', venue: 'vinyl', img: 'vinyl-djs', day: 3, time: '18:00', end: '00:00', genres: ['disco', 'live'], sold: 0.41, going: 180, age: 18,
      lineup: ['luso'],
      about: 'Lowkey Luso digs through 6,000 records on the verandah. Natural wine, small plates and a garden dance floor.',
      tiers: [T({ id: 'ga', name: 'Entry', desc: 'Includes one drink', price: 799, left: 80 })]
    },
    {
      id: 'firefly', title: 'Firefly Bonfire Beats', sub: 'Barefoot dance floor and a silent disco', venue: 'firefly', img: 'bonfire', day: 1, time: '19:30', end: '01:30', genres: ['beach', 'house'], sold: 0.52, going: 410, age: 18,
      lineup: ['susegad', 'tidewalker'],
      about: 'Bonfires on the sand, a seafood grill and three-channel silent disco headphones once the speakers go off at 10.',
      tiers: [T({ id: 'ga', name: 'Entry + headphones', desc: 'Silent disco headset included', price: 899, left: 150 })]
    },
    {
      id: 'negroni', title: 'Rooftop Negroni Week', sub: 'Live jazz and feni cocktails', venue: 'tide', img: 'cocktail-neon', day: 4, time: '19:00', end: '23:30', genres: ['cocktails', 'live'], sold: 0.33, going: 120, age: 21,
      lineup: ['velvet'],
      about: 'Seven nights of negroni twists with Goan feni, cashew and kokum. Velvet Monsoon play two sets each night.',
      tiers: [T({ id: 'ga', name: 'Table for 2', desc: 'Two signature cocktails included', price: 1800, left: 22 })]
    },
    {
      id: 'hiphop', title: 'Hip-hop Hideout', sub: 'Clifftop cypher and open decks', venue: 'cliff', img: 'hands-red', day: 5, time: '21:00', end: '03:00', genres: ['hiphop'], sold: 0.47, going: 520, age: 21,
      lineup: ['kokum'],
      about: 'Kokum hosts a cypher on the lower terrace, open decks from 10 and a headline set at midnight.',
      tiers: [T({ id: 'ga', name: 'Entry', desc: 'Entry only', price: 999, left: 160 }), T({ id: 'grp', name: 'Group of 4', desc: 'Save ₹800', price: 3196, left: 30 })]
    },
    {
      id: 'afro-sunday', title: 'Afro House on the Sand', sub: 'Palolem sunset to late', venue: 'sundown', img: 'beach-dance', day: 3, time: '17:00', end: '00:00', genres: ['house', 'sunset', 'beach'], sold: 0.61, featured: true, going: 760, age: 18,
      lineup: ['susegad'],
      about: 'Susegad Sound System play from golden hour into the night on Palolem’s favourite shack deck.',
      tiers: [T({ id: 'ga', name: 'Entry', desc: 'Includes one drink', price: 699, left: 140 })]
    },
    {
      id: 'konkani-indie', title: 'Konkani Indie Night', sub: 'Three bands, one velvet room', venue: 'palm', img: 'stage-blue', day: 6, time: '20:00', end: '00:00', genres: ['live'], sold: 0.29, going: 150, age: 18,
      lineup: ['feni'],
      about: 'The Feni Brothers headline a night of new Konkani music with two support acts from Margao and Mapusa.',
      tiers: [T({ id: 'ga', name: 'Entry', desc: 'Entry only', price: 599, left: 120 })]
    },
    {
      id: 'neon-ladies', title: 'Neon Ladies Night', sub: 'Glow paint and free entry for women', venue: 'lowtide', img: 'uv-alley', day: 4, time: '21:30', end: '03:00', genres: ['bolly', 'hiphop'], sold: 0.38, going: 690, age: 21,
      lineup: ['moondhol'],
      about: 'UV glow paint at the door, Bollywood and hip-hop till late. Free entry for women all night.',
      tiers: [T({ id: 'ladies', name: 'Ladies entry', desc: 'Free all night', price: 0, left: 400 }), T({ id: 'stag', name: 'Stag entry', desc: 'Includes ₹1,000 cover', price: 1500, left: 120 })]
    },
    {
      id: 'deep-cliff', title: 'Deep at the Cliff', sub: 'Deep house sunset terrace', venue: 'cliff', img: 'beach-sunset', day: 6, time: '16:30', end: '23:00', genres: ['house', 'sunset'], sold: 0.55, going: 430, age: 18,
      lineup: ['tidewalker', 'nova'],
      about: 'Tidewalker and Nova Rosa trade records as the sun drops into the sea from the top terrace.',
      tiers: [T({ id: 'ga', name: 'Entry', desc: 'Entry only', price: 899, left: 200 })]
    },
    {
      id: 'nye', title: 'Goa Rising NYE', sub: 'The countdown, on the cliff', venue: 'aurora', img: 'beach-sparklers', nye: true, time: '20:00', end: '07:00', genres: ['techno', 'house', 'psy'], sold: 0.78, hot: true, featured: true, going: 3920, age: 21,
      lineup: ['kaju-k', 'nova', 'acid', 'susegad'],
      about: 'Four headliners, three stages and fireworks over the sea at midnight. Phase 3 tickets are on sale now.',
      tiers: [T({ id: 'p1', name: 'Phase 1', desc: 'Entry only', price: 2999, left: 0 }), T({ id: 'p2', name: 'Phase 2', desc: 'Entry only', price: 3999, left: 0 }), T({ id: 'p3', name: 'Phase 3', desc: 'Entry only', price: 4999, left: 220 }), T({ id: 'vip', name: 'VIP clifftop', desc: 'Private bar, fast lane, champagne at midnight', price: 12999, left: 14 })]
    }
  ];

  /* Resolve relative dates */
  const now = new Date();
  events.forEach((e) => {
    let d;
    if (e.nye) d = new Date(now.getFullYear(), 11, 31);
    else { d = new Date(now); d.setDate(d.getDate() + e.day); }
    const [h, m] = e.time.split(':').map(Number);
    d.setHours(h, m, 0, 0);
    e.start = d;
    e.from = Math.min(...e.tiers.filter((t) => t.left > 0).map((t) => t.price));
  });
  events.sort((a, b) => a.start - b.start);

  window.GOAHH = { N, I, products, cats, areas, genres, venues, artists, events };
})();
