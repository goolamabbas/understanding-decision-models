# Understanding Decision Models

A practical survey of decision models. Start with a bank customer waiting for a card. Change the promised delivery day, inspect the request and response, then explore how the criteria and the app’s rules change which messages get reviewed.

## Run locally

From this directory, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` and open [the guide](http://127.0.0.1:8000/). Stop the server with Control-C.

The static site is in `docs/`. It needs no build step, accounts or model keys. The controls replay saved answers. The dates and prices describe the experiments when they were run.

- `index.html` contains the text, examples, credits and source links.
- `guide.js` and `guide.css` control the interactions and presentation.
- `records.js` and `recordings.js` contain recorded data. Check changes against the underlying calls.
- `00` and `01` are the two video and poster pairs. Only the second slide includes registration instructions.

Keep asset paths relative. Check the site at phone and desktop widths, including playback, selection changes and the evidence displayed alongside each result.
