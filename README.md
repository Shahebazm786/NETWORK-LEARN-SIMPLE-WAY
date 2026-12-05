# Network Atlas

An original, static networking field guide inspired by the step-by-step interaction pattern in the NGINX Server visual reference. It is built with plain HTML, CSS, and JavaScript. There is no build step, backend, account, API key, or live AI dependency.

## Files to upload

Upload these website files and folders to the **root of your GitHub repository**:

```text
index.html
css/style.css
js/app.js
assets/logo.svg
.nojekyll
README.md
```

`manus-routes.json` is included for the Manus Preview runtime and is harmless as an additional file on GitHub Pages. `plan.md` and `TODO.md`, when present in the development workspace, are project notes and are not needed in your GitHub Pages upload.

## Publish with GitHub Pages

1. Create a repository or open the repository where you want to host this site.
2. Upload the listed files and folders to the repository root, preserving the `css`, `js`, and `assets` folder names.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, choose the branch (commonly `main`) and folder **/(root)**, then save.
5. GitHub Pages will provide the published address in the Pages settings after deployment. This project is prepared for that upload; it is not published by this package.

## Run locally

Open `index.html` directly in a browser, or start a simple local server in this directory:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## What's included

- Fourteen guided lessons with clickable steps, five-second autoplay, Pause/Play, Previous/Next, Reset, arrow-key navigation, an animated network SVG, a progress indicator, field notes, and copyable commands.
- A dark/light theme toggle, responsive layout, and reduced-motion support.
- An interactive OSI explorer and TCP/IP mapping.
- A clickable request journey, IPv4/CIDR subnet calculator, five topology diagrams, and explanations of routing, cloud networking, security, and protocols.
- A local troubleshooting practice simulator that shows deterministic example reasoning; it does not connect to an AI service.
- Searchable networking glossary and a six-question quiz with score, answer feedback, and replay.

All tools run in the browser. Subnet inputs and quiz answers are not transmitted to a server.

## References

- [RFC 1122 — Requirements for Internet Hosts](https://www.rfc-editor.org/rfc/rfc1122)
- [RFC 8200 — Internet Protocol, Version 6](https://www.rfc-editor.org/rfc/rfc8200)
- [RFC 9293 — Transmission Control Protocol](https://www.rfc-editor.org/rfc/rfc9293)
- [RFC 1034 — Domain Names](https://www.rfc-editor.org/rfc/rfc1034)
- [RFC 3021 — Using 31-Bit Prefixes on IPv4 Point-to-Point Links](https://www.rfc-editor.org/rfc/rfc3021)
- [Cisco Learning Network — OSI Model Reference Chart](https://learningnetwork.cisco.com/s/article/osi-model-reference-chart)
