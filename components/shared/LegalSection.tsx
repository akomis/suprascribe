import type { ReactNode } from 'react'

/** One numbered clause or topic on the terms, privacy and safety pages. */
export function LegalSection({
  title,
  icon,
  as: Heading = 'h3',
  children,
}: {
  title: ReactNode
  icon?: ReactNode
  as?: 'h2' | 'h3'
  children: ReactNode
}) {
  return (
    <section>
      <Heading
        className={icon ? 'text-lg font-semibold flex items-center gap-2' : 'text-lg font-semibold'}
      >
        {icon}
        {title}
      </Heading>
      {children}
    </section>
  )
}
