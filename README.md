# Slumopoly

A Purple Hippo Arcade game. More games at the [Purple Hippo Arcade](https://andyshearsphd.github.io/Arcade/).

Buy low. Neglect high. The slumlord property game: buy up the main streets of town, cram tenants into rentals and apartment buildings, skip every repair, and squeeze the city dry until everyone else goes broke. The town pays for all of it. Your host is the purple hippo.

**Play it:** [andyshearsphd.github.io/Slumopoly](https://andyshearsphd.github.io/Slumopoly/). It's built for phones in portrait, and also runs in any modern desktop browser.

**Work in progress:** the jokes, layout and balance are still changing.

![Title screen](screenshots/title.png)

## How it works

- You play against 2 to 4 rivals: Sammy Slumlord, Big Bubba, Devil Dan and Aunt Brenda. Everyone starts with $1,500, and your rivals trash-talk you the whole way.
- Roll, move, and buy the streets, parks and cultural amenities you land on. Land on someone else's and you pay rent.
- Own a whole color group to double its rent and start building. Rentals go up evenly across the group, and four rentals become an apartment building.
- Parks charge more the more of them you own. University Campus and the Cultural Center charge 4 times the dice, or 10 times if you own both.
- Blessing Box and Scratch-Off cards are local jokes that help or hurt. Scratch-Off cards come on real tickets you scratch with your finger.
- Pass on a property and it goes to a live auction. Everyone bids, you included.
- Every park you own deals you a slumlord move card each time you pass GO: Call the Code Inspector, Poach Their Tenants, Bribe the Inspector, Raise the Rent, Shut Off Their Water, Dump a Couch, Skip Repairs and Fake Eviction Notice.
- Potholes and dumped couches sit on the board and cost whoever lands on them.
- Every other round from round 3, a random local event shakes things up: Campus Move-In Week, Train at the Crossing, Black Friday, Pothole Season, Polar Vortex, County Fair Week, Tax Refund Season or Water Main Break.
- Land on a street and you get a postcard of it with a joke about the place.
- Taxes, card bills and jail bail go into the Free Parking pot. Land on Free Parking to win it.
- Short on cash? Sell rentals back at half price or mortgage property. If you still can't pay, you're bankrupt.
- Make deals with your rivals from the Trade button, and expect them to make offers of their own.
- Your game saves at the end of every turn, so you can pick it back up later.

## Game modes

Pick **Traditional** or **GO** on the title screen. Each mode keeps its own saved game.

### Traditional

The board game rules against 2 to 4 rivals.

- **Classic:** play until you're the last landlord standing, or until you go broke.
- **Short:** the game ends at the first bankruptcy or after 20 rounds, and the richest net worth wins.

### GO

A relaxed, roll-as-much-as-you-like mode. You can't lose.

- Land on a street, park or amenity once to claim it. Every time you land there after that, it pays you. Claim a whole color set for a bonus and double pay.
- Each chapter has three nice landmarks, and your job is to enshittify them. Spend cash to push each one from Untouched to Under New Management, Cutting Corners and Fully Enshittified. Every level pays you more on every roll. Ruin all three to unlock the next chapter. A rival's Code Inspector forces repairs and undoes a level.
- Eight chapters: Shedtown, Industry, Southside, Old West End, McGalliard Strip, University Campus, Cultural Center and Downtown. The board resets each chapter, and everything pays (and costs) more as you go.
- Your rivals play the same game on their own side of town. Every time you roll, each rival rolls too: they claim streets on their own copy of the board, collect rent, pay taxes and card bills, and ruin their own copy of the landmarks. Nobody competes for streets. Tap a rival's chip to see their side of town.
- Rivals also drop in to trash-talk you and play slumlord moves on you. Landing on a park gives you a move card to hit back.
- The Free Parking pot is shared. Everyone's taxes, card bills, bail and fines go in, it carries over between chapters, and whoever lands on Free Parking first, you or a rival, scoops it.
- Potholes, couches, taxes, jail, both card decks and the local events all carry over from Traditional.

Rival speed can be set to Normal, Fast or Turbo from the title screen, the menu, or the button shown during rival turns.

## Players

Each player is shown in a color-blind-friendly color with a matching shape: you are blue with a circle, then orange triangle, green square, pink diamond and vermillion star. Tokens are painted in their player's color, and the shapes also mark owned spaces on the board.

## Controls

**Phone:** plays in portrait and fills the screen. Tap ROLL, BUY, END TURN and the other big buttons. Tap any space on the board to see its deed, and tap a player at the top to see what they own. Tap the hippo's speech bubble to skip ahead. On iPhone, use Share > Add to Home Screen for a true full-screen app with an icon (Android Chrome can do the same from the menu).

**Keyboard:** Enter or Space presses the main button, Esc closes a panel, and M turns the sound on or off.

## The board

| Group | Streets |
|---|---|
| Brown | Hoyt Ave, Madison St |
| Light Blue | Willard St, Macedonia Ave, Memorial Dr |
| Pink | Hackley St, Kilgore Ave, Broadway Ave |
| Orange | Dicks St, Granville Ave, Washington St |
| Red | Jackson St, Main St, Walnut St |
| Yellow | Tillotson Ave, Bethel Ave, White River Blvd |
| Green | Riverside Ave, Burlington Dr, University Ave |
| Dark Blue | Wheeling Ave, McGalliard Rd |

- **Parks:** McCulloch Park, Heekin Park, Westside Park and Prairie Creek Reservoir
- **Cultural amenities:** University Campus and Cultural Center
- **Taxes:** Sewer Bill ($200) and Payday Loan Fee ($100)
- **Tokens:** Ball canning jar, cardinal, shopping cart, basketball, pizza box, pickup truck, corn cob and freight train

## Screenshots

| | |
|---|---|
| ![Mid-game board](screenshots/board.png) | ![Buying a street](screenshots/buy.png) |
| Mid-game in Traditional | Buying Washington St |
| ![A Blessing Box card](screenshots/card.png) | ![A rival's trade offer](screenshots/offer.png) |
| A Blessing Box card | Sammy Slumlord wants to make a deal |
| ![An auction](screenshots/auction.png) | ![Slumlord move cards](screenshots/moves.png) |
| A live auction | Your slumlord move cards |
| ![A local event](screenshots/event.png) | ![GO mode board](screenshots/go-board.png) |
| Black Friday hits McGalliard | GO mode: Chapter 1, Shedtown |
| ![GO build panel](screenshots/go-build.png) | ![A rival's side of town](screenshots/go-rival.png) |
| Ruining Shedtown's landmarks | Checking on Sammy's side of town |
| ![GO chapter unlocked](screenshots/go-chapter.png) | |
| On to Chapter 2 | |

## House rules

- Free Parking pays out a pot. Taxes, card bills and jail bail go into the pot in the middle of the board instead of to the bank, and whoever lands on Free Parking wins all of it.
- Properties in a group that has rentals on it can't be traded.

## Notes

Plain HTML, CSS and JavaScript with no dependencies or build step. All of the art is drawn in code.

- `index.html`: page layout
- `css/style.css`: styles and animations
- `js/data.js`: the board, cards, tokens, street postcards, move cards, events, rival trash talk and the hippo's lines (edit jokes here)
- `js/art.js`: the hippo and his moods, rival portraits, tokens, street scenes and icons
- `js/engine.js`: game rules and the rival AI
- `js/go.js`: GO mode (claiming, payouts, landmarks, chapters, rival shadow games and attacks)
- `js/ui.js`: board, camera, dice, panels and the title screen
- `js/audio.js`: sound effects

To run a fast test game with every seat played by the computer, open `index.html?auto`. For a GO mode test bot, open `index.html?auto=go`.

Slumopoly is a fan-made parody and is not affiliated with any board game publisher. Street names are used for fun, and the rival slumlords are fictional.
