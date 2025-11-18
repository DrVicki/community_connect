import PageHeader from '@/components/page-header';
import { resources } from '@/lib/mock-data';
import ResourceCard from '@/components/resource-card';

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        title="Shared Resources"
        description="Explore documents, links, tools, and other resources shared by community members."
      />
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {resources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      </div>
    </>
  );
}
