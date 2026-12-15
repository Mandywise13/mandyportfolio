<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All site copy (profile, services, skills, projects, education, contact) lives in `src/content/site.ts`; components only render it. Why: content can grow without touching layout code.
- A project's case study page is generated from its entry in `projects` at `/projects/$slug`; optional fields (business problem, solution, outcomes, project URL) render only when set. Why: no invented content.
- Project workflow screenshots are image files in `src/assets/` imported into the project entry's optional image metadata, shared by cards and case studies. Why: each description keeps its matching image without duplicating project data, and bundled files load on any host (Lovable asset pointers only resolve on Lovable).
- The home page is one route with section anchors; cross-links use `<Link to="/" hash="...">`, and `?service=` pre-selects the contact form's service. Why: single-page portfolio with shareable CTAs.
- Contact form: validated by `src/lib/contact.schema.ts` on both sides, stored by `submitContact` in the `contact_submissions` table via the server-side admin client; the table has no browser access. Why: visitors must never read submissions.
- Contact form email goes out from the browser through EmailJS (`src/lib/emailjs.ts`, public IDs only) alongside the save; `deliverContact` treats the enquiry as sent when either works. Why: EmailJS rejects server-side calls without a private key, and one channel failing must not lose a message.
- Colours come from tokens in `src/styles.css` (`navy`, `cyan`, `surface`, `on-navy`…); no raw colour utilities in components.
