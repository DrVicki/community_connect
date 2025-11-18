import PageHeader from '@/components/page-header';
import { events } from '@/lib/mock-data';
import EventCard from '@/components/event-card';

export default function EventsPage() {
  return (
    <>
      <PageHeader
        title="Community Events"
        description="Find and join events happening in our community. Get involved and meet new people!"
      />
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </>
  );
}
