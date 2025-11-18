import Link from 'next/link';
import {
  ArrowRight,
  Book,
  Calendar,
  Megaphone,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  announcements,
  events,
  resources,
  currentUser,
} from '@/lib/mock-data';
import AiSuggestions from '@/components/ai-suggestions';
import AnnouncementItem from '@/components/announcement-item';
import EventCard from '@/components/event-card';
import ResourceCard from '@/components/resource-card';

export default function Home() {
  const recentAnnouncements = announcements.slice(0, 3);
  const upcomingEvents = events.slice(0, 3);
  const recentResources = resources.slice(0, 3);

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl font-headline">
          Welcome to <span className="text-primary">CommunityConnect</span>
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl">
          Connect, share, and grow with your community. Discover resources, join
          events, and stay updated with the latest announcements.
        </p>
      </section>

      <section className="mb-12">
        <AiSuggestions />
      </section>

      <section>
        <h2 className="mb-6 text-3xl font-bold tracking-tight text-center font-headline">
          What's New
        </h2>
        <Tabs defaultValue="announcements" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-2xl mx-auto">
            <TabsTrigger value="announcements">
              <Megaphone className="mr-2 h-4 w-4" />
              Announcements
            </TabsTrigger>
            <TabsTrigger value="events">
              <Calendar className="mr-2 h-4 w-4" />
              Events
            </TabsTrigger>
            <TabsTrigger value="resources">
              <Book className="mr-2 h-4 w-4" />
              Resources
            </TabsTrigger>
          </TabsList>
          <TabsContent value="announcements" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Announcements</CardTitle>
                <CardDescription>
                  Stay in the loop with the latest news.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentAnnouncements.map((announcement) => (
                  <AnnouncementItem
                    key={announcement.id}
                    announcement={announcement}
                  />
                ))}
                <Button variant="outline" asChild className="mt-4">
                  <Link href="/announcements">
                    View All Announcements <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="events" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Events</CardTitle>
                <CardDescription>
                  Join community gatherings and activities.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {upcomingEvents.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
                <div className="mt-6 text-center">
                  <Button variant="outline" asChild>
                    <Link href="/events">
                      View All Events <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="resources" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>New Resources</CardTitle>
                <CardDescription>
                  Explore documents, links, and tools shared by the community.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {recentResources.map((resource) => (
                    <ResourceCard key={resource.id} resource={resource} />
                  ))}
                </div>
                <div className="mt-6 text-center">
                  <Button variant="outline" asChild>
                    <Link href="/resources">
                      View All Resources <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
}
