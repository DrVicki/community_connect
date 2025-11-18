'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import PageHeader from '@/components/page-header';
import { users, resources, events } from '@/lib/mock-data';
import UserCard from '@/components/user-card';
import ResourceCard from '@/components/resource-card';
import EventCard from '@/components/event-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';

  const lowercasedQuery = query.toLowerCase();

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(lowercasedQuery) ||
      user.interests.some((i) => i.toLowerCase().includes(lowercasedQuery)) ||
      user.skills.some((s) => s.toLowerCase().includes(lowercasedQuery))
  );

  const filteredResources = resources.filter(
    (resource) =>
      resource.title.toLowerCase().includes(lowercasedQuery) ||
      resource.description.toLowerCase().includes(lowercasedQuery)
  );

  const filteredEvents = events.filter(
    (event) =>
      event.title.toLowerCase().includes(lowercasedQuery) ||
      event.description.toLowerCase().includes(lowercasedQuery)
  );
  
  const totalResults = filteredUsers.length + filteredResources.length + filteredEvents.length;

  return (
    <>
      <PageHeader
        title={`Search Results for "${query}"`}
        description={`${totalResults} results found. Explore members, resources, and events.`}
      />
      <div className="container mx-auto px-4 py-8">
        {totalResults > 0 ? (
          <Tabs defaultValue="members" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="members">Members ({filteredUsers.length})</TabsTrigger>
              <TabsTrigger value="resources">Resources ({filteredResources.length})</TabsTrigger>
              <TabsTrigger value="events">Events ({filteredEvents.length})</TabsTrigger>
            </TabsList>
            <TabsContent value="members" className="mt-6">
              {filteredUsers.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {filteredUsers.map((user) => (
                    <UserCard key={user.id} user={user} />
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground">No members found.</p>
              )}
            </TabsContent>
            <TabsContent value="resources" className="mt-6">
              {filteredResources.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredResources.map((resource) => (
                    <ResourceCard key={resource.id} resource={resource} />
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground">No resources found.</p>
              )}
            </TabsContent>
            <TabsContent value="events" className="mt-6">
              {filteredEvents.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredEvents.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground">No events found.</p>
              )}
            </TabsContent>
          </Tabs>
        ) : (
          <div className="text-center py-16">
            <h2 className="text-2xl font-semibold">No Results Found</h2>
            <p className="mt-2 text-muted-foreground">Try adjusting your search terms or exploring the different sections of our community.</p>
          </div>
        )}
      </div>
    </>
  );
}


export default function SearchPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SearchResults />
        </Suspense>
    )
}
