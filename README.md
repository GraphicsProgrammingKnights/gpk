<div align="center">
  <img src="public/gpk_logo_new.webp" alt="GPK Banner" height=400 width = 400>
</div>

# Graphics Programming Knights

This repository contains the Next.js website for Graphics Programming Knights at UCF and a separate Discord bot in [bot/](bot/). The instructions below cover the website.

## Want to contribute?

1. Browse [open issues](https://github.com/GraphicsProgrammingKnights/gpk/issues). Start with P0 launch blockers or P1 improvements. Leave P2 for later.
2. Check the comments and volunteer by leaving a comment on an available issue.
3. Follow the [contribution guide](CONTRIBUTING.md) to set up your branch, share progress in `#web-dev` and open a pull request.

## Run the website

Use Node.js 24 and npm 10.5.1 or newer. See the [setup notes](CONTRIBUTING.md#local-setup) for nvm instructions.

```sh
git clone https://github.com/GraphicsProgrammingKnights/gpk.git
cd gpk
npm ci
npm run dev
```

Open <http://localhost:3000>. No Stripe keys or environment file are needed for local development.

## Launch status

- **Dues are paused.** The current site still displays payment controls. Leave Stripe credentials unset. [Issue #43](https://github.com/GraphicsProgrammingKnights/gpk/issues/43) tracks disabling checkout even when credentials are present.
- **Website hosting is undecided.** [Issue #48](https://github.com/GraphicsProgrammingKnights/gpk/issues/48) tracks hosting, domain setup and deployment. [GitHub Actions](https://github.com/GraphicsProgrammingKnights/gpk/actions) runs lint and build checks and verifies the Docker image for relevant changes. These workflows do not publish the website.

## Website structure

| Path | Purpose |
| --- | --- |
| [app/](app/) | Next.js routes, global styles and checkout endpoint |
| [components/](components/) | Shared React components and homepage sections |
| [lib/](lib/) | Membership details and Stripe integration |
| [public/](public/) | Logos, portraits and event photos |
| [.github/](.github/) | Pull request template and CI workflows |

## GPK Dev Team

Led by: **Sebastian Noel** ([@sebastian-noel](https://github.com/sebastian-noel)) | GPK Dev Lead

Administrated by: **Alejandro Jaimes** ([@alecocosette](https://github.com/alecocosette)) | GPK President +  **Stevin George** ([@StevScripts](https://github.com/StevScripts)) | GPK Outreach Lead

**Dev Team:**
- Jeremy Whatts Rodriguez ([@cunkin375](https://github.com/cunkin375))
- Zeeshan Memon ([@satasatalight](https://github.com/satasatalight))
- Kevin Li ([@kevinli7673](https://github.com/kevinli7673)) | GPK Treasurer
- Jason Nguyen ([@jasonnugget](https://github.com/jasonnugget))
- Nicole Bustos ([@nickycodezz](https://github.com/nickycodezz))
- Alvaro Canseco-Martinez ([@a1vcm](https://github.com/a1vcm))
- Abigail Loken ([@Abbby1007](https://github.com/Abbby1007))
- Ethan Fu ([@yaboi332](https://github.com/yaboi332))

## License

This project is licensed under the [MIT License](LICENSE) - see the [LICENSE](LICENSE) file for details.
