/* I Love Goahh! web app data.
   Venues, artists and events are fictional and exist only for this prototype.
   Event dates are generated relative to today so the demo always looks live. */
(function () {
  const N = 'assets/night/';
  const I = 'assets/img/';

  /* ---------- shop ---------- */
  const products = [
    { id: 'cashew-spicy', img: 'p-spicy', name: 'Goan Cashews, Spicy', price: 440, cat: 'snacks', size: '250 g', tile: '#f1d6cc', badge: 'Hot pick', desc: 'Whole Goan cashews in a spicy chilli masala. Crunchy and hot.' },
    { id: 'cashew-salted', img: 'p-salted2', name: 'Goan Cashews, Salted', price: 440, cat: 'snacks', size: '250 g', tile: '#d8e9f3', desc: 'Roasted and lightly salted with sea salt. The one everyone finishes first.' },
    { id: 'cashew-plain', img: 'p-plain', name: 'Goan Cashews, Plain', price: 399, cat: 'snacks', size: '250 g', tile: '#efe7da', badge: 'Bestseller', desc: 'Nothing added. Just whole Goan cashews, roasted for a clean, crisp bite.' },
    { id: 'perfume', img: 'p-perfume', name: 'Night Lover, Eau de Parfum', price: 500, cat: 'fragrance', size: '50 ml', tile: '#f3d4d7', badge: 'New', desc: 'Our eau de parfum for long evenings by the sea. Warm, a little sweet, made to be noticed.' },
    { id: 'coffee', img: 'p-coffee', name: 'Goahh! Coffee, Extra Strong', price: 600, cat: 'drinks', size: '250 g', tile: '#f2cf3f', desc: 'Strong 100% arabica coffee for mornings after long nights.' },
    { id: 'tea', img: 'p-tea2', name: 'I Love Goahh! Tea', price: 250, cat: 'drinks', size: '250 g', tile: '#e7dfd1', desc: 'Tea grown high in the hills, at 1950 m. A calm, easy cup.' },
    { id: 'water-tetra', img: 'p-water1', name: 'Mineral Water, Tetra Pack', price: 80, cat: 'drinks', size: '1 L', tile: '#2f6fd6', desc: 'Clean mineral water in a recyclable carton. Beach day essential.' },
    { id: 'water-bottle', img: 'p-water2', name: 'Packaged Drinking Water', price: 20, cat: 'drinks', size: '500 ml', tile: '#d6e6f4', desc: 'Cold, crisp and always in the bag.' },
    { id: 'tee-chest', img: 'p-tee1', name: 'Goahh! Tee, Chest Print', price: 499, cat: 'apparel', size: 'S to XXL', tile: '#e9e5df', desc: 'Heavyweight cotton tee with the I Love Goahh! chest print.' },
    { id: 'tee-neck', img: 'p-tee2', name: 'Goahh! Tee, Neck Print', price: 499, cat: 'apparel', size: 'S to XXL', tile: '#dcd7cf', desc: 'Relaxed fit tee with a small neck print. Comes in six colours.' }
  ];
  const cats = [
    { id: 'snacks', name: 'Cashews', img: 'cat-cashews' },
    { id: 'drinks', name: 'Drinks', img: 'cat-water' },
    { id: 'fragrance', name: 'Perfume', img: 'cat-fragrance' },
    { id: 'apparel', name: 'T-shirts', img: 'cat-apparel' },
    { id: 'coffee', name: 'Coffee', img: 'cat-coffee', to: 'drinks' }
  ];

  /* ---------- nightlife ---------- */
  const areas = ['All Goa', 'Baga', 'Vagator', 'Anjuna', 'Calangute', 'Candolim', 'Morjim', 'Arambol', 'Assagao', 'Panjim', 'Palolem', 'Agonda'];
  const allAreas = ['Anjuna', 'Vagator', 'Morjim', 'Baga', 'Calangute', 'Candolim', 'Assagao', 'Panjim', 'Ashwem', 'Palolem'];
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
    { id: 'hilltop', name: 'Hilltop', area: 'Vagator', type: 'Open-air party venue', img: 'lasers-green', logo: 'hilltop', c: '#c6ff3d', about: 'A famous open-air party spot in Vagator, known for long electronic music nights under the trees.', amen: ['Open air', 'Dance floor', 'Food', 'Bar'] },
    { id: 'hammerzz', name: 'Hammerzz Open Air', area: 'Vagator', type: 'Open-air nightclub', img: 'arena', logo: 'hammerzz', c: '#d4af37', about: 'A big open-air nightclub on the Anjuna–Vagator road, with a large dance floor and DJ nights.', amen: ['Open air', 'Big dance floor', 'Tables to book', 'Bar'] },
    { id: 'lasolas', name: 'Las Olas', area: 'Baga', type: 'Beach club', img: 'stage-blue', logo: 'lasolas', c: '#ef3a40', about: 'A lively beach club on Tito’s Lane in Baga, known for Bollywood nights that go on till early morning.', amen: ['Near the beach', 'Bollywood nights', 'Open late', 'Bar'] },
    { id: 'mambo', name: 'Cafe Mambo', area: 'Baga', type: 'Beach club', img: 'beams-orange', logo: 'mambo', c: '#ffb020', about: 'A Baga favourite on Tito’s Lane, by the beach, with big dance nights.', amen: ['By the beach', 'Dance floor', 'Food', 'Bar'] },
    { id: 'titos', name: 'Club Tito’s', area: 'Baga', type: 'Nightclub', img: 'red-room', logo: '', c: '#e3262b', about: 'One of Goa’s best-known nightclubs, on Tito’s Lane in Baga.', amen: ['Dance floor', 'Tables to book', 'Open late', 'Bar'] },
    { id: 'sinq', name: 'SinQ Nightclub', area: 'Candolim', type: 'Nightclub', img: 'lasers-pink', logo: 'sinq', c: '#d4af37', about: 'A stylish nightclub in Candolim, near Sinquerim, with a lounge feel and late DJ nights.', amen: ['Lounge', 'Dance floor', 'Cocktails', 'Open late'] }
  ];

  const artists = [
    { id: 'kaju-k', name: 'Kaju Kollective', g: 'Techno', img: 'dj-red', c: '#ff2d7a' },
    { id: 'nova', name: 'Nova Rosa', g: 'House', img: 'dj-hand', c: '#7b5cff' },
    { id: 'susegad', name: 'Susegad Sound System', g: 'House', img: 'dj-crowd', c: '#2fd6a3' },
    { id: 'luso', name: 'Lowkey Luso', g: 'Disco & funk', img: 'vinyl-djs', c: '#f472b6' },
    { id: 'moondhol', name: 'Moondhol', g: 'Bollywood', img: 'stage-blue', c: '#ffb020' },
    { id: 'acid', name: 'Arambol Acid', g: 'Psytrance', img: 'lasers-green', c: '#c6ff3d' },
    { id: 'feni', name: 'The Feni Brothers', g: 'Live band', img: 'lounge', c: '#22d3ee' },
    { id: 'tidewalker', name: 'Tidewalker', g: 'House', img: 'dj-decks', c: '#22d3ee' },
    { id: 'velvet', name: 'Velvet Monsoon', g: 'Jazz trio', img: 'bar-gold', c: '#fbbf24' },
    { id: 'kokum', name: 'Kokum', g: 'Hip-hop', img: 'hands-red', c: '#ff7a3d' }
  ];

  const T = (o) => Object.assign({ left: 999 }, o);
  const events = [
    {
      id: 'full-moon', title: 'Full Moon Rising', sub: 'An all-night party under the full moon', venue: 'hilltop', img: 'lasers-violet', day: 0, time: '21:00', end: '06:00', genres: ['psy', 'techno'], sold: 0.86, hot: true, featured: true, going: 2380, age: 21,
      lineup: ['acid', 'kaju-k', 'nova'],
      about: 'Nine hours of music in the open air in Vagator. Arambol Acid starts at sunset and Kaju Kollective plays until sunrise.',
      tiers: [T({ id: 'eb', name: 'Early bird', desc: 'Entry for 1', price: 999, left: 0 }), T({ id: 'p2', name: 'Regular', desc: 'Entry for 1', price: 1499, left: 38 }), T({ id: 'cp', name: 'Couple', desc: 'Entry for 2, with 2 drinks', price: 3199, left: 12 }), T({ id: 'vip', name: 'VIP', desc: 'Best view, quick entry, 4 drinks', price: 4999, left: 6 })]
    },
    {
      id: 'sunset-12', title: 'Sunset Sessions Vol. 12', sub: 'Sunset music by the sea', venue: 'mambo', img: 'pool-party', day: 0, time: '16:00', end: '23:30', genres: ['house', 'beach', 'sunset'], sold: 0.72, featured: true, going: 640, age: 18,
      lineup: ['tidewalker', 'susegad'],
      about: 'Watch the sun go down over Baga beach, then dance until late.',
      tiers: [T({ id: 'ga', name: 'Entry', desc: 'Includes ₹500 to spend on drinks', price: 999, left: 120 }), T({ id: 'bed', name: 'Table for 4', desc: 'Full amount can be spent on food and drinks', price: 6000, left: 3 })]
    },
    {
      id: 'kaju-after-dark', title: 'After Dark', sub: 'Six hours of techno and lights', venue: 'hammerzz', img: 'lasers-pink', day: 1, time: '23:00', end: '05:00', genres: ['techno'], sold: 0.64, featured: true, going: 870, age: 21,
      lineup: ['kaju-k', 'nova'],
      about: 'Kaju Kollective and Nova Rosa play together for six hours of techno and big lights.',
      tiers: [T({ id: 'p1', name: 'Early bird', desc: 'Entry for 1', price: 1199, left: 0 }), T({ id: 'p2', name: 'Regular', desc: 'Entry for 1', price: 1499, left: 140 }), T({ id: 'table', name: 'Table near the DJ', desc: 'Up to 6 people, with a bottle', price: 14999, left: 2 })]
    },
    {
      id: 'bolly-bass', title: 'Bollywood Bass Night', sub: 'Every hook you know, louder', venue: 'lasolas', img: 'stage-blue', day: 2, time: '22:00', end: '04:00', genres: ['bolly', 'hiphop'], sold: 0.58, going: 1210, age: 21,
      lineup: ['moondhol', 'kokum'],
      about: 'Moondhol plays Bollywood hits with a heavy beat, with Kokum warming up the night.',
      tiers: [T({ id: 'stag', name: 'Single', desc: 'Includes ₹1,000 to spend on drinks', price: 1500, left: 210 }), T({ id: 'couple', name: 'Couple', desc: 'Includes ₹1,500 to spend on drinks', price: 2000, left: 90 }), T({ id: 'ladies', name: 'Women', desc: 'Free before midnight', price: 0, left: 300 })]
    },
    {
      id: 'warehouse', title: 'Psy Sessions', sub: 'Psytrance from night till sunrise', venue: 'hilltop', img: 'warehouse', day: 2, time: '23:30', end: '06:00', genres: ['psy'], sold: 0.94, hot: true, going: 340, age: 21,
      lineup: ['acid'],
      about: 'A long night of psytrance in the open air. Come early, it fills up fast.',
      tiers: [T({ id: 'final', name: 'Last tickets', desc: 'Entry for 1', price: 1299, left: 9 })]
    },
    {
      id: 'vinyl-sunday', title: 'Retro Night', sub: 'Disco, funk and old favourites', venue: 'titos', img: 'disco-ball', day: 3, time: '18:00', end: '00:00', genres: ['disco', 'live'], sold: 0.41, going: 180, age: 18,
      lineup: ['luso'],
      about: 'Lowkey Luso plays disco, funk and sing-along classics all night.',
      tiers: [T({ id: 'ga', name: 'Entry', desc: 'Includes 1 drink', price: 799, left: 80 })]
    },
    {
      id: 'firefly', title: 'Headphone Party', sub: 'Pick your music with wireless headphones', venue: 'sinq', img: 'dance-blur', day: 1, time: '19:30', end: '01:30', genres: ['beach', 'house'], sold: 0.52, going: 410, age: 18,
      lineup: ['susegad', 'tidewalker'],
      about: 'Everyone gets wireless headphones with three channels of music. Switch between DJs whenever you like.',
      tiers: [T({ id: 'ga', name: 'Entry', desc: 'Headphones included', price: 899, left: 150 })]
    },
    {
      id: 'negroni', title: 'Cocktails and Jazz', sub: 'Live jazz and Goan cocktails', venue: 'sinq', img: 'cocktail-neon', day: 4, time: '19:00', end: '23:30', genres: ['cocktails', 'live'], sold: 0.33, going: 120, age: 21,
      lineup: ['velvet'],
      about: 'Special cocktails made with Goan feni, cashew and kokum, with live jazz from Velvet Monsoon.',
      tiers: [T({ id: 'ga', name: 'Table for 2', desc: 'Includes 2 cocktails', price: 1800, left: 22 })]
    },
    {
      id: 'hiphop', title: 'Hip-hop Night', sub: 'A night of hip-hop', venue: 'hammerzz', img: 'hands-red', day: 5, time: '21:00', end: '03:00', genres: ['hiphop'], sold: 0.47, going: 520, age: 21,
      lineup: ['kokum'],
      about: 'Kokum hosts a night of hip-hop, with a freestyle rap circle early on and the main set at midnight.',
      tiers: [T({ id: 'ga', name: 'Entry', desc: 'Entry for 1', price: 999, left: 160 }), T({ id: 'grp', name: 'Group of 4', desc: 'Save ₹800', price: 3196, left: 30 })]
    },
    {
      id: 'afro-sunday', title: 'Sunset on the Sand', sub: 'From sunset till late in Baga', venue: 'mambo', img: 'beach-dance', day: 3, time: '17:00', end: '00:00', genres: ['house', 'sunset', 'beach'], sold: 0.61, featured: true, going: 760, age: 18,
      lineup: ['susegad'],
      about: 'Susegad Sound System play from sunset into the night.',
      tiers: [T({ id: 'ga', name: 'Entry', desc: 'Includes 1 drink', price: 699, left: 140 })]
    },
    {
      id: 'konkani-indie', title: 'Live Band Night', sub: 'Three bands, one night', venue: 'titos', img: 'stage-blue', day: 6, time: '20:00', end: '00:00', genres: ['live'], sold: 0.29, going: 150, age: 18,
      lineup: ['feni'],
      about: 'The Feni Brothers play live, with two more bands opening the night.',
      tiers: [T({ id: 'ga', name: 'Entry', desc: 'Entry for 1', price: 599, left: 120 })]
    },
    {
      id: 'neon-ladies', title: 'Neon Ladies Night', sub: 'Glow paint and free entry for women', venue: 'lasolas', img: 'uv-alley', day: 4, time: '21:30', end: '03:00', genres: ['bolly', 'hiphop'], sold: 0.38, going: 690, age: 21,
      lineup: ['moondhol'],
      about: 'Glow-in-the-dark face paint at the door, and Bollywood and hip-hop till late. Free entry for women all night.',
      tiers: [T({ id: 'ladies', name: 'Women', desc: 'Free all night', price: 0, left: 400 }), T({ id: 'stag', name: 'Single', desc: 'Includes ₹1,000 to spend on drinks', price: 1500, left: 120 })]
    },
    {
      id: 'deep-cliff', title: 'Deep House Night', sub: 'House music under the open sky', venue: 'hammerzz', img: 'beach-sunset', day: 6, time: '16:30', end: '23:00', genres: ['house', 'sunset'], sold: 0.55, going: 430, age: 18,
      lineup: ['tidewalker', 'nova'],
      about: 'Tidewalker and Nova Rosa play deep house from early evening till late.',
      tiers: [T({ id: 'ga', name: 'Entry', desc: 'Entry for 1', price: 899, left: 200 })]
    },
    {
      id: 'nye', title: 'Goa Rising NYE', sub: 'New Year’s Eve in Vagator', venue: 'hammerzz', img: 'beach-sparklers', nye: true, time: '20:00', end: '07:00', genres: ['techno', 'house', 'psy'], sold: 0.78, hot: true, featured: true, going: 3920, age: 21,
      lineup: ['kaju-k', 'nova', 'acid', 'susegad'],
      about: 'Four big names and fireworks at midnight.',
      tiers: [T({ id: 'p1', name: 'Early bird', desc: 'Entry for 1', price: 2999, left: 0 }), T({ id: 'p2', name: 'Second release', desc: 'Entry for 1', price: 3999, left: 0 }), T({ id: 'p3', name: 'Regular', desc: 'Entry for 1', price: 4999, left: 220 }), T({ id: 'vip', name: 'VIP', desc: 'Private bar, quick entry, champagne at midnight', price: 12999, left: 14 })]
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

  window.GOAHH = { N, I, products, cats, areas, allAreas, genres, venues, artists, events };
})();
