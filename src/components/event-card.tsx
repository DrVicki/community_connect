import Image from 'next/image';
import { Calendar, MapPin, User, Users } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import type { Event } from '@/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { users } from '@/lib/mock-data';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

type EventCardProps = {
  event: Event;
};

export default function EventCard({ event }: EventCardProps) {
  const organizer = users.find((user) => user.id === event.organizerId);

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <div className="relative h-48 w-full">
        <Image
          src={event.image.imageUrl}
          alt={event.title}
          data-ai-hint={event.image.imageHint}
          fill
          className="object-cover"
        />
      </div>
      <CardHeader>
        <CardTitle className="font-headline">{event.title}</CardTitle>
        <CardDescription className="flex items-center gap-2 pt-2">
          <Calendar className="h-4 w-4" />
          <span>
            {format(parseISO(event.date), 'EEEE, MMMM d, yyyy')} at {event.time}
          </span>
        </CardDescription>
        <CardDescription className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          <span>{event.location}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground line-clamp-3">
          {event.description}
        </p>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
           <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Users className="mr-1.5 h-4 w-4" />
                  {event.rsvps.length} attending
                </div>
              </TooltipTrigger>
              <TooltipContent>
                {organizer && <p>Organized by {organizer.name}</p>}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <Button className="bg-accent text-accent-foreground hover:bg-accent/90">RSVP</Button>
      </CardFooter>
    </Card>
  );
}
