# Chembra Local Assistant — implementation plan

## Product and implementation

Build a responsive, bilingual-ready locality assistant for Chembra, Tirur, as three distinct pages: the AI assistant is the default home route, and the interactive map and public services each have their own route. Main navigation links take visitors between these pages. Answers should mirror the language of the question, state uncertainty instead of guessing, and distinguish the locality PIN reported by a directory from the separate PIN shown for Tirur Municipality's office.

Use the initialized React/Express/tRPC web stack. Add a small `POST /api/chat` Express handler that validates and bounds the request, rate-limits by client address, and calls the installed `invokeLLM` helper with trusted local context and source URLs. Keep the project service credential on the server. The React page calls this endpoint, displays loading/errors and readable Markdown, and retains the current conversation only in browser memory. No database or login is needed.

Use OpenStreetMap's interactive embed on the map page, centered on the Chembra, Thalakkadathur locality geocoder point (10.9373235, 75.9267695); geolocation is requested only from an explicit button and recenters the map only after permission. Include map attribution and a link to open the map externally. Put verified municipal phone/email and citizen-service links on a separate services page without implying that the municipality office is physically in Chembra.

## Project structure

- `client/src/pages/Home.tsx`: default AI chat page, conversation state, prompts and local source links.
- `client/src/pages/MapPage.tsx` and `ServicesPage.tsx`: dedicated local map and public-services routes.
- `client/src/components/SiteLayout.tsx`: shared desktop rail, mobile navigation and page heading.
- `client/src/index.css`: responsive editorial utility styling and Malayalam-friendly system font fallbacks.
- `server/_core/index.ts`: bounded `/api/chat` endpoint using the existing LLM helper.
- `client/public/manus-routes.json`: route manifest and static assets served by the configured Vite public directory.
- `plan.md` and `TODO.md`: product/design decisions and outcome status.

## Design

Three considered directions: restrained civic field guide (0.07), brightly illustrated neighborhood magazine (0.03), and dark cartographic console (0.02). Choose the restrained civic field guide: civic-service legibility with a little warmth from printed local guides, not a generic chatbot/dashboard.

- **Design movement:** Contemporary civic editorial, inspired by clear public-information leaflets and independent local wayfinding.
- **Core principles:** Prefer explicit information to decoration; place the chat beside the map and services people need; make uncertain facts visibly cautious; keep actions understandable on small screens.
- **Color philosophy:** Warm off-white background keeps long answers readable; forest green signals useful actions and trust; muted clay is reserved for the local marker and accent, never error or warning semantics.
- **Layout paradigm:** A quiet fixed utility rail on wide screens with a two-column workspace: conversational help on one side and a tangible place/context panel on the other; collapse to a single reading column on phones.
- **Signature elements:** A compact map-pin logomark with a softened square silhouette; small, letter-spaced section labels; visible source rows and municipal contact actions rather than floating promo cards.
- **Interaction philosophy:** Ask before accessing personal location; allow direct, low-friction prompts; make loading, retry and permission outcomes clear; links to public authorities remain visible.
- **Animation:** Keep transitions short and limited to hover/focus and a subtle assistant-thinking indicator; respect reduced-motion settings. No parallax or ambient motion.
- **Typography system:** Use `Noto Sans Malayalam` first with browser/system sans fallbacks for interface and answers; use a restrained serif fallback for the main heading only. Keep metadata compact but comfortably legible.
- **Brand essence:** A practical local guide that helps Chembra residents and visitors find reliable next steps. Personality: grounded, considerate, clear.
- **Brand voice:** Short, locally aware and honest about unknowns. Example lines: “Ask about Chembra and nearby Tirur.” “I can’t confirm that detail; here’s the official contact.”
- **Wordmark & logo:** Lowercase `chembra.` wordmark paired with a simple pin shape whose open center suggests a place marker; small “LOCAL ASSISTANT” descriptor.
- **Signature brand color:** Deep forest green `#244C3D`.
