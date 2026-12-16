import type { ManuscriptDocumentData } from './docxBuilder';

export const WANDERCAMPUS_MANUSCRIPT: ManuscriptDocumentData = {
  title: 'WANDERCAMPUS',
  subtitle: 'Venture Viability Analysis — Complete Presenter Manuscript & Interactive Stage Script',
  organization: 'STI College Laoag (BSCS Innovators) · Laoag City, Ilocos Norte',
  program: 'Wadhwani Foundation Ignite Venture Program',
  estimatedDuration: '8–10 Minutes + Q&A',
  shortcuts: [
    { keys: 'Arrow / Space', action: 'Next / Prev Slide' },
    { keys: 'T', action: 'Cycle 5 Transitions (Morph / Wipe / 3D / Shutter / Portal)' },
    { keys: 'N', action: 'Toggle Live Manuscript Drawer' },
    { keys: 'G', action: 'Slide Overview Grid' },
    { keys: 'F', action: 'Fullscreen Mode' },
    { keys: 'Esc', action: 'Close Panels' }
  ],
  slides: [
    {
      num: '01',
      title: 'Hero Title & Live Pixel-Campus',
      type: 'LIVE HTML5 CANVAS',
      timing: '0:00 – 0:45',
      stageCue: 'Click anywhere on the live 2D campus quad while speaking to attract walking student avatars with exclamation emotes. Hover across buildings to highlight Library, Admissions Hall, Innovate Lab, Dev Cave, and Central Fountain.',
      script:
        'Good day judges. Imagine choosing your university without ever setting foot on campus. Developed at STI College Laoag under the Wadhwani Foundation Ignite program, WanderCampus transforms physical universities into gamified 2D pixel digital twins—letting students explore every building remotely from any browser.',
      qa:
        'This live quad runs directly in HTML5 with minimal CPU overhead, demonstrating how lightweight 2D pixel worlds run smoothly even on entry-level laptops and provincial broadband.',
      interactions: [
        { label: 'Quad Click', detail: 'Attracts the two nearest pixel student sprites to your click coordinates with a live "!" emote.' },
        { label: 'Transition Demo (T)', detail: 'Optionally press T later in the deck to showcase Morph, Wipe, 3D Depth, Shutter, or Portal transitions.' }
      ]
    },
    {
      num: '02',
      title: 'Problem & Market Validation',
      type: 'KPI GAUGES + INTERACTIVE BRIDGE',
      timing: '0:45 – 1:35',
      stageCue: 'Point to the three radial gauges (52%, 100%, 90%), then click the glowing red BROKEN BRIDGE button in the center to snap it live into a green WanderCampus signal bridge as you explain how we close the gap.',
      script:
        'RNL and EAB benchmarks show 52% of prospective students cannot visit colleges in person due to travel costs. In our primary discovery interviews—5 in-person and 5 virtual—100% confirmed this problem matters, and 90% are frustrated with static websites, brochures, and passive 360 videos. Both families and admissions offices are trapped on opposite sides of a broken discovery bridge.',
      qa:
        'Our 10 structured interviews split evenly across physical campus visitors and remote provincial students to remove location bias.',
      interactions: [
        { label: 'Broken State (Red)', detail: 'Students face Travel Cost, Blind Choice, and High Stress; Universities suffer High Bounce, Local Reach, and $50K Dev Cost.' },
        { label: 'Repaired Bridge (Click Center)', detail: 'Snaps the signal live in emerald green: families explore at ₱0 travel spend while admissions teams capture qualified regional leads.' }
      ]
    },
    {
      num: '03',
      title: 'B2B2C Marketplace & JTBD',
      type: 'TWO-SIDED FLOW + ANIMATED JTBD TABS',
      timing: '1:35 – 2:30',
      stageCue: 'Introduce Elena Mendoza (B2B Buyer) on the left and Paolo Reyes (B2C Student) on the right, then click through FUNCTIONAL, EMOTIONAL, and SOCIAL tabs to animate the three visual JTBD cards.',
      script:
        'WanderCampus operates a B2B2C model. Universities pay annual SaaS subscriptions—represented by Elena Mendoza, Admissions Director in Metro Manila seeking scalable remote enrollment. Students like Paolo Reyes in provincial Luzon explore free. Across functional, emotional, and social jobs to be done, we replace expensive flights with shared family discovery.',
      qa:
        'Schools monetize because a single additional enrolled student offsets a large fraction of the annual SaaS fee, making ROI straightforward for admissions directors.',
      interactions: [
        { label: 'Functional Tab', detail: 'Remote Walkability (360° 2D Map), Side-by-Side Compare (3 Schools/hr), and Zero Travel Spend (₱0 Airfare).' },
        { label: 'Emotional Tab', detail: 'Confident Choice (Informed Fit), Self-Paced Calm (Zero Rush), and Campus Belonging (Day-1 Ready).' },
        { label: 'Social Tab', detail: 'Family Walk-Together (Co-op Sync), Early Peer Bond (Live Lobby), and Shared Quests (4/4 Campus Passport Stamps).' }
      ]
    },
    {
      num: '04',
      title: 'Interactive Digital Twin Mini-Demo',
      type: 'PLAYABLE 2D MAP + LIVE HUD SCOPE',
      timing: '2:30 – 3:35',
      stageCue: 'Click buildings 01 through 04 in sequence (ending on 04 FAMILY SYNC) so Paolo physically walks the orthogonal campus pathways with pixel dust trails and Mom & Dad avatars spawn in real-time co-op.',
      script:
        'Here is our core product loop live. Students walk a faithful 2D campus replica, complete exploration quests to fill a Campus Passport, open live admissions chat directly at the Admissions Hall, and invite parents into synchronous multiplayer tours—powered by React.js, Godot Engine WebGL, Node.js, and Supabase.',
      qa:
        'Using Godot exported to WebGL keeps initial scene payloads under 2MB, avoiding heavy 3D downloads that fail on rural 4G connections.',
      interactions: [
        { label: '01 Campus Replica', detail: '1.8 MB WebGL 2D scan covering 12 mapped STI Laoag structures running smoothly at 60 FPS.' },
        { label: '02 Quest Library', detail: 'Gamified discovery missions awarding +120 Explorer XP and driving 3.4x longer time-on-site.' },
        { label: '03 Admissions Chat', detail: 'Live counselor Q&A desk (<90s SLA) with an embedded 1-click BSCS inquiry portal.' },
        { label: '04 Family Sync', detail: 'Spawns Mom and Dad avatars in Room QUAD-4092 with 42ms WebSocket party synchronization.' }
      ]
    },
    {
      num: '05',
      title: 'Prototype Validation & Roadmap',
      type: 'DONUT CHART + MVP TO V2 BLUEPRINT',
      timing: '3:35 – 4:25',
      stageCue: 'Click the 80% Positive and 20% Requests donut segments, then toggle MVP vs V2 to show how tester feedback directly shaped our 4-building co-op architecture.',
      script:
        'We tested our single-building prototype with 20 users. 80%—16 testers—loved or liked the experience, citing the charming 2D pixel aesthetic and how walking beats static web pages. The 20% who wanted more directly shaped our V2 production roadmap: full multi-building campuses, multiplayer family sync, live admissions chat, and an integrated application portal.',
      qa:
        'The 4 neutral/unhappy testers specifically asked for more rooms to enter and social co-exploration—confirming demand for our V2 Campus Pro tier.',
      interactions: [
        { label: '80% Positive Segment', detail: '92% Aesthetic Score & 3.4x engagement lift over static college webpages.' },
        { label: '20% Feedback -> V2', detail: 'Directly unlocks multi-building quad blueprints, co-op multiplayer rooms, and embedded inquiry forms.' }
      ]
    },
    {
      num: '06',
      title: 'Competitive Positioning Matrix',
      type: '2x2 QUADRANT + 4 CAPABILITY BARS',
      timing: '4:25 – 5:20',
      stageCue: 'Click YouVisit, Gather, and Virbela so the radar reticle locks on and the 4 capability bars drop in red/amber, then click back to WANDERCAMPUS to sweep all 4 bars to emerald green (92–96).',
      script:
        'Legacy virtual tour vendors like YouVisit and Concept3D charge $10K to $50K per year for passive 360 slideshows. Spatial apps like Gather and Virbela either lack admissions workflows or demand heavy 3D bandwidth. WanderCampus owns the top-right white space: admissions-ready, low-bandwidth WebGL, gamified quests, and multiplayer family tours.',
      qa:
        'Indirect competitors like Niche and College Board drive student awareness, making them potential distribution partners rather than interactive campus substitutes.',
      interactions: [
        { label: 'WanderCampus (96 / 95 / 92 / 94)', detail: 'Category creator combining gamified co-op, <2MB WebGL, admissions funnels, and accessible pricing.' },
        { label: 'YouVisit & Concept3D', detail: 'Strong institutional adoption, but passive 360° slideshows priced at $10K–$50K/yr.' },
        { label: 'Gather & Virbela', detail: 'Gather lacks university admissions workflows; Virbela requires heavy desktop 3D clients unsuitable for rural networks.' }
      ]
    },
    {
      num: '07',
      title: 'Market Opportunity (TAM / SAM / SOM)',
      type: 'CONCENTRIC RINGS + 25-CAMPUS DOT GRID',
      timing: '5:20 – 6:10',
      stageCue: 'Click TAM ($182.5B), then SAM ($25M), then SOM ($250K) to trigger the 25-dot emerald matrix representing our 25 Year-2 beachhead campuses.',
      script:
        'Global EdTech stands at $182.5 billion according to Fortune Business Insights. Focusing on 2,500 accredited universities across Southeast Asia and English-speaking regions at our $10,000 average contract gives a $25 million SAM. Capturing just 1%—25 universities in our first two years—delivers a grounded $250,000 exit ARR SOM.',
      qa:
        'FX & SOM Bridge: At ₱64 = $1, $250,000 SOM equals ₱16.0M ARR across 25 schools—sitting cleanly between our Year 2 run-rate (20 schools, ₱10.0M recognized revenue) and Year 3 scale (33 schools, ₱20.0M).',
      interactions: [
        { label: 'TAM — $182.5B', detail: 'Global EdTech market benchmark (Fortune Business Insights, 2024).' },
        { label: 'SAM — $25M', detail: '2,500 Southeast Asia & English Higher-Ed institutions at $10K annual ACV.' },
        { label: 'SOM — $250K (₱16.0M)', detail: '1% of SAM = 25 paying universities visually represented by the 25 illuminated campus tiles.' }
      ]
    },
    {
      num: '08',
      title: 'Macro Forces & 3-Shield Moat',
      type: 'INTERACTIVE THREAT-DEFLECTOR BATTLEGROUND',
      timing: '6:10 – 7:00',
      stageCue: 'Point to the red headwind projectiles deflecting off our center energy barrier, then click Shields 01, 02, and 03 to overcharge-pulse each defense protecting our 99.9% rural-accessible core.',
      script:
        'Browser WebGL maturity and digital-first recruitment are strong tailwinds. However, the 2026 EdTech Cloud Report and CSA flag two real headwinds: rural bandwidth latency and rising cloud costs. Our 3-shield moat directly neutralizes both: a sub-2MB Godot-to-WebGL engine, reusable pixel asset pipelines that cut build costs 5x, and exclusive regional university partnerships.',
      qa:
        'Pre-built modular pixel tilesets let our team onboard a new 25-building university in weeks rather than months, protecting SaaS gross margins.',
      interactions: [
        { label: 'Shield 01: WebGL <2MB', detail: 'Deflects Rural Latency so students on entry-level laptops and 3G/4G mobile data load instantly.' },
        { label: 'Shield 02: 5x Asset Pipeline', detail: 'Deflects Cloud & Dev Cost inflation using reusable modular pixel-campus building kits.' },
        { label: 'Shield 03: SEA Moat', detail: 'Localized PHP pricing, STI College pilot validation, and regional admissions workflows lock in campuses.' }
      ]
    },
    {
      num: '09',
      title: 'Revenue Model & SaaS Pricing',
      type: 'PIXEL-CAMPUS TIERS + PHP/USD ODOMETER',
      timing: '7:00 – 7:50',
      stageCue: 'Click the PHP (₱) / USD ($) currency toggle in the top-right corner so all pricing cards flip live with an odometer animation while comparing against legacy competitors.',
      script:
        'Universities start risk-free on our Freemium Pilot with one building, then upgrade into three clear annual tiers: Starter at $4,800, our core Campus Pro at $10,000—or ₱640K at ₱64 per dollar—and Enterprise at $18,000+. Even at Campus Pro, we undercut Concept3D and YouVisit by 60 to 80 percent while delivering higher interactivity.',
      qa:
        'Currency Conversion Defense: All USD/PHP toggles use a conservative ₱64 = $1 FX benchmark ($4,800 = ₱307K; $10,000 = ₱640K; $18,000 = ₱1.15M) so local Philippine HEI budgets align with international SEA pricing.',
      interactions: [
        { label: 'Freemium Pilot (₱0 / $0)', detail: '1 building solo web embed to eliminate institutional procurement friction.' },
        { label: 'Starter ($4,800 / ₱307K/yr)', detail: '10 buildings, quests, passport stamps, and engagement metrics.' },
        { label: 'Campus Pro ($10,000 / ₱640K/yr)', detail: '25 buildings, Family Co-op Sync, live counselor chat, inquiry portal, and KPI hub.' },
        { label: 'Enterprise ($18,000+ / ₱1.15M+/yr)', detail: 'Multi-campus network, custom NPCs, CRM API, and white-label deployment.' }
      ]
    },
    {
      num: '10',
      title: '3-Year Financials & North Star KPIs',
      type: 'COMBO CHART + SCALING TABLE + SPARKLINES',
      timing: '7:50 – 8:40',
      stageCue: 'Hover or click the Year 1, Year 2, and Year 3 bar groups so the bottom inspector banner updates live as you narrate the Year 2 profitability inflection.',
      script:
        'In Year 1, 6 paying schools generate ₱2.5M revenue against ₱3.2M investment for a controlled -₱0.7M build year. By Year 2, scaling to 20 schools hits our profitability inflection at ₱10.0M revenue and +₱5.2M net profit. Year 3 reaches 33 schools, ₱20.0M revenue, and +₱13.5M profit—guided by five SaaS North Star metrics.',
      qa:
        'Reconciling SOM to P&L: Year 2 ends at 20 schools (₱10.0M recognized mid-year ramp); hitting 25 schools achieves the $250K (₱16.0M) SOM exit ARR run-rate on the direct path to 33 schools (₱20.0M) in Year 3.',
      interactions: [
        { label: 'Year 1 Launch (6 Schools)', detail: '₱2.5M Revenue | ₱3.2M Expenses | -₱0.7M Net (controlled initial build & pilot year).' },
        { label: 'Year 2 Inflection (20 Schools)', detail: '₱10.0M Revenue | ₱4.8M Expenses | +₱5.2M Net Profit (profitability milestone).' },
        { label: 'Year 3 Scale (33 Schools)', detail: '₱20.0M Revenue | ₱6.5M Expenses | +₱13.5M Net Profit (~67.5% operating margin).' },
        { label: '5 North Star Metrics', detail: 'Student MAU, >=12-Min Session Duration, Inquiry Conversion %, B2B Renewal Rate, and $250K / ₱16.0M ARR.' }
      ]
    },
    {
      num: '11',
      title: '4-Pillar Impact & Closing CTA',
      type: '2x2 GIANT KPI IMPACT GRID + DEMO MORPH',
      timing: '8:40 – 9:20',
      stageCue: 'Summarize the four bold pillars (0 FLIGHTS, 100% FIT, 3x CO-OP, -CO2), then click LAUNCH INTERACTIVE DEMO during Q&A to morph directly back into Slide 04.',
      script:
        'WanderCampus delivers measurable impact across four pillars: functionally, students tour multiple campuses daily with zero flights; emotionally, confident enrollment decisions; socially, synchronous family exploration; and at the macro level, a lower carbon footprint and democratized access to higher education. We are the BSCS Innovators of STI College Laoag—let us launch the interactive demo.',
      qa:
        'Click Launch Interactive Demo at any time during Q&A to jump directly back to Slide 04 and walk judges through live building hotspots.',
      interactions: [
        { label: 'Launch Interactive Demo Button', detail: 'Forces a smooth FLIP Morph transition directly back to Slide 04 so judges can pick any campus module live.' }
      ]
    }
  ]
};
