# Nexus Edu — Next-Gen Student Learning Dashboard

Nexus Edu is a high-fidelity, developer-native learning management prototype designed to showcase modern developer tooling aesthetics inspired by **Supabase**. It connects directly to a Postgres backend via Supabase to deliver live statistical aggregation and roadmap insights.

---

## Architectural Choices

1. **Framework & Routing**:
   - Built on **Next.js App Router**. Next.js enables static rendering optimization alongside server-side database querying.
2. **Styling & Theme**:
   - Powered by **Tailwind CSS v4**'s native `@theme` configuration. 
   - Utilizes Supabase's signature aesthetic:
     - **Primary color**: Emerald Green (`#3ecf8e`)
     - **Background**: Deep Slate-Black (`#0b0b0c`)
     - **Card Elements**: Carbon Gray (`#141415`) with fine neutral borders (`#232326`)
3. **Typography**:
   - Integrated the **Inter** font family to replace default browser defaults, aligning with premium tech product design language.
4. **Animations**:
   - Interactive elements, modal slides, and charts use **Framer Motion** for smooth, low-latency micro-animations.

---

## Server/Client Component Boundaries

To optimize performance and minimize client-side bundle size, the codebase enforces a strict separation:

- **Server Components (Fetch & Aggregation)**:
  - `src/app/stats/page.tsx`: Transformed from client-side mock views into a Server Component. It queries the `courses` table directly via the Supabase Node.js client on the server.
  - Aggregations (calculating completed courses count, average progress, learning velocity) are performed on the server before rendering the page.
- **Client Components (Interactivity & Visuals)**:
  - `src/components/Stats/StatsClient.tsx`: Receives calculated stats and database course records as props. It renders animated dashboard elements, progress trackers, and chart visualization.
  - `src/components/Sidebar.tsx`: Handles UI routes mapping, active states with shared layout animations (`layoutId`), and mobile slide-in navigation states.
  - `src/components/Dashboard/ActivityTile.tsx`: Manages complex grid rendering, custom hover details, and status indicators.

---

## Challenges Faced

*Click on each header to expand details about the technical challenges encountered during implementation:*

### Solved Challenges

<details>
<summary>🛠️ <b>1. Sidebar Layout Overrides via Inline Styles (Desktop Visibility Issue)</b></summary>
<br/>

- **Problem**: The desktop sidebar layout was not visible due to Framer Motion injecting inline `transform: translateX` rules. These overrode CSS-based responsive break class rules (`lg:translate-x-0`), causing the sidebar to render permanently hidden off-screen on larger viewport sizes.
- **Resolution**: Replaced the `motion.aside` component wrapper with a standard CSS-styled `<aside>` element. Applied standard Tailwind transition classes (`-translate-x-full lg:translate-x-0 transition-transform`) to manage viewport adaptations safely.
</details>

<details>
<summary>⚡ <b>2. Hydration Discrepancy in Learning Activity Tiles</b></summary>
<br/>

- **Problem**: Initalizing random intensity numbers for the 84-tile activity grid inside the React rendering loop caused discrepancy warnings between server-side pre-rendered HTML and client-side hydrated DOM.
- **Resolution**: Refactored the array generator to compute values deterministically using a fixed mathematical formula based on the element index (`((index * 13) + (index % 7) * 5) % 5`), guaranteeing absolute synchronization between server and client.
</details>

### Unsolved Challenges

<details>
<summary>📡 <b>1. Real-Time Dynamic DB Updates in Server Component Context</b></summary>
<br/>

- **Problem**: While Server Components fetch data fast, they cannot listen to active Supabase Postgres WebSocket changes (`supabase.channel().on(...)`) in real-time without transforming the page back into a client component or implementing a polling layer.
- **Current Workaround**: Enabled `export const revalidate = 0` to bypass edge page-caching, ensuring the stats page retrieves fresh data upon page refreshes.
</details>

<details>
<summary>📄 <b>2. High-Fidelity Client-Side PDF Statistics Generation</b></summary>
<br/>

- **Problem**: Generating localized, pixel-perfect PDF summaries of the dynamic learning chart and leaderboard stats entirely client-side. Standard HTML-to-Canvas converters struggle to accurately resolve custom CSS variables, fine border grids, and SVG gradients under dark mode styling.
- **Current Workaround**: Left as a future improvement. A server-side PDF generator (such as Puppeteer/Playwright headless screenshots) would be required to render the canvas styles accurately.
</details>
