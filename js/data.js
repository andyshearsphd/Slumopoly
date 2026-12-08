// Slumopoly content: board, cards, tokens, host lines.
'use strict';

const GROUPS = {
  brown:  { color: '#8a5a3b', name: 'Brown',      house: 50,  members: [1, 3] },
  lblue:  { color: '#8fd3f4', name: 'Light Blue', house: 50,  members: [6, 8, 9] },
  pink:   { color: '#e0479e', name: 'Pink',       house: 100, members: [11, 13, 14] },
  orange: { color: '#f7931e', name: 'Orange',     house: 100, members: [16, 18, 19] },
  red:    { color: '#e8312f', name: 'Red',        house: 150, members: [21, 23, 24] },
  yellow: { color: '#f8d81c', name: 'Yellow',     house: 150, members: [26, 27, 29] },
  green:  { color: '#1fa855', name: 'Green',      house: 200, members: [31, 32, 34] },
  dblue:  { color: '#1d5fbf', name: 'Dark Blue',  house: 200, members: [37, 39] },
};

function st(name, short, group, price, rents) {
  return { type: 'street', name, short, group, price, rents };
}

const SPACES = [
  { type: 'go', name: 'GO', short: 'GO' },
  st('Hoyt Ave', 'Hoyt', 'brown', 60, [2, 10, 30, 90, 160, 250]),
  { type: 'card', deck: 'bb', name: 'Blessing Box', short: 'Blessing Box' },
  st('Madison St', 'Madison', 'brown', 60, [4, 20, 60, 180, 320, 450]),
  { type: 'tax', name: 'Sewer Bill', short: 'Sewer Bill', amount: 200 },
  { type: 'park', name: 'McCulloch Park', short: 'McCulloch Park', price: 200 },
  st('Willard St', 'Willard', 'lblue', 100, [6, 30, 90, 270, 400, 550]),
  { type: 'card', deck: 'so', name: 'Scratch-Off', short: 'Scratch Off' },
  st('Macedonia Ave', 'Macedonia', 'lblue', 100, [6, 30, 90, 270, 400, 550]),
  st('Memorial Dr', 'Memorial', 'lblue', 120, [8, 40, 100, 300, 450, 600]),
  { type: 'jail', name: 'Jail', short: 'Jail' },
  st('Hackley St', 'Hackley', 'pink', 140, [10, 50, 150, 450, 625, 750]),
  { type: 'amenity', name: 'University Campus', short: 'University Campus', price: 150 },
  st('Kilgore Ave', 'Kilgore', 'pink', 140, [10, 50, 150, 450, 625, 750]),
  st('Broadway Ave', 'Broadway', 'pink', 160, [12, 60, 180, 500, 700, 900]),
  { type: 'park', name: 'Heekin Park', short: 'Heekin Park', price: 200 },
  st('Dicks St', 'Dicks', 'orange', 180, [14, 70, 200, 550, 750, 950]),
  { type: 'card', deck: 'bb', name: 'Blessing Box', short: 'Blessing Box' },
  st('Granville Ave', 'Granville', 'orange', 180, [14, 70, 200, 550, 750, 950]),
  st('Washington St', 'Washington', 'orange', 200, [16, 80, 220, 600, 800, 1000]),
  { type: 'free', name: 'Free Parking', short: 'Free Parking' },
  st('Jackson St', 'Jackson', 'red', 220, [18, 90, 250, 700, 875, 1050]),
  { type: 'card', deck: 'so', name: 'Scratch-Off', short: 'Scratch Off' },
  st('Main St', 'Main', 'red', 220, [18, 90, 250, 700, 875, 1050]),
  st('Walnut St', 'Walnut', 'red', 240, [20, 100, 300, 750, 925, 1100]),
  { type: 'park', name: 'Westside Park', short: 'Westside Park', price: 200 },
  st('Tillotson Ave', 'Tillotson', 'yellow', 260, [22, 110, 330, 800, 975, 1150]),
  st('Bethel Ave', 'Bethel', 'yellow', 260, [22, 110, 330, 800, 975, 1150]),
  { type: 'amenity', name: 'Cultural Center', short: 'Cultural Center', price: 150 },
  st('White River Blvd', 'White River', 'yellow', 280, [24, 120, 360, 850, 1025, 1200]),
  { type: 'gotojail', name: 'Go To Jail', short: 'Go To Jail' },
  st('Riverside Ave', 'Riverside', 'green', 300, [26, 130, 390, 900, 1100, 1275]),
  st('Burlington Dr', 'Burlington', 'green', 300, [26, 130, 390, 900, 1100, 1275]),
  { type: 'card', deck: 'bb', name: 'Blessing Box', short: 'Blessing Box' },
  st('University Ave', 'University', 'green', 320, [28, 150, 450, 1000, 1200, 1400]),
  { type: 'park', name: 'Prairie Creek Reservoir', short: 'Prairie Creek', price: 200 },
  { type: 'card', deck: 'so', name: 'Scratch-Off', short: 'Scratch Off' },
  st('Wheeling Ave', 'Wheeling', 'dblue', 350, [35, 175, 500, 1100, 1300, 1500]),
  { type: 'tax', name: 'Payday Loan Fee', short: 'Payday Loan', amount: 100 },
  st('McGalliard Rd', 'McGalliard', 'dblue', 400, [50, 200, 600, 1400, 1700, 2000]),
];
SPACES.forEach((s, i) => { s.i = i; });

const PARKS = [5, 15, 25, 35];
const AMENITIES = [12, 28];
const JAIL = 10, GOTOJAIL = 30;
const OWNABLE = SPACES.filter(s => s.price).map(s => s.i);

// Card actions: advance(to), collect(amt), pay(amt), gojf, jail, birthday(amt), payeach(amt),
// repairs(house, hotel), nearest(kind), back(n)
const DECKS = {
  bb: {
    name: 'Blessing Box',
    cards: [
      { text: 'Plasma center pays out. Advance to GO, collect $200.', a: 'advance', to: 0 },
      { text: 'Facebook Marketplace buyer actually showed up. Collect $200.', a: 'collect', amt: 200 },
      { text: 'Urgent care copay. Pay $50.', a: 'pay', amt: 50 },
      { text: 'Sold your Ball jar collection at a garage sale. Collect $50.', a: 'collect', amt: 50 },
      { text: 'Your cousin knows a guy at the courthouse. Get Out of Jail Free.', a: 'gojf' },
      { text: 'Caught taking everything out of the Blessing Box. Go to Jail.', a: 'jail' },
      { text: 'Church Christmas basket came through. Collect $100.', a: 'collect', amt: 100 },
      { text: 'Tax refund, after the payday loan takes its cut. Collect $20.', a: 'collect', amt: 20 },
      { text: "It's your birthday. Every player chips in $10 for pizza.", a: 'birthday', amt: 10 },
      { text: "Found Grandma's cash in the freezer. Collect $100.", a: 'collect', amt: 100 },
      { text: 'IU Health Ball Memorial bill. Pay $100.', a: 'pay', amt: 100 },
      { text: 'Marching band fees. Pay $50.', a: 'pay', amt: 50 },
      { text: "Jumped a stranger's car in the Walmart lot. Collect $25.", a: 'collect', amt: 25 },
      { text: 'The city patched the potholes and sent you the bill. Pay $40 per rental, $115 per apartment building.', a: 'repairs', house: 40, hotel: 115 },
      { text: 'Second place in the county fair pie contest. Collect $10.', a: 'collect', amt: 10 },
      { text: "Inherited Grandpa's riding mower and sold it. Collect $100.", a: 'collect', amt: 100 },
      { text: 'Your tenant actually paid on time. Collect $50.', a: 'collect', amt: 50 },
      { text: 'Won the church raffle: a ham and $75. Collect $75.', a: 'collect', amt: 75 },
      { text: 'Found $40 in a jacket at Goodwill. Collect $40.', a: 'collect', amt: 40 },
      { text: 'Your cousin needs bail money. Again. Pay $50.', a: 'pay', amt: 50 },
      { text: 'Your casserole won the potluck. Every player pays you $15 for the recipe.', a: 'birthday', amt: 15 },
      { text: 'Somebody left a slumlord handbook in the Blessing Box. Take a slumlord move card.', a: 'move' },
      { text: 'Drop off a casserole on Jackson St. Advance to Jackson St.', a: 'advance', to: 21 },
      { text: 'The space heater tripped the breaker and fried the fridge. Pay $60.', a: 'pay', amt: 60 },
    ],
  },
  so: {
    name: 'Scratch-Off',
    cards: [
      { text: 'Black Friday at the mall. Advance to McGalliard Rd.', a: 'advance', to: 39 },
      { text: 'Winner! Advance to GO, collect $200.', a: 'advance', to: 0 },
      { text: 'Downtown bar crawl. Advance to Walnut St.', a: 'advance', to: 24 },
      { text: 'Your GPS rerouted you. Advance to Hackley St.', a: 'advance', to: 11 },
      { text: 'Cookout invite. Advance to the nearest park. If someone owns it, pay double rent.', a: 'nearest', kind: 'park' },
      { text: 'The kids need to burn off energy. Advance to the nearest park. If someone owns it, pay double rent.', a: 'nearest', kind: 'park' },
      { text: 'Field trip! Advance to the nearest cultural amenity. If someone owns it, roll the dice and pay 10 times the roll.', a: 'nearest', kind: 'amenity' },
      { text: 'Two out of three numbers matched. Collect $50.', a: 'collect', amt: 50 },
      { text: 'The bail bondsman owes you one. Get Out of Jail Free.', a: 'gojf' },
      { text: 'A train is blocking the crossing. Go back 3 spaces.', a: 'back', n: 3 },
      { text: 'Expired plates on the Bypass. Go to Jail.', a: 'jail' },
      { text: 'Tenants called about the space heater again. Pay $25 per rental, $100 per apartment building.', a: 'repairs', house: 25, hotel: 100 },
      { text: 'Speeding on Tillotson. Pay $15.', a: 'pay', amt: 15 },
      { text: 'Take a stroll to McCulloch Park.', a: 'advance', to: 5 },
      { text: 'Elected neighborhood association president. Pay each player $50.', a: 'payeach', amt: 50 },
      { text: 'Landlord grant came through. Collect $150.', a: 'collect', amt: 150 },
      { text: 'Matched three hippos! Collect $100.', a: 'collect', amt: 100 },
      { text: 'You won $2 on a $5 ticket. Pay $3.', a: 'pay', amt: 3 },
      { text: 'Cashing in at the gas station. Advance to Madison St.', a: 'advance', to: 3 },
      { text: 'Bought twenty tickets with the rent money. Pay $100.', a: 'pay', amt: 100 },
      { text: 'Won the second-chance drawing. Collect $75.', a: 'collect', amt: 75 },
      { text: 'The lottery commission wants a word. Go to Jail.', a: 'jail' },
      { text: 'Slumlord bonus! Take a slumlord move card.', a: 'move' },
      { text: 'Scratched it at a red light on McGalliard and got rear-ended. Pay $50.', a: 'pay', amt: 50 },
    ],
  },
};

const TOKENS = [
  { id: 'jar', name: 'Ball Jar' },
  { id: 'cardinal', name: 'Cardinal' },
  { id: 'cart', name: 'Shopping Cart' },
  { id: 'ball', name: 'Basketball' },
  { id: 'pizza', name: 'Pizza Box' },
  { id: 'truck', name: 'Pickup Truck' },
  { id: 'corn', name: 'Corn Cob' },
  { id: 'train', name: 'Freight Train' },
];

// Okabe-Ito colors, chosen to stay distinguishable with common color blindness,
// each paired with a shape so color is never the only cue.
const PLAYER_COLORS = ['#0072B2', '#E69F00', '#009E73', '#CC79A7', '#D55E00'];
const PLAYER_SHAPES = ['circle', 'triangle', 'square', 'diamond', 'star'];

// Rivals, in the order they join: 2 CPUs = Sammy and Bubba, 3 adds Devil Dan, 4 adds Aunt Brenda.
const CPU_PEOPLE = [
  { name: 'Sammy Slumlord', short: 'Sammy', style: 'aggressive', face: 'sammy' },
  { name: 'Big Bubba', short: 'Bubba', style: 'balanced', face: 'bubba' },
  { name: 'Devil Dan', short: 'Dan', style: 'aggressive', face: 'dan' },
  { name: 'Aunt Brenda', short: 'Brenda', style: 'cautious', face: 'brenda' },
];

const LINES = {
  welcome: ["Welcome to Slumopoly! I'm your host. Let's get rich off rent."],
  yourTurn: ['Your roll, landlord.', 'Shake those dice.', "You're up.", "Let's see what the dice have for you.", 'Roll it!'],
  doubles: ['Doubles! Roll again.', 'Doubles! Go again.'],
  go: ['Passed GO. Collect $200.', 'Payday! $200 from GO.'],
  buyAsk: ['{name} is up for grabs. ${price}.', '{name}. ${price}. Want it?'],
  bought: ["Congratulations, you're a landlord now.", 'Another one for the portfolio.', 'Sold! Keys are under the mat.'],
  cpuBought: ['{who} bought {name}.', '{who} snapped up {name}.'],
  passed: ['Passing on {name}. Okay then.', 'Nobody wants {name}? Fair.'],
  rent: ['{who} pays ${amt} rent to {to}.', 'Rent day! {who} hands {to} ${amt}.'],
  own: ['Home sweet home.', 'Your own property. Relax.'],
  jail: ['Off to the Delaware County Jail!', 'Busted! Straight to jail.', 'Jail time. Bring a snack.'],
  jailOut: ['Out on the streets again.', 'Free! Act natural.'],
  jailStay: ['No doubles. Still in jail.', 'Still locked up.'],
  visit: ['Just visiting the jail. Wave hi.'],
  free: ['Free Parking, but the pot is empty. Parking around here is free anyway.', 'Free Parking. The pot is empty. Take a breather.'],
  sewer: ['Sewer Bill! Pay $200.'],
  payday: ['Payday Loan Fee. Pay $100. The interest is the real slumlord.'],
  dicks: ['Heh. Dicks Street.', 'Dicks Street. Every time.'],
  monopoly: ['{who} owns the whole {group} group! Rentals incoming.'],
  build: ['A rental goes up on {name}. Space heater not included.', 'New rental on {name}.'],
  hotel: ['An apartment building on {name}! Fancy.'],
  bankrupt: ['{who} is broke. Evicted from the game!'],
  cpuTurn: ["{who}'s turn.", '{who} is rolling.'],
  trade: ['{who} wants to make a deal.'],
  tradeYes: ['{who} accepts! Pleasure doing business.'],
  tradeNo: ['{who} says no way.', '{who} is not feeling it.'],
  mortgage: ['Mortgaged. The bank thanks you.'],
};

function line(key, vars) {
  const arr = LINES[key];
  let s = arr[Math.floor(Math.random() * arr.length)];
  if (vars) for (const k in vars) s = s.split('{' + k + '}').join(vars[k]);
  return s.replace(/\bYou (pays|hands|owns|is|accepts|says|wants|snapped|bought)\b/g, (m, v) =>
    'You ' + ({ pays: 'pay', hands: 'hand', owns: 'own', is: 'are' }[v] || v));
}

// ---------- Traditional-mode extras ----------

// Little art and a joke for each street, shown when you land there.
const STREET_INFO = {
  1: { art: 'shack', cap: 'Charming starter home. "Charming" is doing a lot of work here.' },
  3: { art: 'pawn', cap: 'Pawn shops, used car lots and for-sale signs as far as the eye can see.' },
  6: { art: 'cottage', cap: 'Quiet street. Too quiet. Check the basement.' },
  8: { art: 'cottage', cap: 'Great bones. Bad everything else.' },
  9: { art: 'cottage', cap: 'A fresh coat of paint over the old coat of paint.' },
  11: { art: 'bungalow', cap: 'Comes furnished, with a couch on the porch.' },
  13: { art: 'bungalow', cap: 'Close to everything, including the traffic.' },
  14: { art: 'bungalow', cap: 'Not THAT Broadway. Lower your expectations.' },
  16: { art: 'oldhouse', cap: 'Heh. Dicks Street.' },
  18: { art: 'oldhouse', cap: 'Mature trees. Gutters full of them.' },
  19: { art: 'oldhouse', cap: 'Historic charm. Historic plumbing.' },
  21: { art: 'downtown', cap: 'Downtown adjacent. Parking adjacent.' },
  23: { art: 'downtown', cap: 'Main Street. Big plans, any day now.' },
  24: { art: 'downtown', cap: 'The heart of downtown. Somebody is always tearing it up.' },
  26: { art: 'riverhouse', cap: 'Speed trap with a view.' },
  27: { art: 'riverhouse', cap: 'Close to campus. Close to campus parties.' },
  29: { art: 'riverhouse', cap: 'River views, levee views, more river views.' },
  31: { art: 'campus', cap: 'Student rental heaven. Security deposit nightmare.' },
  32: { art: 'campus', cap: "Lawns this nice don't mow themselves. Your tenants won't either." },
  34: { art: 'village', cap: 'The Village. Every couch here has seen things.' },
  37: { art: 'mansion', cap: 'Fancy. They have curbs AND sidewalks.' },
  39: { art: 'strip', cap: 'Every chain restaurant known to man, and the traffic to match.' },
};

// Slumlord move cards. Owning parks deals you one per park each time you pass GO.
const MOVES = {
  inspector: { name: 'Call the Code Inspector', icon: 'clip', target: true, desc: "Knock a building off a rival's property. No buildings? They pay a $100 fine to the pot." },
  poach: { name: 'Poach Their Tenants', icon: 'tenant', target: true, desc: 'Steal 15% of a rival\'s cash ($50 to $300).' },
  bribe: { name: 'Bribe the Inspector', icon: 'envelope', target: false, passive: true, desc: 'Hold it. It blocks the next slumlord move played on you.' },
  raise: { name: 'Raise the Rent', icon: 'arrow', target: false, desc: 'Every rent you collect is doubled until your next turn.' },
  water: { name: 'Shut Off Their Water', icon: 'drop', target: true, desc: 'A rival collects no rent until the end of their next turn.' },
  couch: { name: 'Dump a Couch', icon: 'couch', target: true, desc: "Drop a couch a few spaces in front of a rival. Whoever lands on it pays $75 to haul it off." },
  repairs: { name: 'Skip Repairs', icon: 'wrench', target: false, desc: 'Collect $150 now. Next time you pass GO, the city might fine you $250.' },
  evict: { name: 'Fake Eviction Notice', icon: 'notice', target: true, desc: 'A rival loses their next turn dealing with it.' },
};
const MOVE_IDS = Object.keys(MOVES);

// Random local events. One starts every other round from round 3.
const EVENTS = {
  bsu: { name: 'Campus Move-In Week', text: 'The students are back! University Ave, Riverside Ave and University Campus pay triple rent this round.' },
  train: { name: 'Train at the Crossing', text: 'A freight train is blocking everything. Every move is cut in half this round.' },
  friday: { name: 'Black Friday', text: 'Shoppers everywhere! McGalliard Rd and Wheeling Ave pay double rent this round.' },
  potholes: { name: 'Pothole Season', text: 'The roads are falling apart. Five new potholes just opened up.' },
  vortex: { name: 'Polar Vortex', text: 'Space heaters on full blast! Everyone pays $25 per rental and $100 per apartment building, or $20 if they own none.' },
  fair: { name: 'County Fair Week', text: 'Fair week! Passing GO pays $300 this round.' },
  refund: { name: 'Tax Refund Season', text: 'Refunds hit! Everybody collects $100.' },
  water: { name: 'Water Main Break', text: 'A water main burst on {street}. It pays no rent for two rounds.' },
};
const EVENT_IDS = Object.keys(EVENTS);

// Trash talk. Keys: buy, rentIn (you pay them), rentOut (they pay you), youJail, attack (they hit you),
// hit (you hit them), set (they complete a group), auction (they win one), blocked, win.
const TAUNTS = {
  sammy: {
    buy: ["Mine now. I'll put in a new lock and double the rent.", 'Another fine addition to the Slumlord portfolio.'],
    rentIn: ['Pleasure doing business.', "That's what we in the industry call cash flow."],
    rentOut: ["This is robbery. I'm calling my lawyer.", 'I want a receipt for that.'],
    youJail: ["Jail? Don't worry, I'll keep an eye on your properties. Very close eye."],
    attack: ['Nothing personal. Just business.', 'Read the fine print, pal.'],
    hit: ["You'll be hearing from my attorney.", 'Cute. Very cute.'],
    set: ['Whole set. You can start paying me now.'],
    auction: ['Sold, to the man with the nicest suit.'],
    blocked: ['Bribes? Amateur. I respect it.'],
    win: ['This whole town belongs to Sammy Slumlord.'],
  },
  bubba: {
    buy: ["Hoo-wee! I'm a landowner now!", "Gonna park my truck right on the lawn."],
    rentIn: ['Much obliged, bud. That pays for the lift kit.', "Thank ya kindly. Gas money!"],
    rentOut: ['Aw, come on now.', "Man, that's my tobacco money."],
    youJail: ["Want me to bring you a sandwich? No? More for me."],
    attack: ["Sorry bud, gotta do what I gotta do.", "Hee hee. Got ya."],
    hit: ['Well, that ain\'t neighborly.', 'Hey now!'],
    set: ['Whole set! Bubba is movin\' on up!'],
    auction: ['Bubba wins! Shoulda bid higher, bud.'],
    blocked: ['Huh. That didn\'t work.'],
    win: ["Bubba's buyin' the next round. With your money."],
  },
  dan: {
    buy: ['Sign here. And here. And your soul, here.', 'Another piece of my city.'],
    rentIn: ['Delicious.', 'Your suffering is noted and appreciated.'],
    rentOut: ['This will not be forgotten.', 'I will remember this at your permit hearing.'],
    youJail: ["Welcome to my house. I'll lose the paperwork."],
    attack: ['City Hall regrets nothing.', 'This is MY town.'],
    hit: ['Bold. Foolish, but bold.', 'You will regret that.'],
    set: ['The whole block bows to Devil Dan.'],
    auction: ['The house always wins. I am the house.'],
    blocked: ['Who approved that bribe? Find them.'],
    win: ['The whole town, mine at last.'],
  },
  brenda: {
    buy: ["Well, I'm just going to take this one, hon.", 'Isn\'t this cute? Mine.'],
    rentIn: ['Thank you, sweetie. I knew you were good for it.', 'Bless your heart.'],
    rentOut: ['Hmm. I thought family got a discount.', 'Well. Okay then.'],
    youJail: ["I'm not mad, I'm just disappointed."],
    attack: ["It's for your own good, hon.", 'Oops! Did I do that?'],
    hit: ['I am telling your mother.', 'Well, I never.'],
    set: ['All mine. Pass the potato salad.'],
    auction: ['Auntie wins! Better luck next time, dear.'],
    blocked: ['Hmph.'],
    win: ['Thanksgiving is at my place now. All of them.'],
  },
};

LINES.auctionStart = ['Nobody bought {name}. Auction time!', '{name} goes to auction!'];
LINES.pothole = ['Pothole! That is a $50 alignment.', 'Ka-thunk! Pothole. Pay $50 to the pot.'];
LINES.couch = ['Somebody dumped a couch here. Pay $75 to haul it off.'];

// ---------- GO mode: enshittify the town ----------
// Each landmark starts nice and gets worse (and more profitable) each level.
// caps[0..3] are the captions for Untouched, Under New Management, Cutting Corners and Fully Enshittified.
const GO_LEVELS = ['Untouched', 'Under New Management', 'Cutting Corners', 'Fully Enshittified'];
const GO_INCOME = [0, 8, 20, 40]; // per landmark, per roll, before the chapter multiplier
const GO_CHAPTERS = [
  { name: 'Shedtown', landmarks: [
    { name: 'Drive-In Restaurant', kind: 'drivein', caps: ['Family owned since forever. The burgers are huge.', 'Bought by a private equity firm. The burgers are smaller. The prices are not.', 'QR-code menus only. The fryer oil was last changed in 2019.', 'Now nine ghost-kitchen brands and one microwave. Delivery fee $14.99.'] },
    { name: 'Shack Row', kind: 'shacks', caps: ['Three cozy cottages with porch swings.', 'Rebranded as "micro-homes." Rent doubled.', 'Each shack split into two units. One bathroom per three units.', 'Rented by the week. Utilities are a monthly subscription.'] },
    { name: 'Lifted Truck Lot', kind: 'trucklot', caps: ['Honest Earl sells good trucks at fair prices.', 'Earl sold out. Every truck now has a "dealer prep fee."', 'Buy here, pay here, 29.9% APR.', 'The trucks have remote kill switches. Miss a payment, walk home.'] },
  ] },
  { name: 'Industry', landmarks: [
    { name: 'Convenience Store', kind: 'cstore', caps: ['Friendly clerk, fresh coffee, fair prices.', 'Bought by a chain. The coffee is now "coffee-style beverage."', 'Self-checkout only. The machine yells at you.', 'Everything is behind locked plexiglass. Press button for associate. No associate.'] },
    { name: 'Old Factory', kind: 'factory', caps: ['Still making things. Good jobs, union wages.', 'Moved production overseas. Turned it into "creative office space."', 'Subdivided into storage units and an escape room.', 'Luxury micro-lofts. 200 square feet. The smokestack is a feature.'] },
    { name: 'Rail Crossing', kind: 'crossing', caps: ['Trains come through on schedule. Gates work great.', 'Rail company cut maintenance crews by half.', 'Trains now park on the crossing for hours. Delays are "expected."', 'Charging a toll to cross the tracks. The train is still parked there.'] },
  ] },
  { name: 'Southside', landmarks: [
    { name: 'Puerto Hacienda', kind: 'hacienda', caps: ['Best salsa in town and the chips are free.', 'New owners. Chips are now $4.', 'The margaritas are mostly ice. The ice is extra.', 'Now an app-only "Hacienda Experience." Subscription required for salsa.'] },
    { name: 'Pawn Shop', kind: 'pawn', caps: ['Fair loans and a friendly owner who knows your name.', 'Sold to a national chain. Loans now come with fees.', 'They buy your stuff at 5 cents on the dollar and sell it back at 3 dollars.', 'Payday loans, title loans and rent-to-own. All at the same counter.'] },
    { name: 'Used Car Lot', kind: 'carlot', caps: ['Honest used cars with real warranties.', 'Every car is "certified." Nobody knows by whom.', 'Odometers mysteriously all read 40,000 miles.', 'Lease a 2004 sedan for $499 a month. Seats sold separately.'] },
  ] },
  { name: 'Old West End', landmarks: [
    { name: 'Gillespie Tower', kind: 'tower', caps: ['Well-kept apartments with a friendly super.', 'New management company. The super was laid off.', 'Elevator out of order. Rent raised for the new elevator fund.', 'Every unit is an Airbnb now. Check-out is at 8 a.m.'] },
    { name: 'Historic House', kind: 'victorian', caps: ['A lovingly restored Victorian on the house tour.', 'Sold to an LLC. The house tour now costs $40.', 'Carved into six apartments. The ballroom is a bedroom.', 'Vinyl siding over everything. Historic charm sold for parts.'] },
    { name: 'Neighborhood Church', kind: 'church', caps: ['A warm congregation and a great potluck.', 'Bought by a developer. Services moved to the parking lot.', 'Converted to a "spiritual co-working space."', 'Now a vape lounge called Holy Smokes.'] },
  ] },
  { name: 'McGalliard Strip', landmarks: [
    { name: 'Old Mall Lot', kind: 'malllot', caps: ['A great food truck park with string lights.', 'Food trucks now pay $900 a month for a parking spot.', 'Half the trucks left. The porta-potty stayed.', 'Paved, fenced and rented out as overflow parking. $20 a day.'] },
    { name: 'Royal Pizza', kind: 'pizza', caps: ['Square slices, as nature intended.', 'Bought by a franchise group. The slices got smaller. Still square, at least.', 'Cheese replaced with "dairy-adjacent topping."', 'Online ordering only. Service fee, app fee, fee fee.'] },
    { name: 'Arkansas Roadhouse', kind: 'roadhouse', caps: ['Fresh rolls, honey butter and a line out the door.', 'Rolls now limited to one per guest.', 'Honey butter costs extra. So does the butter.', 'Steaks are now plant-based, lab-grown, and $68.'] },
  ] },
  { name: 'University Campus', landmarks: [
    { name: 'Benny', kind: 'benny', caps: ['Polished and proud on the campus green.', 'Now sponsored by an energy drink.', 'Covered in QR codes for a parking app.', 'Wrapped in a vinyl ad for a sports betting site.'] },
    { name: 'Bell Tower', kind: 'belltower', caps: ['Plays the fight song every hour.', 'Now plays a jingle for a student loan company.', 'Bells removed and sold for scrap. Speaker installed.', 'Converted to a luxury student apartment. $3,000 a month. No windows.'] },
    { name: 'The Arena', kind: 'arena', caps: ['Sold out every game. Tickets are cheap.', 'Naming rights sold to a mattress company.', 'Concessions now cost more than the tickets.', 'Dynamic pricing. A bottle of water is $19 during close games.'] },
  ] },
  { name: 'Cultural Center', landmarks: [
    { name: 'Cultural Center', kind: 'museum', caps: ['Free admission and great field trips.', 'Admission is now $25. Field trips are now "experiences."', 'Half the exhibits replaced with a gift shop.', 'Now an immersive selfie museum. The art is projected. The prices are real.'] },
    { name: 'The Mansions', kind: 'mansions', caps: ['Historic mansions kept in beautiful shape.', 'Bought by an investment trust.', 'Each mansion split into 14 studio apartments.', 'Event venue rental only. Weddings start at $40,000.'] },
    { name: 'Appeal to the Great Spirit', kind: 'statue', caps: ['A beloved statue in a peaceful park.', 'Park renamed for a corporate sponsor.', 'Paid parking installed around the statue. $6 an hour.', 'Fenced off. Viewing available with a premium pass.'] },
  ] },
  { name: 'Downtown', landmarks: [
    { name: 'City Hall', kind: 'cityhall', caps: ['Open, friendly and actually helpful.', 'Services outsourced to a contractor.', 'Every permit now has an expedite fee.', 'Sold to a private company and leased back to the city. Rent is due.'] },
    { name: 'Cornerstone', kind: 'cornerstone', caps: ['A grand old building full of local events.', 'Bought by a holding company in another state.', 'Wedding venue with a mandatory $9,000 package.', 'Now a crypto mining operation. The tower hums.'] },
    { name: 'Civic Theatre', kind: 'theatre', caps: ['Community shows every weekend.', 'Tickets moved to a resale site. Fees included. Fees on the fees.', 'Shows replaced by a tribute band to a tribute band.', 'Now a megachurch on Sundays and a payday lender on weekdays.'] },
  ] },
];
const GO_COSTS = [150, 300, 500]; // per landmark level, before the chapter multiplier

// Extra rival lines for GO mode.
TAUNTS.sammy.idle = ['Nice little town you got. Be a shame if I bought it.', "I'm watching your properties. Closely."];
TAUNTS.bubba.idle = ["Hey bud, how's it goin'? I'm comin' for your lot.", 'Hoo-wee, look at you fixin\' stuff up!'];
TAUNTS.dan.idle = ['Every permit you file crosses my desk.', 'Build all you like. I own the paperwork.'];
TAUNTS.brenda.idle = ["Oh, that's cute, hon. Is that a landmark?", 'Call your aunt once in a while.'];
LINES.claim = ['You claimed {name}!', '{name} is yours now. Raise the rent.'];
LINES.payout = ['{name} pays you ${amt}.', 'Tenants on {name} pay up: ${amt}.'];
