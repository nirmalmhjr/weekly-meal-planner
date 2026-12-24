import Link from 'next/link'
import credits from '@/data/photo-credits.json'

export default function CreditsPage() {
  return (
    <main className="mx-auto max-w-3xl p-4 lg:p-7">
      <Link href="/" className="inline-flex min-h-11 items-center underline">
        Back to the planner
      </Link>
      <h1 className="mt-2 mb-3">Photo credits</h1>
      <p className="mb-5 text-text-muted">
        All photos are from Flickr, cropped to a square and made smaller, and used under the{' '}
        <a href="https://creativecommons.org/licenses/by/2.0/" className="underline">
          CC BY 2.0 licence
        </a>
        .
      </p>
      <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {Object.entries(credits).map(([id, credit]) => (
          <li key={id}>
            <a href={credit.link} className="underline">
              {credit.title}
            </a>{' '}
            by {credit.author}
          </li>
        ))}
      </ul>
    </main>
  )
}