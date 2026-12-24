# Tuna Time (TimeFlow)

https://github.com/user-attachments/assets/173c2787-7a2c-4c5d-b56a-5de431cc4939

[Watch the 8 second promo](promo/promo.mp4)

A personal time-tracking web app. Start a timer for a task, tag it, and see where your time goes. Entries are stored in your browser (localStorage), so there is no account and no server.

## Screenshots

![Tuna Time showing the timer, a time summary and top tasks from fictional entries](./time-tracker.png)

Example time entries, stored only in the browser.

## Features

- Timer with start, pause and stop, named per task
- Tags on each entry
- Running log of entries with edit and delete
- Summary stats: total time, today, this week, top tasks and top tags

## Tech stack

- Vite, React, TypeScript
- shadcn-ui and Tailwind CSS
- Built with [Lovable](https://lovable.dev/projects/5b07d480-ecdf-455f-9f40-3a47d643ddac)

## Run locally

Requires Node.js and npm.

```sh
npm i
npm run dev
```

## Tests

Run `npm test` for the timer and browser storage tests. GitHub Actions runs the tests and builds the app on pull requests and pushes to `main`.

## Build

```sh
npm run build
```


## Code architecture

```mermaid
flowchart TD
    Router["React Router: landing and /app"] --> Page["Index: tracking screen"]
    Page --> Timer["TimeTracker: start and stop"]
    Timer --> Local["Entries in browser localStorage"]
    Local --> Log["TimeLog: recorded entries"]
    Local --> Summary["TimeSummary: totals"]
```

## Local setup

```mermaid
flowchart TD
    Repo["Clone with Node.js and npm installed"] --> Install["npm install"]
    Install --> Dev["npm run dev"]
    Dev --> Open["Open the app and add a test time entry"]
    Install --> Build["Optional: npm run build"]
```
