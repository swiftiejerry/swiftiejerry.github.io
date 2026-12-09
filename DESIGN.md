# DESIGN.md — Anthropic Warm Editorial × Scientific Verification

Derived from the Claude (Anthropic) editorial design specification in `swiftiejerry/awesome-design-md@ef729b27` (`design-md/claude/DESIGN.md`) and adapted for an academic machine-learning systems and benchmark-auditing homepage (`https://swiftiejerry.github.io/`).

## 1. Visual Theme & Atmosphere
- **Warm Parchment Surface Hierarchy**: Light mode builds on a tactile parchment paper canvas (`#F5F4ED`), stepping to crisp ivory cards (`#FAF9F5`) and warm sand controls (`#E8E6DC`). All neutrals carry a warm yellow-brown/olive undertone (`#5E5D59`, `#87867F`, `#3D3D3A`) with zero cold blue-grays.
- **Warm Obsidian Dark Mode**: `[data-theme="dark"]` shifts onto Anthropic Near Black (`#141413`) with warm charcoal cards (`#1D1D1B`), muted stone controls (`#272724`), and hairline borders (`#30302E`), keeping white-paper scientific plots readable on parchment (`#F5F4ED`) backing.
- **Zero Decorative Gradients**: Depth comes solely from warm tonal stepping, hairline ring shadows (`0 0 0 1px var(--ring)`), and restrained elevation (`0 4px 24px rgba(20, 20, 19, 0.05)`).

## 2. Color Tokens
| Token | Light Mode (Parchment) | Dark Mode (Warm Obsidian) | Role |
|---|---|---|---|
| `--bg` | `#F5F4ED` | `#141413` | Primary page canvas |
| `--surface` | `#FAF9F5` | `#1D1D1B` | Elevated card & panel containers |
| `--surface-muted` | `#E8E6DC` | `#272724` | Warm sand / muted control surfaces |
| `--ink` | `#141413` | `#FAF9F5` | Primary headings & ink |
| `--ink-secondary` | `#3D3D3A` | `#D4D2C9` | Body prose & descriptions |
| `--ink-muted` | `#5E5D59` | `#B0AEA5` | Metadata, labels, secondary nav |
| `--ink-subtle` | `#87867F` | `#87867F` | Tertiary footnotes & timestamps |
| `--border` | `#E8E6DC` | `#30302E` | Hairline rules & card borders |
| `--border-soft` | `#F0EEE6` | `#252522` | Section & row dividers |
| `--ring` | `#D1CFC5` | `#3D3D3A` | 1px ring shadow on interactive buttons/cards |
| `--ring-deep` | `#C2C0B6` | `#4D4C48` | Active/hover ring emphasis |
| `--accent` | `#C96442` | `#D97757` | Terracotta / Coral primary CTA & accent |
| `--accent-hover` | `#B35435` | `#E38A6C` | Primary CTA hover state |
| `--emerald` | `#2B6B4F` | `#52B788` | Verified / Published status |
| `--amber` | `#9A5B13` | `#E09F3E` | Working paper badge |
| `--figure-bg` | `#F5F4ED` | `#F5F4ED` | Plot & figure paper mount |

## 3. Typography
- **Display & Headings**: `'Newsreader', Georgia, serif` locked at a unified medium editorial weight (`500`) across section and card headings, tight line-height (`1.10–1.25`).
- **UI & Body Prose**: `'Inter', system-ui, sans-serif` at relaxed `1.60` reading line-height.
- **Metrics, Code & DOIs**: `'JetBrains Mono', ui-monospace, monospace` with micro letter-spacing (`0.04em–0.08em`) on uppercase labels.

## 4. Motion Specification
Web interactions are faithfully ported from numbered `motion-prompt` specs (`#033`, `#044`, `#056`, `#057`, `#060`, `#074`, `#079`, `#086`, `#145`, `#151`, `#154`, `#162`, `#256`), preserving their exact durations, cubic easing curves (`--mp-ease-out`, `--mp-ease-io`), MIT attributions, and full `prefers-reduced-motion: reduce` support.

- **Bilingual Editorial Breath (`EN ↔ 中文`)**: Combines a `#060` sliding terracotta segmented pill (`0.25s easeInOutCubic`), a directional header hairline shimmer, and a viewport-scoped three-phase breath (`#044`/`#033` `165ms` soft optical exhale to `opacity: 0.14` + `blur(2.2px)` → atomic DOM swap with scroll-anchor lock to prevent vertical height jump → `#057` `340ms` staggered `8px` rise back into sharp focus). Chinese mode shifts to CJK editorial serif/sans stacks with relaxed `1.72` prose line-height.
