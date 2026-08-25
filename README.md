# Brajesh Kumar — Professional Portfolio

A dependency-light, responsive personal portfolio for **Brajesh Kumar — Senior Software Engineer | .NET Core Specialist | Backend & Enterprise Applications**.

## Maintenance

The site is intentionally content-driven. Most future edits should be made in `data.js` rather than in the HTML/CSS.

### Common updates
- Personal/contact information: `person`
- Hero copy: `hero`
- Career highlights: `impact`
- Expertise cards: `expertise`
- Engineering approach: `philosophy`
- Employment history: `experience`
- Project list: `projects`
- Technical stack: `skills`
- Awards: `achievements`
- Education/certification: `education`
- Availability and target roles: `availability`

### Profile photo
Replace `assets/profile.jpg` with a new image while keeping the same filename, or update `person.photo` in `data.js`.

### WhatsApp
The click-to-chat link is generated automatically from `person.whatsapp` and `person.whatsappMessage`.

### Contact form
The form uses `mailto:` and therefore needs no backend or database. For a production form backend later, replace the submit handler in `script.js`.

## Deployment

This is a static website. Upload the folder to any static hosting provider or web server. No Node.js build step is required.

## Files
- `index.html` — main portfolio
- `resume.html` — web resume
- `data.js` — editable portfolio content
- `script.js` — rendering and interactions
- `styles.css` — visual system and responsive layout
- `assets/profile.jpg` — profile image
- `favicon.svg` — site icon
