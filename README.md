# BriefReady

**Paste a messy client message. Get a clear brief where every line points back to the client's own words.**

![BriefReady showing which parts of a client message are clear, unclear and missing](docs/img/check.jpg)

## Try it in one minute

1. Open the site and press **See a real example**.
2. Point at any line. A thread shows the client's words behind it.
3. Press **Settle open points**. Each question shows what your answer will change.
4. Press **Let the client answer**, make a link, and open it as the client. Try it in Hindi.
5. Go back. The answers are already in the brief. Copy it, print it or download it for Word.

## What is different

Questions are not in a random list. They are ordered by how many hours you would redo if you guessed wrong, and by how many jobs are stuck until you know. The hours are our own starting estimates, and you can change each one.

| Ask | Client link | Brief |
|---|---|---|
| ![One question with ready answers](docs/img/ask.jpg) | ![The client page in Hindi](docs/img/client.jpg) | ![The finished brief](docs/img/brief.jpg) |

## Run it

You need Node 20 or newer. There is nothing to install.

```
python dev_server.py     # or: npm start
npm test
```

## Put it on Vercel

Import the repository and press Deploy. Everything works without any keys: the client link carries the questions and answers inside itself.

Two optional upgrades, both set on the server only (see `.env.example`):

- **Upstash Redis** (Vercel, Storage): short client links, and answers appear by themselves.
- **Groq or Gemini key**: a second reader for unusual wording. Its suggestion is dropped unless the exact words and numbers are in the message. Phone numbers and emails are hidden before anything is sent.

## How it is built

```mermaid
flowchart LR
  M[Client message] --> R[Reading rules<br>14 decisions, exact quotes]
  R --> C[Clear, unclear, missing]
  C --> Q[Questions, costliest guess first]
  Q --> Y[You answer]
  Q --> L[Client answers on a link]
  Y --> B[Brief with proof]
  L --> B
```

| Path | What it does |
|---|---|
| `public/js/engine.js` | Reads the message. Rules only, no network |
| `public/js/flow.js` | Question order, ready answers, what each open point blocks |
| `public/js/app.js`, `reply.js` | The tool and the client page |
| `api/index.js` | Saved links, answers, optional AI reader |
| `test/run.test.js` | 13 checks for the rules, the links and the server |
| `pdf/` | The Round 1 PDF and the script that makes it |

## What it cannot do yet

- The reader was tested on 148 messages we wrote ourselves. Real messages will be harder.
- Translations on the client link need a check by native speakers.
- There is no sign-off by code, no change tracking and no pricing. These are planned for Rounds 2 and 3.

## Credits

Fonts: Bricolage Grotesque, Figtree and Mukta (SIL Open Font License). The reading rules started in our earlier BriefReady project. We used Claude, an AI assistant, to help write code and text.

Made by Aaradhya Jain and Aaditya Kore, team Table For Two.
