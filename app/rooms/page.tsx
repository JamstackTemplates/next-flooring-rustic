import type { Metadata } from 'next';
import { ChalkLineDivider } from '../../components/art/showroom-art';
import { PageHead } from '../../components/page-head';
import { RoomsBoard } from '../../components/rooms-board';
import { SiteLink } from '../../components/site-link';
import { floors } from '../../content/floors';
import { rooms } from '../../content/rooms';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Rooms',
  description:
    'Finished timber, vinyl and carpet installations pinned to our site board, showing room type, floor area, lay pattern and days on site.',
  alternates: { canonical: absoluteUrl('/rooms/') },
};

export default function RoomsPage() {
  return (
    <>
      <PageHead eyebrow="Finished installs" title="Laid and lived in" art="rooms">
        <p>
          Every room below was measured, prepared and laid by our own crew. Filter by room type to
          see how each floor sits in place.
        </p>
      </PageHead>

      <RoomsBoard rooms={rooms} floors={floors} />

      <section className="bg-accent band-juniper band-closing deco-host mt-16 py-14 text-on-accent">
        <div className="deco deco-chevrons text-white opacity-[0.09]" aria-hidden="true" />
        <div className="wrap">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <ChalkLineDivider className="mb-3 max-w-xs opacity-75" />
              <h2 className="text-3xl text-on-accent">Seen a room that feels like yours?</h2>
              <p className="mt-2 max-w-xl text-on-accent/90">
                Mention the floor name in your enquiry and we'll arrange a time to measure your
                rooms.
              </p>
            </div>
            <SiteLink href="/contact/" className="button button-on-juniper shrink-0">
              Ask for this floor
            </SiteLink>
          </div>
        </div>
      </section>
    </>
  );
}
