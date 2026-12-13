# [robfin.no](https://www.robfin.no/)

I’m Robin Finnestad. I work in IT at the University of Agder and run servers at home. This repository contains the code for my personal site.

[Browse my projects](https://www.robfin.no/#projects) · [See the hardware I use](https://www.robfin.no/setup) · [Get in touch](mailto:kontakt@robfin.no)

## How the site works

Each page is an HTML file. Express serves the files in [public/](public/) and redirects old links like `/setup.html` to `/setup`. There’s no frontend build step.

The Discord status on the homepage is live. When you open the page, [index.js](index.js) sends the last known status over Socket.IO. [presence.js](public/presence.js) then listens for changes. If I set a custom status for an hour, the server clears it when the hour is up, even if Discord never sends another update.

## Run it locally

With Node.js and npm installed, run these commands from the repository root.

```sh
npm install
npm start
```

Open [localhost:3000](http://localhost:3000). You can work on all four pages without a Discord bot. The server reports the status as `unknown` until you configure one.

| Live page | Source |
| --- | --- |
| [Projects and experience](https://www.robfin.no/) | [public/index.html](public/index.html) |
| [Game hosting](https://www.robfin.no/hosting) | [public/hosting.html](public/hosting.html) |
| [3D printing](https://www.robfin.no/3dprint) | [public/3dprint.html](public/3dprint.html) |
| [Desk and server hardware](https://www.robfin.no/setup) | [public/setup.html](public/setup.html) |

For changes across pages, start with [shared.css](public/shared.css) and [ui.js](public/ui.js). Run `npm test` to run the repository’s tests.

### Optional integrations

To show your own Discord status, enable the **Presence** and **Server Members** intents for your bot and add it to a server you’re in. Set `DISCORD_TOKEN` and `DISCORD_USER_ID` in a private `.env` file at the repository root, then restart the server. Anyone who can access the site can see your status and custom message.

The contact webhook forwards signed Resend events to a private notification service. That service runs separately and isn’t included here.
