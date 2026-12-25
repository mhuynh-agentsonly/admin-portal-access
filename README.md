# Admin Users prototype

A clickable prototype of who can open the Agents Only Admin Portal and what they can do in it. All people are made up. Nothing is sent or saved outside your browser.

Open `index.html` for a list of every flow.

Every flow opens in `compare.html`. Its top bar opens each topic, and **Hide bar** leaves only the product on screen.

To open it on your computer, run `python3 serve.py`, then go to http://localhost:4174/compare.html. There, the top bar also compares the new design with today's page. Today's page isn't in this repo.

- **Design notes** (bottom right) shows the rules and assumptions for the current screen.
- **Prototype** (bottom right) lets you sign in as another role, go back to the list of flows or start over. These buttons aren’t part of the design.
- For email codes, any 6 digits work. Enter 000000 to see the error.
- The other pages show what people with Edit and with View only see. The **Edit / View only** button at the bottom right switches between them. Tabs, searches, fields and switches work, but most other buttons don’t.
- The new design works from 900 pixels wide.

Plain HTML, CSS and JavaScript, with no build step. The other pages are in `assets/pages.js`. The flow list is in `assets/flows.js`, and the notes are in `assets/notes.js`.
