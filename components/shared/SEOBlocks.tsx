import { Check, X } from 'lucide-react'
import type { ReactNode } from 'react'

/** Building blocks shared by the (seo) landing pages. */

interface SEOFeature {
  icon: ReactNode
  title: string
  description: string
}

export function SEOFeatureGrid({ features }: { features: SEOFeature[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {features.map((feature) => (
        <div key={feature.title} className="space-y-2 p-4 border rounded-lg">
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">{feature.icon}</span>
            <h3 className="font-semibold">{feature.title}</h3>
          </div>
          <p className="text-sm text-muted-foreground">{feature.description}</p>
        </div>
      ))}
    </div>
  )
}

export function SEOChecklist({
  title,
  items,
  footnote,
}: {
  title: string
  items: ReactNode[]
  footnote?: ReactNode
}) {
  return (
    <div className="border rounded-lg p-5 space-y-3">
      <h3 className="font-semibold">{title}</h3>
      <ul className="text-sm text-muted-foreground space-y-1.5">
        {items.map((item, i) => (
          <li key={i}>• {item}</li>
        ))}
      </ul>
      {footnote && <p className="text-xs text-muted-foreground pt-1">{footnote}</p>}
    </div>
  )
}

interface SEOComparisonRow {
  feature: string
  suprascribe: boolean
  suprascribeNote: string
  other: boolean
  otherNote: string
}

function Mark({ yes, note, primary }: { yes: boolean; note: string; primary: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1">
      {yes ? (
        <Check className={primary ? 'h-4 w-4 text-primary' : 'h-4 w-4 text-muted-foreground/60'} />
      ) : (
        <X
          className={
            primary ? 'h-4 w-4 text-muted-foreground/50' : 'h-4 w-4 text-muted-foreground/30'
          }
        />
      )}
      <span className="text-xs text-muted-foreground text-center">{note}</span>
    </div>
  )
}

export function SEOComparisonTable({
  rows,
  otherLabel,
}: {
  rows: SEOComparisonRow[]
  otherLabel: string
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b">
            <th className="text-left py-3 pr-4 font-medium">Feature</th>
            <th className="text-center py-3 px-4 font-medium">Suprascribe</th>
            <th className="text-center py-3 px-4 font-medium text-muted-foreground">
              {otherLabel}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.feature} className="border-b last:border-0">
              <td className="py-3 pr-4 font-medium">{row.feature}</td>
              <td className="py-3 px-4">
                <Mark yes={row.suprascribe} note={row.suprascribeNote} primary />
              </td>
              <td className="py-3 px-4">
                <Mark yes={row.other} note={row.otherNote} primary={false} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
