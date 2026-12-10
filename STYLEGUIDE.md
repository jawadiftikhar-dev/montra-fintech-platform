# MONTRA · Vanilla CSS migration guide

This project is migrating from Tailwind CSS to hand-written vanilla CSS.
**No Tailwind or Bootstrap class may remain in the markup.**

## The rules

1. **No utility classes.** Do not use `flex`, `grid`, `items-center`, `p-5`,
   `text-sm`, `bg-surface`, `rounded-lg`, `md:grid-cols-12`, `dark:*`,
   `hover:*`, `group-hover:*`, `aria-*:` or any other Tailwind syntax.
2. **Use semantic classes.** Name things for what they are:
   `.pricing-hero`, `.pricing-hero__title`, `.plan-card`, `.plan-card--featured`,
   `.ledger-table__amount`.
   Follow a light BEM convention: `block`, `block__element`, `block--modifier`,
   and `is-active` / `is-open` state classes.
3. **Compose the shared system first.** Reuse the classes documented below
   before inventing new ones.
4. **Only edit files assigned to you.** Never touch shared components,
   `src/styles/components.css`, `src/styles/base.css`, `src/styles/tokens.css`,
   or another workstream's CSS.
5. **Write responsive CSS in your own stylesheet** with mobile-first media
   queries:
   ```css
   .thing { ... }
   @media (min-width: 768px) { .thing { ... } }
   ```
6. **Never hardcode colours.** Use the theme tokens:
   ```css
   background: rgb(var(--surface));
   color: rgb(var(--muted));
   border: 1px solid rgb(var(--line));
   background: rgb(var(--accent) / 0.12);
   ```
   Available colour tokens: `--bg --surface --raised --ink --muted --line
   --accent --accent-strong --accent-text --accent-ink --positive --negative
   --warning --info --inverse --on-inverse --scrim --on-scrim --chart-1 … --chart-6`.
   Use `--accent-text` for accent-coloured *text* (it is AA-safe); `--accent`
   is for surfaces.
7. **Keep all behaviour.** Do not change copy, data, props, state, routes,
   handlers, ARIA attributes, alt text, or component structure beyond what is
   needed to attach classes. Framer Motion props stay as they are.
8. **No commands.** Do not run builds, dev servers, installers or tests.
   The integrator runs them.
9. **Images stay as `next/image`** (or plain `<img>` where already used).
   Give them semantic classes only.

## Shared layout primitives (already written)

`.shell` (1240px container) · `.shell-wide` · `.section` · `.section-top` ·
`.section-bottom` · `.stack` · `.cluster` · `.split` · `.grid`

Typography: `.display-2xl` `.display-xl` `.display-lg` `.display-md`
`.display-sm` `.label` `.lede` `.muted` `.accent-text` `.tabular`

Accessibility: `.sr-only` `.skip-link`

## Shared components (already written)

**Buttons** `.btn` + `.btn--primary|accent|secondary|outline|ghost|danger`
+ `.btn--sm|lg|icon|block`; `.icon-btn`

**Forms** `.field` `.field__head` `.field__label` `.field__optional`
`.field__hint` `.field__error` `.input` `.textarea` `.select` `.select-wrap`
`.select-wrap__icon` `.input-group` `.input-group__prefix` `.password-field`
`.password-field__toggle` `.checkbox` `.radio-card` `.radio-card__title`
`.radio-card__desc`

**Surfaces** `.panel` `.panel--flat` `.panel__head` `.panel__title`
`.panel__desc` `.panel__body` `.panel__foot` `.divider`

**Badges** `.badge` `.badge__dot` + `.badge--accent|positive|negative|warning|outline`;
`.chip` (with `.is-active` / `aria-pressed`)

**Tabs** `.tabs` `.tabs--underline` `.tab` `.tab__indicator` `.tab__label`
`.tab__count` (active state uses `[aria-pressed="true"]`)

**Accordion** `.accordion` `.accordion__item` `.accordion__trigger`
`.accordion__title` `.accordion__icon` `.accordion__panel` `.accordion__inner`

**Overlays** `.overlay` `.overlay__backdrop` `.modal` `.modal--sm|md|lg`
`.modal__head` `.modal__title` `.modal__desc` `.modal__close` `.modal__body`
`.modal__foot`; `.drawer__panel` `.drawer__panel--right|left|bottom`
`.drawer__head` `.drawer__title` `.drawer__body`; `.dropdown` `.menu`
`.menu--start|end` `.menu__item` `.menu__item--danger` `.menu__sep`;
`.tooltip-wrap` `.tooltip`

**Toast** `.toast-viewport` `.toast` `.toast__icon` (`--success|error|info`)
`.toast__body` `.toast__title` `.toast__desc` `.toast__close`

**Data** `.progress` `.progress__bar` (`--positive|negative|warning|ink`);
`.table-wrap` `.table` `.cell-right`; `.pager` `.pager__btn` `.pager__pages`
`.pager__page` `.pager__ellipsis` `.pager__status`

**Misc** `.avatar` (`--xs|sm|md|lg`, `--accent|inverse`), `.skeleton`,
`.empty` `.empty__icon` `.empty__title` `.empty__text` `.empty__action`,
`.error-state` `.error-state__icon`, `.switch` `.switch__thumb`,
`.logo` `.logo__mark` `.logo__word`, `.theme-toggle`

**Marketing chrome** `.site-header` `.site-header__bar` `.site-nav`
`.site-nav__link` `.site-actions` `.site-actions__github|signin|cta`
`.site-menu-btn` `.mobile-menu` `.mobile-menu__head|nav|link|index|label|arrow|actions|note`
`.site-footer` `.site-footer__grid|brand|statement|blurb|newsletter|source|status|cols|bottom|meta|rule|disclaimer|marquee|marquee-word`
`.footer-col__title` `.status-dot`

## Adding page CSS

Append to your assigned stylesheet only. Prefix page blocks with the page name
to avoid collisions (`home-`, `about-`, `feat-`, `price-`, `sec-`, `biz-`,
`res-`, `blog-`, `post-`, `contact-`, `auth-`, `dash-`).

Keep declarations grouped and commented:

```css
/* Pricing hero ----------------------------------------------------------- */
.pricing-hero { padding: calc(var(--nav-h) + 4rem) 0 2.5rem; }
.pricing-hero__title { font-size: var(--display-lg); max-width: 18ch; }
@media (min-width: 768px) { .pricing-hero { padding-top: 9rem; } }
```

## Definition of done for a workstream

- Every assigned TSX file contains no Tailwind utility class.
- Every class used is defined either in the shared CSS or in your stylesheet.
- Responsive behaviour is covered at 390px, 768px and 1440px.
- Dark mode works purely through the token variables (no `dark:` classes).
- `rg "className=\"[^\"]*(flex|grid|text-|bg-|p-|m-|rounded-|border-)"` on your
  files returns nothing that is a Tailwind utility.
- Content, logic, ARIA and behaviour are unchanged.
