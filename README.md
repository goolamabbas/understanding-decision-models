# Understanding Decision Models

[Read the Living Guide](https://goolamabbas.github.io/understanding-decision-models/)

A customer writes, “It still hasn’t arrived.” Change the promised delivery day and see which answer you can check against a calendar and which one you’d have to ask the customer about.

Explore how a support team decides which messages to review, what a listener might miss when a recording becomes a podcast, and how an app can find the words behind a reminder. You can inspect the recorded requests and responses as you go.

The examples replay saved results. You don’t need an account or API key. Prices and model responses reflect the experiments at the time they were run.

## Run locally

From the repository directory, run the following command with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [the local guide](http://127.0.0.1:8000/). Stop the server with Control-C.

## How the guide works

The static site lives in `docs/` and needs no build step.

- `index.html` contains the text, examples, illustrations, credits and source links.
- `guide.js` and `guide.css` control the interactions and presentation.
- `records.js` and `recordings.js` contain recorded data. Check changes against the underlying calls.
- `00` and `01` are the video and poster pairs. Only `01` shows registration instructions. Both clips share the same speech and English captions in `invitation.en.vtt`.

Keep asset paths relative. Check playback, captions, selection changes and the evidence displayed alongside each result at phone and desktop widths.

## Licence and credits

The [MIT licence](LICENSE) covers the software that runs the guide, including the HTML structure, CSS and JavaScript logic. It excludes the editorial content, illustrations, recorded data, captions and media, including material embedded in code.

The guide selects and regroups examples from [Banking77 by PolyAI](https://huggingface.co/datasets/PolyAI/banking77) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), with typography adjusted. The invitation recordings use speech generated with Fish Audio Drama 3.
