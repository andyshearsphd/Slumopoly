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
      { text: "Kept the tenants' security deposits. All of them. Advance to GO, collect $200.", a: 'advance', to: 0 },
      { text: "Charged a move-out cleaning fee for a unit you never cleaned. Collect $200.", a: 'collect', amt: 200 },
      { text: "A tenant got a lawyer. Pay $50 in legal fees and act surprised.", a: 'pay', amt: 50 },
      { text: "Sold the appliances out of a unit you advertise as fully furnished. Collect $50.", a: 'collect', amt: 50 },
      { text: "Your cousin on the zoning board owes you one. Get Out of Jail Free.", a: 'gojf' },
      { text: "Caught emptying the Blessing Box to cover your boat payment. Go to Jail.", a: 'jail' },
      { text: "Took the Christmas basket the church left for your tenants. Collect $100.", a: 'collect', amt: 100 },
      { text: "Late fee on a rent payment that was one minute late. Collect $20.", a: 'collect', amt: 20 },
      { text: "It's your birthday. Every player owes you $10, or else.", a: 'birthday', amt: 10 },
      { text: "Charged a pet fee for a goldfish. Collect $100.", a: 'collect', amt: 100 },
      { text: "ER visit after you rewired a unit yourself to save money. Pay $100.", a: 'pay', amt: 100 },
      { text: "Fined for the dumpster that has been on fire since spring. Pay $50.", a: 'pay', amt: 50 },
      { text: "Charged a tenant $25 to process their rent check. Collect $25.", a: 'collect', amt: 25 },
      { text: "The city made you actually fix things. Pay $40 per rental, $115 per apartment building.", a: 'repairs', house: 40, hotel: 115 },
      { text: "Second place for Landlord of the Year. There were two entries. Collect $10.", a: 'collect', amt: 10 },
      { text: "Inherited Grandpa's rentals and every deposit he never returned. Collect $100.", a: 'collect', amt: 100 },
      { text: "A tenant paid on time, so you raised their rent. Collect $50.", a: 'collect', amt: 50 },
      { text: "Got a small business relief grant. You are not a small business. Collect $75.", a: 'collect', amt: 75 },
      { text: "Charged a tenant for laundry room access. There is no laundry room. Collect $40.", a: 'collect', amt: 40 },
      { text: "Your property manager quit. Pay $50 to hire his nephew.", a: 'pay', amt: 50 },
      { text: "Annual community fee. Every player pays you $15. Nobody knows what it's for.", a: 'birthday', amt: 15 },
      { text: "Somebody left Slumlording for Dummies in the Blessing Box. Take a slumlord move card.", a: 'move' },
      { text: "Showing a unit on Jackson St with the mold painted over. Advance to Jackson St.", a: 'advance', to: 21 },
      { text: "Housing court date. Pay $60 to reschedule it again.", a: 'pay', amt: 60 },
    ],
  },
  so: {
    name: 'Scratch-Off',
    cards: [
      { text: "Black Friday. Time to raise rents on the strip. Advance to McGalliard Rd.", a: 'advance', to: 39 },
      { text: "Winner! Spend it on anything but repairs. Advance to GO, collect $200.", a: 'advance', to: 0 },
      { text: "City council vote on a tax break you wrote yourself. Advance to Walnut St.", a: 'advance', to: 24 },
      { text: "Showing a cozy basement unit. Cozy means no windows. Advance to Hackley St.", a: 'advance', to: 11 },
      { text: "Pricing out a park to pave for parking. Advance to the nearest park. If someone owns it, pay double rent.", a: 'nearest', kind: 'park' },
      { text: "Scouting a park to redevelop into luxury condos. Advance to the nearest park. If someone owns it, pay double rent.", a: 'nearest', kind: 'park' },
      { text: "Lobbying trip! Advance to the nearest cultural amenity. If someone owns it, roll the dice and pay 10 times the roll.", a: 'nearest', kind: 'amenity' },
      { text: "Two out of three matched. Tax free, if nobody asks. Collect $50.", a: 'collect', amt: 50 },
      { text: "The judge is your golf buddy. Get Out of Jail Free.", a: 'gojf' },
      { text: "A tenant chased you off the porch with a broken radiator. Go back 3 spaces.", a: 'back', n: 3 },
      { text: "Caught renting out storage units as apartments. Go to Jail.", a: 'jail' },
      { text: "Tenants called the news about the space heaters. Pay $25 per rental and $100 per apartment building to make the story go away.", a: 'repairs', house: 25, hotel: 100 },
      { text: "Speeding on Tillotson to dodge a tenant. Pay $15.", a: 'pay', amt: 15 },
      { text: "Stroll to McCulloch Park and price out the playground for condos.", a: 'advance', to: 5 },
      { text: "Elected neighborhood association president. Pay each player $50 in consulting fees.", a: 'payeach', amt: 50 },
      { text: "The landlord repair grant came through. You bought a jet ski. Collect $150.", a: 'collect', amt: 150 },
      { text: "Matched three hippos! Collect $100 and celebrate with a rent hike.", a: 'collect', amt: 100 },
      { text: "Won $2 on a $5 ticket. Pay $3, then pass the loss on to your tenants.", a: 'pay', amt: 3 },
      { text: "Cashing in at the gas station on Madison St. Advance to Madison St.", a: 'advance', to: 3 },
      { text: "Bought twenty tickets with the repair fund. Pay $100.", a: 'pay', amt: 100 },
      { text: "Won the second-chance drawing. Your tenants never get a second chance. Collect $75.", a: 'collect', amt: 75 },
      { text: "The lottery commission found your tenant appreciation raffle. Go to Jail.", a: 'jail' },
      { text: "Slumlord bonus! Take a slumlord move card.", a: 'move' },
      { text: "Scratched it at a red light on McGalliard and rear-ended a tenant. Pay $50.", a: 'pay', amt: 50 },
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
  welcome: ["Welcome to Slumopoly! I'm your host. Let's squeeze this town for every penny it has."],
  yourTurn: ["Your roll, landlord. Somebody out there still has money.", "Roll. Rent is due somewhere.", "You're up. Go ruin someone's week.", "Roll it. Repairs can wait. Forever.", "Let's see what the dice have for you."],
  doubles: ["Doubles! Roll again. Greed is good.", "Doubles! Go again. More doors to knock on."],
  go: ["Passed GO. Collect $200 you did nothing to earn.", "Payday! $200, and not one cent goes to repairs."],
  buyAsk: ["{name} is up for grabs. ${price}. Think of the late fees.", "{name}. ${price}. The tenants come with it."],
  bought: ["Congratulations, you're somebody's landlord now. Lucky them.", "Another one for the portfolio. Raise the rent tonight.", "Sold! Keys are under the mat. The mat costs extra."],
  cpuBought: ["{who} bought {name}. Pray for the tenants.", "{who} snapped up {name}. Rent goes up at midnight."],
  passed: ["Passing on {name}. Not enough tenants to squeeze.", "Nobody wants {name}? Must have rent control."],
  rent: ["{who} pays ${amt} rent to {to}. Plus fees.", "Rent day! {who} hands {to} ${amt}. The roof still leaks."],
  own: ["Your own property. Look at all that deferred maintenance.", "Home sweet investment."],
  jail: ["Off to the Delaware County Jail! Finally, consequences.", "Busted! Turns out some of that was illegal.", "Jail time. Weirdly, nobody here owes you rent."],
  jailOut: ["Out on bail. Back to the grind. The tenants' grind.", "Free! Your lawyer is very expensive."],
  jailStay: ["No doubles. Still in jail. Your tenants are thrilled.", "Still locked up. For once nobody is calling you about the heat."],
  visit: ["Just visiting the jail. Waving at your property manager."],
  free: ["Free Parking, but the pot is empty. Like your promises to fix the furnace.", "Free Parking. The pot is empty. Go charge somebody a fee."],
  sewer: ["Sewer Bill! Pay $200. Pass it to the tenants as a utility fee."],
  payday: ["Payday Loan Fee. Pay $100. Now you know how your tenants feel."],
  dicks: ["Heh. Dicks Street. You fit right in.", "Dicks Street. Every landlord feels at home here."],
  monopoly: ["{who} owns the whole {group} group! Tenants, start packing."],
  build: ["A rental goes up on {name}. Built to code? Define code.", "New rental on {name}. Drywall optional."],
  hotel: ["An apartment building on {name}! 40 units, one working washer."],
  bankrupt: ["{who} is broke. Evicted from the game! Now you know how it feels."],
  cpuTurn: ["{who}'s turn.", "{who} is rolling."],
  trade: ["{who} wants to make a deal. Hide your wallet."],
  tradeYes: ["{who} accepts! Two slumlords shake hands. A neighborhood weeps."],
  tradeNo: ["{who} says no way.", "{who} would rather squeeze somebody else."],
  mortgage: ["Mortgaged. The bank owns it now, technically."],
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
  1: { art: 'shack', cap: "Charming starter home. Charming means the furnace works sometimes." },
  3: { art: 'pawn', cap: "Pawn shops, used car lots and your rentals. Everybody here is getting squeezed." },
  6: { art: 'cottage', cap: "Quiet street. The tenants stopped calling about the leak." },
  8: { art: 'cottage', cap: "Great bones. You will never fix the rest." },
  9: { art: 'cottage', cap: "A fresh coat of paint over the mold. Listed as updated." },
  11: { art: 'bungalow', cap: "Comes furnished, with a couch on the porch and a raccoon in the couch." },
  13: { art: 'bungalow', cap: "Close to everything, including the code violations." },
  14: { art: 'bungalow', cap: "Not THAT Broadway. The only show here is the eviction." },
  16: { art: 'oldhouse', cap: "Heh. Dicks Street. Every landlord's home turf." },
  18: { art: 'oldhouse', cap: "Mature trees. One is growing through the roof. Rent stays the same." },
  19: { art: 'oldhouse', cap: "Historic charm. Historic plumbing. Modern rent." },
  21: { art: 'downtown', cap: "Downtown adjacent. Charge downtown prices." },
  23: { art: 'downtown', cap: "Main Street. Every empty storefront is somebody's tax write-off." },
  24: { art: 'downtown', cap: "The heart of downtown, kept alive on tax breaks." },
  26: { art: 'riverhouse', cap: "Speed trap with a view. Charge extra for the view." },
  27: { art: 'riverhouse', cap: "Close to campus. Pack six students into a two-bedroom." },
  29: { art: 'riverhouse', cap: "River views! Also flood views. Flood insurance is the tenant's problem." },
  31: { art: 'campus', cap: "Student rental heaven. No security deposit ever comes back." },
  32: { art: 'campus', cap: "Lawns this nice cost money. The tenants mow them for a rent credit." },
  34: { art: 'village', cap: "The Village. Rent by the bedroom, not the apartment." },
  37: { art: 'mansion', cap: "Fancy. The landlords here charge for the sidewalks." },
  39: { art: 'strip', cap: "Every chain restaurant known to man, all paying rent to the same three guys." },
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
  bsu: { name: 'Campus Move-In Week', text: "The students are back and desperate for housing! University Ave, Riverside Ave and University Campus pay triple rent this round." },
  train: { name: 'Train at the Crossing', text: "A freight train is blocking everything. The overpass money went to a stadium. Every move is cut in half this round." },
  friday: { name: 'Black Friday', text: "Shoppers everywhere! McGalliard Rd and Wheeling Ave pay double rent this round." },
  potholes: { name: 'Pothole Season', text: "The road budget became a landlord tax break. Five new potholes just opened up." },
  vortex: { name: 'Polar Vortex', text: "Polar Vortex! Turns out you have to heat the buildings. Everyone pays $25 per rental and $100 per apartment building, or $20 if they own none." },
  fair: { name: 'County Fair Week', text: "Fair week! Passing GO pays $300 this round. Jack up the parking." },
  refund: { name: 'Tax Refund Season', text: "Refunds hit! Everybody collects $100. Your tenants' refunds already went to back rent." },
  water: { name: 'Water Main Break', text: "A water main burst on {street}. Years of skipped maintenance finally paid off. It pays no rent for two rounds." },
};
const EVENT_IDS = Object.keys(EVENTS);

// Trash talk. Keys: buy, rentIn (you pay them), rentOut (they pay you), youJail, attack (they hit you),
// hit (you hit them), set (they complete a group), auction (they win one), blocked, win.
const TAUNTS = {
  sammy: {
    buy: ["Mine now. New locks, new fees, same broken heater.", "Another fine addition to the Slumlord portfolio."],
    rentIn: ["Pleasure doing business. The business is you.", "That's what we in the industry call cash flow. Yours, flowing to me."],
    rentOut: ["This is robbery. Only I get to do that.", "I want a receipt. And your security deposit."],
    youJail: ["Jail? Don't worry, I'll manage your properties. Into the ground."],
    attack: ["Nothing personal. Just business. Okay, a little personal.", "Read the fine print. I wrote it."],
    hit: ["You'll be hearing from my attorney. He's also my brother-in-law.", "Cute. I evict people for less."],
    set: ["Whole set. Rent goes up for the whole block."],
    auction: ["Sold, to the man who has never fixed a thing."],
    blocked: ["Bribes? Amateur. I respect it."],
    win: ["This whole town belongs to Sammy Slumlord. Rent is due on the first."],
  },
  bubba: {
    buy: ["Hoo-wee! I'm a landowner now! First thing, I'm takin' the doors off.", "Gonna park my truck right on the lawn and charge the tenants for the view."],
    rentIn: ["Much obliged, bud. That pays for the lift kit.", "Thank ya kindly. That's my bass boat payment."],
    rentOut: ["Aw, come on now. I got a boat to pay for.", "Man, that was my tenants' heat money. Now it's yours."],
    youJail: ["Want me to watch your rentals? I'll rent 'em out twice."],
    attack: ["Sorry bud, gotta do what I gotta do. And what I gotta do is take your money.", "Hee hee. Got ya."],
    hit: ["Well, that ain't neighborly.", "Hey now! I only do that to tenants!"],
    set: ["Whole set! Bubba's raisin' rent on the whole street!"],
    auction: ["Bubba wins! Shoulda bid higher, bud."],
    blocked: ["Huh. That didn't work."],
    win: ["Bubba's buyin' the next round. With everybody's rent money."],
  },
  dan: {
    buy: ["Sign here. And here. And your soul, here.", "Another piece of my city. The zoning board will approve. I am the zoning board."],
    rentIn: ["Delicious.", "Your suffering is noted, invoiced and appreciated."],
    rentOut: ["This will not be forgotten.", "I will remember this at your permit hearing."],
    youJail: ["Welcome to my house. I'll lose the paperwork."],
    attack: ["City Hall regrets nothing.", "This is MY town. I sold it to myself."],
    hit: ["Bold. Foolish, but bold.", "You will regret that. I will make it a city ordinance."],
    set: ["The whole block bows to Devil Dan. And pays a monthly fee to do it."],
    auction: ["The house always wins. I am the house. I am also the bank."],
    blocked: ["Who approved that bribe? Find them. Promote them."],
    win: ["The whole town, mine at last. Rent is due forever."],
  },
  brenda: {
    buy: ["Well, I'm just going to take this one, hon. The tenants won't mind. They can't afford to.", "Isn't this cute? Mine. Rent's going up."],
    rentIn: ["Thank you, sweetie. I knew you were good for it.", "Bless your heart. And your wallet."],
    rentOut: ["Hmm. I thought family got a discount.", "Well. That was supposed to fix the roof. Oh, who am I kidding."],
    youJail: ["I'm not mad, I'm just disappointed. I'll take your rentals off your hands."],
    attack: ["It's for your own good, hon.", "Oops! Did I do that? I did that."],
    hit: ["I am telling your mother.", "Well, I never. Okay, I always."],
    set: ["All mine. Pass the potato salad and the eviction notices."],
    auction: ["Auntie wins! Better luck next time, dear."],
    blocked: ["Hmph."],
    win: ["Thanksgiving is at my place now. Rent is $40 a plate."],
  },
};

LINES.auctionStart = ["Nobody bought {name}. Auction time! Who wants to ruin it?", "{name} goes to auction! Bidding starts at greed."];
LINES.pothole = ["Pothole! The road money went to a landlord tax break. Pay $50.", "Ka-thunk! Pothole. Pay $50 to the pot."];
LINES.couch = ["Somebody dumped a couch here. Probably one of your evictions. Pay $75 to haul it off."];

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
TAUNTS.sammy.idle = ["Nice little town you got. Be a shame if I bought it and let it rot.", "I'm watching your properties. Closely. With a lowball offer."];
TAUNTS.bubba.idle = ["Hey bud, how's it goin'? I'm comin' for your lot.", "Hoo-wee, look at you ruinin' stuff! Teach me!"];
TAUNTS.dan.idle = ["Every permit you file crosses my desk. I am losing them.", "Ruin all you like. I own the paperwork."];
TAUNTS.brenda.idle = ["Oh, that's cute, hon. You call that a rent hike?", "Call your aunt once in a while. She has a property to unload."];
TAUNTS.sammy.potWin = ['Free money. My favorite kind.', 'That pot was paid for by tenants. Thanks, tenants.'];
TAUNTS.bubba.potWin = ["Hoo-wee! Jackpot! That's a new lift kit!", "Free Parking? Free money's more like it, bud."];
TAUNTS.dan.potWin = ['The pot was always mine. I just let you look at it.', 'Every fine you paid, delivered to my door.'];
TAUNTS.brenda.potWin = ['Ooh, look what Auntie found! Finders keepers, hon.', "I'll put this toward the potato salad. And a third rental."];
LINES.claim = ["You claimed {name}! Raise the rent.", "{name} is yours now. Fees start immediately."];
LINES.payout = ["{name} pays you ${amt}. None of it goes to repairs.", "Tenants on {name} pay up: ${amt}."];
