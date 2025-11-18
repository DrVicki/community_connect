import PageHeader from '@/components/page-header';
import { announcements } from '@/lib/mock-data';
import AnnouncementItem from '@/components/announcement-item';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AnnouncementsPage() {
  return (
    <>
      <PageHeader
        title="Community Announcements"
        description="Stay up-to-date with the latest news and updates from the community."
      />
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle>All Announcements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {announcements.map((announcement) => (
                <AnnouncementItem
                  key={announcement.id}
                  announcement={announcement}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
