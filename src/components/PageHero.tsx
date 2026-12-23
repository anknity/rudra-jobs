interface JumpLink {
  label: string
  href: string
}

interface PageHeroProps {
  eyebrow: string
  title: string
  subtitle: string
  jumpLinks?: JumpLink[]
}

export function PageHero({ eyebrow, title, subtitle, jumpLinks }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="page-hero-inner">
          <span className="eyebrow-pill">{eyebrow}</span>
          <h1 className="page-hero-title">{title}</h1>
          <p className="page-hero-subtitle">{subtitle}</p>
          {jumpLinks && jumpLinks.length > 0 && (
            <div className="page-jump-links" aria-label="Section shortcuts">
              {jumpLinks.map((link) => (
                <a key={link.href} href={link.href} className="page-jump-pill">
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
