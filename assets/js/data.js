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
    { id: 'aurora', name: 'Aurora Grounds', area: 'Vagator', type: 'Open-air venue', img: 'arena', cap: '4,000', rating: 4.8, reviews: 2140, mono: 'AG', c: '#7b5cff', about: 'A big open-air venue on the cliffs, with two stages and views over the sea.', amen: ['Two stages', 'Sea views', 'Food stalls', 'Free water', 'Shuttle from Anjuna'] },
    { id: 'kaju', name: 'Club Kaju', area: 'Anjuna', type: 'Techno club', img: 'lasers-pink', cap: '900', rating: 4.7, reviews: 1622, mono: 'K', c: '#ff2d7a', about: 'Anjuna’s loudest club. Dark room, big lights and the DJ right in the middle of the dance floor.', amen: ['Light show', 'DJ in the middle', 'Outdoor deck', 'Card and UPI only'] },
    { id: 'saltpan', name: 'Saltpan Social', area: 'Morjim', type: 'Beach club', img: 'pool-sunset', cap: '600', rating: 4.6, reviews: 1980, mono: 'SS', c: '#2fd6a3', about: 'A pool by the beach, day beds and great sunsets. Weekend parties start in the afternoon and go late.', amen: ['Pool', 'Day beds', 'Food till 1am', 'On the beach'] },
    { id: 'basement', name: 'Basement 21', area: 'Assagao', type: 'Small club', img: 'warehouse', cap: '350', rating: 4.9, reviews: 812, mono: 'B21', c: '#c6ff3d', about: 'An old warehouse turned into a small club. Loud music, no VIP area. Over 21s only.', amen: ['Big sound system', 'No VIP area', 'Open late', 'Outdoor seating'] },
    { id: 'lowtide', name: 'Low Tide', area: 'Baga', type: 'Nightclub', img: 'red-room', cap: '1,200', rating: 4.4, reviews: 3310, mono: 'LT', c: '#ff7a3d', about: 'Baga’s big Saturday night. Bollywood, chart hits and hip-hop on two floors.', amen: ['Two floors', 'Tables to book', 'Valet parking', 'Couples welcome'] },
    { id: 'cliff', name: 'Cliffhanger', area: 'Vagator', type: 'Cliff bar', img: 'beams-orange', cap: '700', rating: 4.5, reviews: 1430, mono: 'CH', c: '#ffb020', about: 'Dance floors built into the cliff, with sea views. Sunset parties and late nights.', amen: ['Three levels', 'Sea views', 'Food till late', 'Parking'] },
    { id: 'tide', name: 'Tide & Tonic', area: 'Panjim', type: 'Rooftop bar', img: 'bar-gold', cap: '180', rating: 4.8, reviews: 960, mono: 'T&T', c: '#fbbf24', about: 'A rooftop bar over the Mandovi river. Cocktails made with Goan feni and live jazz on weeknights.', amen: ['Rooftop', 'Goan cocktails', 'Live jazz', 'River views'] },
    { id: 'vinyl', name: 'The Vinyl Verandah', area: 'Assagao', type: 'Record bar', img: 'vinyl-djs', cap: '220', rating: 4.9, reviews: 704, mono: 'VV', c: '#f472b6', about: 'An old Portuguese house with a garden and thousands of records. Disco, funk and old Konkani songs.', amen: ['Records only', 'Garden', 'Wine bar', 'Small plates'] },
    { id: 'firefly', name: 'Firefly Beach', area: 'Ashwem', type: 'Beach party', img: 'bonfire', cap: '400', rating: 4.7, reviews: 1150, mono: 'FB', c: '#ff7a3d', about: 'Bonfires, fairy lights and dancing on the sand at quiet Ashwem beach.', amen: ['Bonfires', 'Headphone party', 'Seafood grill', 'On the sand'] },
    { id: 'sundown', name: 'Sundown Shack', area: 'Palolem', type: 'Beach shack', img: 'beach-dance', cap: '300', rating: 4.6, reviews: 1290, mono: 'SD', c: '#e879f9', about: 'South Goa’s favourite sunset spot. Cold drinks and dancing on the sand till late.', amen: ['Sunset deck', 'On the sand', 'Kitchen', 'Kayaks by day'] },
    { id: 'palm', name: 'Palm Room', area: 'Candolim', type: 'Live music lounge', img: 'lounge', cap: '250', rating: 4.5, reviews: 640, mono: 'PR', c: '#22d3ee', about: 'A cosy lounge for live bands and new Konkani music.', amen: ['Live stage', 'Sofas', 'Cocktails', 'Quiet room'] }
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
      id: 'full-moon', title: 'Full Moon Rising', sub: 'An all-night party under the full moon', venue: 'aurora', img: 'lasers-violet', day: 0, time: '21:00', end: '06:00', genres: ['psy', 'techno'], sold: 0.86, hot: true, featured: true, going: 2380, age: 21,
      lineup: ['acid', 'kaju-k', 'nova'],
      about: 'Nine hours of music on two stages, high above the sea in Vagator. Arambol Acid starts at sunset and Kaju Kollective plays until sunrise.',
      tiers: [T({ id: 'eb', name: 'Early bird', desc: 'Entry for 1', price: 999, left: 0 }), T({ id: 'p2', name: 'Regular', desc: 'Entry for 1', price: 1499, left: 38 }), T({ id: 'cp', name: 'Couple', desc: 'Entry for 2, with 2 drinks', price: 3199, left: 12 }), T({ id: 'vip', name: 'VIP', desc: 'Best view, quick entry, 4 drinks', price: 4999, left: 6 })]
    },
    {
      id: 'sunset-12', title: 'Sunset Sessions Vol. 12', sub: 'A pool party that goes into the night', venue: 'saltpan', img: 'pool-party', day: 0, time: '16:00', end: '23:30', genres: ['house', 'beach', 'sunset'], sold: 0.72, featured: true, going: 640, age: 18,
      lineup: ['tidewalker', 'susegad'],
      about: 'Morjim’s favourite sunset party. Relax on a day bed by the pool, watch the sun go down and dance until late.',
      tiers: [T({ id: 'ga', name: 'Entry', desc: 'Includes ₹500 to spend on drinks', price: 999, left: 120 }), T({ id: 'bed', name: 'Day bed for 4', desc: 'Full amount can be spent on food and drinks', price: 6000, left: 3 })]
    },
    {
      id: 'kaju-after-dark', title: 'Kaju After Dark', sub: 'Six hours of techno and lights', venue: 'kaju', img: 'lasers-pink', day: 1, time: '23:00', end: '05:00', genres: ['techno'], sold: 0.64, featured: true, going: 870, age: 21,
      lineup: ['kaju-k', 'nova'],
      about: 'Kaju Kollective and Nova Rosa play together for six hours, with the DJ in the middle of the dance floor.',
      tiers: [T({ id: 'p1', name: 'Early bird', desc: 'Entry for 1', price: 1199, left: 0 }), T({ id: 'p2', name: 'Regular', desc: 'Entry for 1', price: 1499, left: 140 }), T({ id: 'table', name: 'Table near the DJ', desc: 'Up to 6 people, with a bottle', price: 14999, left: 2 })]
    },
    {
      id: 'bolly-bass', title: 'Bollywood Bass Night', sub: 'Every hook you know, louder', venue: 'lowtide', img: 'stage-blue', day: 2, time: '22:00', end: '04:00', genres: ['bolly', 'hiphop'], sold: 0.58, going: 1210, age: 21,
      lineup: ['moondhol', 'kokum'],
      about: 'Moondhol plays Bollywood hits with a heavy beat. Kokum plays hip-hop upstairs.',
      tiers: [T({ id: 'stag', name: 'Single', desc: 'Includes ₹1,000 to spend on drinks', price: 1500, left: 210 }), T({ id: 'couple', name: 'Couple', desc: 'Includes ₹1,500 to spend on drinks', price: 2000, left: 90 }), T({ id: 'ladies', name: 'Women', desc: 'Free before midnight', price: 0, left: 300 })]
    },
    {
      id: 'warehouse', title: 'Basement 21: Warehouse', sub: 'A small, loud techno night', venue: 'basement', img: 'warehouse', day: 2, time: '23:30', end: '06:00', genres: ['techno'], sold: 0.94, hot: true, going: 340, age: 21,
      lineup: ['kaju-k'],
      about: 'Only 350 people fit, so this one sells out. Loud music, no VIP area.',
      tiers: [T({ id: 'final', name: 'Last tickets', desc: 'Entry for 1', price: 1299, left: 9 })]
    },
    {
      id: 'vinyl-sunday', title: 'Vinyl Only Sundays', sub: 'Disco, funk and old Konkani songs', venue: 'vinyl', img: 'vinyl-djs', day: 3, time: '18:00', end: '00:00', genres: ['disco', 'live'], sold: 0.41, going: 180, age: 18,
      lineup: ['luso'],
      about: 'Lowkey Luso plays old records in the garden. Wine, small plates and room to dance.',
      tiers: [T({ id: 'ga', name: 'Entry', desc: 'Includes 1 drink', price: 799, left: 80 })]
    },
    {
      id: 'firefly', title: 'Firefly Bonfire Beats', sub: 'Bonfires and a headphone party on the beach', venue: 'firefly', img: 'bonfire', day: 1, time: '19:30', end: '01:30', genres: ['beach', 'house'], sold: 0.52, going: 410, age: 18,
      lineup: ['susegad', 'tidewalker'],
      about: 'Bonfires on the sand and a seafood grill. After 10pm, everyone dances with wireless headphones so the beach stays quiet.',
      tiers: [T({ id: 'ga', name: 'Entry', desc: 'Headphones included', price: 899, left: 150 })]
    },
    {
      id: 'negroni', title: 'Rooftop Negroni Week', sub: 'Live jazz and Goan cocktails', venue: 'tide', img: 'cocktail-neon', day: 4, time: '19:00', end: '23:30', genres: ['cocktails', 'live'], sold: 0.33, going: 120, age: 21,
      lineup: ['velvet'],
      about: 'A week of special cocktails made with Goan feni, cashew and kokum. Velvet Monsoon play live jazz every night.',
      tiers: [T({ id: 'ga', name: 'Table for 2', desc: 'Includes 2 cocktails', price: 1800, left: 22 })]
    },
    {
      id: 'hiphop', title: 'Hip-hop Hideout', sub: 'Hip-hop night on the cliff', venue: 'cliff', img: 'hands-red', day: 5, time: '21:00', end: '03:00', genres: ['hiphop'], sold: 0.47, going: 520, age: 21,
      lineup: ['kokum'],
      about: 'Kokum hosts a night of hip-hop, with a freestyle rap circle early on and the main set at midnight.',
      tiers: [T({ id: 'ga', name: 'Entry', desc: 'Entry for 1', price: 999, left: 160 }), T({ id: 'grp', name: 'Group of 4', desc: 'Save ₹800', price: 3196, left: 30 })]
    },
    {
      id: 'afro-sunday', title: 'Sunset on the Sand', sub: 'From sunset till late in Palolem', venue: 'sundown', img: 'beach-dance', day: 3, time: '17:00', end: '00:00', genres: ['house', 'sunset', 'beach'], sold: 0.61, featured: true, going: 760, age: 18,
      lineup: ['susegad'],
      about: 'Susegad Sound System play from sunset into the night at Palolem’s favourite beach shack.',
      tiers: [T({ id: 'ga', name: 'Entry', desc: 'Includes 1 drink', price: 699, left: 140 })]
    },
    {
      id: 'konkani-indie', title: 'Konkani Indie Night', sub: 'Three bands, one velvet room', venue: 'palm', img: 'stage-blue', day: 6, time: '20:00', end: '00:00', genres: ['live'], sold: 0.29, going: 150, age: 18,
      lineup: ['feni'],
      about: 'The Feni Brothers play new Konkani music, with two more bands from Margao and Mapusa.',
      tiers: [T({ id: 'ga', name: 'Entry', desc: 'Entry for 1', price: 599, left: 120 })]
    },
    {
      id: 'neon-ladies', title: 'Neon Ladies Night', sub: 'Glow paint and free entry for women', venue: 'lowtide', img: 'uv-alley', day: 4, time: '21:30', end: '03:00', genres: ['bolly', 'hiphop'], sold: 0.38, going: 690, age: 21,
      lineup: ['moondhol'],
      about: 'Glow-in-the-dark face paint at the door, and Bollywood and hip-hop till late. Free entry for women all night.',
      tiers: [T({ id: 'ladies', name: 'Women', desc: 'Free all night', price: 0, left: 400 }), T({ id: 'stag', name: 'Single', desc: 'Includes ₹1,000 to spend on drinks', price: 1500, left: 120 })]
    },
    {
      id: 'deep-cliff', title: 'Deep at the Cliff', sub: 'Sunset music on the cliff', venue: 'cliff', img: 'beach-sunset', day: 6, time: '16:30', end: '23:00', genres: ['house', 'sunset'], sold: 0.55, going: 430, age: 18,
      lineup: ['tidewalker', 'nova'],
      about: 'Tidewalker and Nova Rosa play as the sun sets over the sea, from the top of the cliff.',
      tiers: [T({ id: 'ga', name: 'Entry', desc: 'Entry for 1', price: 899, left: 200 })]
    },
    {
      id: 'nye', title: 'Goa Rising NYE', sub: 'New Year’s Eve on the cliff', venue: 'aurora', img: 'beach-sparklers', nye: true, time: '20:00', end: '07:00', genres: ['techno', 'house', 'psy'], sold: 0.78, hot: true, featured: true, going: 3920, age: 21,
      lineup: ['kaju-k', 'nova', 'acid', 'susegad'],
      about: 'Four big names, three stages and fireworks over the sea at midnight.',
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

  window.GOAHH = { N, I, products, cats, areas, genres, venues, artists, events };
})();
