import { LiftedPlankArt } from '../components/art/showroom-art';
import { SiteLink } from '../components/site-link';

export default function NotFound() {
  return (
    <section className="wrap py-16 lg:py-24">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <LiftedPlankArt className="w-full max-w-md" />
        <p className="eyebrow mt-8">404 · Page not found</p>
        <h1 className="mt-2 text-4xl text-ink sm:text-5xl">That board's been lifted.</h1>
        <p className="mt-4 max-w-md text-base text-muted">
          The page you looked for isn't here anymore. Pick a tag below to get back to the
          showroom.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <SiteLink
            href="/"
            className="bg-kraft-grain kraft-tag-card stencil inline-flex items-center gap-2 rounded-[3px] border-2 border-ink px-5 py-3 text-sm font-bold text-ink no-underline"
          >
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full border border-ink bg-bg" />
            Home
          </SiteLink>
          <SiteLink
            href="/floors/"
            className="bg-kraft-grain kraft-tag-card stencil inline-flex items-center gap-2 rounded-[3px] border-2 border-ink px-5 py-3 text-sm font-bold text-ink no-underline"
          >
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full border border-ink bg-bg" />
            Floors
          </SiteLink>
          <SiteLink
            href="/contact/"
            className="bg-kraft-grain kraft-tag-card stencil inline-flex items-center gap-2 rounded-[3px] border-2 border-ink px-5 py-3 text-sm font-bold text-ink no-underline"
          >
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full border border-ink bg-bg" />
            Contact
          </SiteLink>
        </div>
      </div>
    </section>
  );
}
