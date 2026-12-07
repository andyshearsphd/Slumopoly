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
  { type: 'amenity', name: 'Ball State University', short: 'Ball State', price: 150 },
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
  { type: 'amenity', name: 'Minnetrista', short: 'Minnetrista', price: 150 },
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
      { text: 'Muncie Central band fees. Pay $50.', a: 'pay', amt: 50 },
      { text: "Jumped a stranger's car in the Walmart lot. Collect $25.", a: 'collect', amt: 25 },
      { text: 'The city patched the potholes and sent you the bill. Pay $40 per rental, $115 per apartment building.', a: 'repairs', house: 40, hotel: 115 },
      { text: 'Second place in the county fair pie contest. Collect $10.', a: 'collect', amt: 10 },
      { text: "Inherited Grandpa's riding mower and sold it. Collect $100.", a: 'collect', amt: 100 },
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

const PLAYER_COLORS = ['#8e44ff', '#e8412f', '#1f8fe8', '#21b35a', '#f39c12'];

const CPU_PEOPLE = [
  { name: 'Landlord Larry', short: 'Larry', style: 'aggressive' },
  { name: 'Aunt Brenda', short: 'Brenda', style: 'cautious' },
  { name: 'Cousin Dwayne', short: 'Dwayne', style: 'balanced' },
  { name: 'Professor Patty', short: 'Patty', style: 'balanced' },
  { name: 'Big Gary', short: 'Gary', style: 'aggressive' },
  { name: 'Slumlord Sally', short: 'Sally', style: 'aggressive' },
  { name: 'Grandpa Earl', short: 'Earl', style: 'cautious' },
  { name: 'Tiffany from Yorktown', short: 'Tiffany', style: 'balanced' },
];

const LINES = {
  welcome: ["Welcome to Slumopoly! I'm your host. Let's get rich off Muncie rent."],
  yourTurn: ['Your roll, landlord.', 'Shake those dice.', "You're up.", "Let's see what Muncie has for you.", 'Roll it!'],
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
  free: ['Free Parking, but the pot is empty. In Muncie, parking is free anyway.', 'Free Parking. The pot is empty. Take a breather.'],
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
