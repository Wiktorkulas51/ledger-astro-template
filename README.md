# Ledger, free Astro template

**Industry:** Accounting office

Ledger is a website template for accounting offices that keep the books for sole traders and companies, with an audience switch for four kinds of clients, a fee calculator that counts documents, employees and contracts and highlights the matching plan in the price table, a tax calendar that follows the form of business and counts the days to the next deadline, and a four step switch from another office. Burgundy accents on bone paper with Newsreader headings give the website a calm, trustworthy character.

[![Ledger homepage](docs/screenshot.webp)](https://webscale.pl/preview/ledger/)

- **Live preview:** https://webscale.pl/preview/ledger/
- **Template page:** https://webscale.pl/en/astro-templates/ledger/

Built with Astro, Tailwind CSS v4 and TypeScript. English is served at `/` and Polish at `/pl/`.

## What is included

- Audience switch for sole traders, companies, e-commerce and medical practices
- Fee calculator that highlights the matching plan in the price table
- Price table with four plans and extras
- Tax calendar that follows the form of business, with a countdown to the next deadline
- Four step switch from another office
- Service pages for sole traders, companies, payroll and tax advice
- Team section for the people who sign the returns
- Client reviews, to be replaced with genuine testimonials
- FAQ with a sticky intro and FAQPage structured data
- Contact form
- Polish and English versions
- Desktop, tablet and mobile layouts

## Run it in 3 steps

You need Node.js 22.12 or newer.

1. Download the ZIP from the **Code** menu, or clone the repository, and open the folder in a terminal.
2. Install the dependencies:

   ```bash
   npm ci
   ```

3. Start the local server and open the address shown in the terminal:

   ```bash
   npm run dev
   ```

`npm run build` writes the finished website to `dist/`. See [DEPLOYMENT.md](DEPLOYMENT.md) for hosting.

## Where to change the content

| What | Where |
| --- | --- |
| Company name, address, phone, e-mail | `src/data/<locale>/global/company.json` |
| Page titles and descriptions | `src/data/<locale>/global/seo.json` |
| Menu and footer | `src/data/<locale>/navigation/` |
| Homepage sections | `src/data/<locale>/sections/` |
| Subpages | `src/data/<locale>/pages/` |
| Photos | `public/images/` |
| Colors and fonts | `src/styles/`, start with `themes.css` and `tailwind-theme.css` |
| Website address and languages | `site.config.mjs` |

`<locale>` is `en` or `pl`. More details are in [CUSTOMIZATION.md](CUSTOMIZATION.md) and [CONTENT-GUIDE.md](CONTENT-GUIDE.md). If you work with an AI coding tool, start with [AI-QUICKSTART.md](AI-QUICKSTART.md).

The contact form does not send messages until you set `endpoint` in `src/data/<locale>/global/form-messages.json`.

## Replace before publishing

Everything in this template is fictional and must be replaced or verified before publication:

- Company name, address, phone number, e-mail address and social media links.
- Reviews, numbers, prices, team names and qualifications.
- Photographs. They are AI generated and show fictional people and places.
- Privacy policy, terms and cookie policy. Have a lawyer prepare or review them.
- Tax dates and rates. Check them for the current year.

## Checks

```bash
npm run ai:check
npm run build
```

## License

Ledger is free for personal and commercial websites, including websites for your clients. You may not sell the template itself. See [LICENSE.md](LICENSE.md) for the full terms and [ASSETS-LICENSES.md](ASSETS-LICENSES.md) for images, fonts and icons.

The footer contains a link to [WebScale](https://webscale.pl/). We would appreciate it if you kept it, but you may remove it.
