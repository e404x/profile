# Sagar Ghimire — Portfolio

Static multi-page portfolio for [sghimrie.com.np](https://sghimrie.com.np/). No framework or build step.

## Preview locally

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Structure

- `index.html`: landing page, selected work, services summary, background
- `projects.html`: full project archive and case study links (`portfolio.html` redirects here)
- `project-janasagar.html`, `project-mcommunity.html`: engineering case studies
- `services.html`: freelance services, deliverables, process, and expectations
- `skills.html`: practical stack grouped by area
- `about.html`: background and how I work
- `resume.html`: HTML resume linked to `Sagar-Ghimire-Developer-Resume.pdf`
- `contact.html`: direct contact links, clipboard copy, and local email-draft builder
- `404.html`: custom not-found page
- `assets/css/style.css`, `assets/js/main.js`: shared styles and interactions
- `assets/brand/sagar-ghimire-logo.png`: SG monogram logo and favicon
- `CNAME`, `robots.txt`, `sitemap.xml`, `ads.txt`, `google71dcded42a846435.html`: deployment and SEO verification files

## Contact form note

The enquiry form on `contact.html` does not submit or store data on a server. It composes a local `mailto:` draft for the visitor's email client and provides a copyable fallback.
