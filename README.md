# Slumopoly

The Muncie, Indiana property game. Buy up Muncie's main streets, put up rentals and apartment buildings, and squeeze rent out of everyone else until they go broke. Your host is the purple hippo.

**Play it:** open `index.html` in any modern browser, or use the GitHub Pages link for this repository.

![Title screen](screenshots/title.png)

## How it works

- You play against 2 to 4 CPU landlords. Everyone starts with $1,500.
- Roll, move, and buy the streets, parks and cultural amenities you land on. Land on someone else's and you pay rent.
- Own a whole color group to double its rent and start building. Rentals go up evenly across the group, and four rentals become an apartment building.
- Parks charge more the more of them you own. Ball State University and Minnetrista charge 4 times the dice, or 10 times if you own both.
- Blessing Box and Scratch-Off cards are Muncie jokes that help or hurt.
- Taxes, card bills and jail bail go into the Free Parking pot. Land on Free Parking to win it.
- Short on cash? Sell rentals back at half price or mortgage property. If you still can't pay, you're bankrupt.
- Make deals with the CPUs from the Trade button, and expect them to make offers of their own.
- Your game saves at the end of every turn, so you can pick it back up later.

## Game modes

- **Classic:** play until you're the last landlord standing, or until you go broke.
- **Short:** the game ends at the first bankruptcy or after 20 rounds, and the richest net worth wins.

CPU speed can be set to Normal, Fast or Turbo from the title screen, the menu, or the button shown during CPU turns.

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
- **Cultural amenities:** Ball State University and Minnetrista
- **Taxes:** Sewer Bill ($200) and Payday Loan Fee ($100)
- **Tokens:** Ball canning jar, cardinal, shopping cart, basketball, pizza box, pickup truck, corn cob and freight train

## Screenshots

| | |
|---|---|
| ![Mid-game board](screenshots/board.png) | ![Buying a street](screenshots/buy.png) |
| The camera follows your token around the board | Buying Broadway Ave |
| ![A Blessing Box card](screenshots/card.png) | ![A CPU trade offer](screenshots/offer.png) |
| A Blessing Box card | A CPU landlord wants to make a deal |

## House rules

- There are no auctions. If you pass on a property, it stays with the bank.
- Free Parking pays out a pot. Taxes, card bills and jail bail go into the pot in the middle of the board instead of to the bank, and whoever lands on Free Parking wins all of it.
- Properties in a group that has rentals on it can't be traded.

## Notes

Plain HTML, CSS and JavaScript with no dependencies or build step. All of the art is drawn in code.

- `index.html`: page layout
- `css/style.css`: styles and animations
- `js/data.js`: the board, cards, tokens and the hippo's lines (edit card jokes here)
- `js/art.js`: the hippo, tokens and icons
- `js/engine.js`: game rules and the CPU players
- `js/ui.js`: board, camera, dice, panels and the title screen
- `js/audio.js`: sound effects

To run a fast all-CPU test game, open `index.html?auto`.

Slumopoly is a fan-made parody and is not affiliated with any board game publisher. Muncie streets and landmarks are used for fun, and the CPU landlords are fictional.
