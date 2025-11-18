import { currentUser, resources, events } from '@/lib/mock-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Mail, PenSquare } from 'lucide-react';
import ProfileForm from '@/components/profile-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import EventCard from '@/components/event-card';
import ResourceCard from '@/components/resource-card';

export default function ProfilePage() {
  const userResources = resources.filter(
    (resource) => resource.authorId === currentUser.id
  );
  const userEvents = events.filter(
    (event) => event.organizerId === currentUser.id
  );

  return (
    <>
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="md:col-span-1">
            <Card>
              <CardHeader className="items-center text-center">
                <Avatar className="h-32 w-32 border-4 border-primary">
                  <AvatarImage
                    src={currentUser.avatar.imageUrl}
                    alt={currentUser.name}
                  />
                  <AvatarFallback className="text-4xl">
                    {currentUser.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <CardTitle className="pt-4 text-2xl font-headline">
                  {currentUser.name}
                </CardTitle>
                <CardDescription className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  {currentUser.email}
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground">{currentUser.bio}</p>
                <div className="mt-4">
                  <h4 className="font-semibold">Interests</h4>
                  <div className="mt-2 flex flex-wrap justify-center gap-2">
                    {currentUser.interests.map((interest) => (
                      <Badge key={interest} variant="secondary">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="mt-4">
                  <h4 className="font-semibold">Skills</h4>
                  <div className="mt-2 flex flex-wrap justify-center gap-2">
                    {currentUser.skills.map((skill) => (
                      <Badge key={skill} variant="outline">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="md:col-span-2">
            <Tabs defaultValue="activity">
              <TabsList>
                <TabsTrigger value="activity">Activity</TabsTrigger>
                <TabsTrigger value="edit-profile">Edit Profile</TabsTrigger>
              </TabsList>
              <TabsContent value="activity" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>My Activity</CardTitle>
                    <CardDescription>
                      Resources you've shared and events you're organizing.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-2">My Resources</h3>
                      {userResources.length > 0 ? (
                        <div className="grid gap-4 sm:grid-cols-2">
                          {userResources.map(r => <ResourceCard key={r.id} resource={r} />)}
                        </div>
                      ) : (
                        <p className="text-muted-foreground">You haven't shared any resources yet.</p>
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">My Events</h3>
                      {userEvents.length > 0 ? (
                         <div className="grid gap-4 sm:grid-cols-2">
                          {userEvents.map(e => <EventCard key={e.id} event={e} />)}
                        </div>
                      ) : (
                        <p className="text-muted-foreground">You are not organizing any events.</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="edit-profile" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Edit Your Profile</CardTitle>
                    <CardDescription>
                      Keep your information up to date for the community.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ProfileForm user={currentUser} />
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </>
  );
}
