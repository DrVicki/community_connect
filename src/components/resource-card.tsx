import Image from 'next/image';
import { Book, Code, Link as LinkIcon, Video, User } from 'lucide-react';
import type { Resource } from '@/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { users } from '@/lib/mock-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from './ui/button';

type ResourceCardProps = {
  resource: Resource;
};

const resourceIcons = {
  document: <Book className="h-4 w-4" />,
  link: <LinkIcon className="h-4 w-4" />,
  video: <Video className="h-4 w-4" />,
  code: <Code className="h-4 w-4" />,
};

export default function ResourceCard({ resource }: ResourceCardProps) {
  const author = users.find((user) => user.id === resource.authorId);

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <Link href={resource.url} target="_blank">
        <div className="relative h-48 w-full">
          <Image
            src={resource.thumbnail.imageUrl}
            alt={resource.title}
            data-ai-hint={resource.thumbnail.imageHint}
            fill
            className="object-cover"
          />
        </div>
      </Link>
      <CardHeader>
        <div className="flex justify-between items-start">
            <CardTitle className="font-headline line-clamp-2">{resource.title}</CardTitle>
            <Badge variant="secondary" className="capitalize shrink-0 ml-2">
                {resourceIcons[resource.type]}
                <span className="ml-1">{resource.type}</span>
            </Badge>
        </div>
        <CardDescription className="line-clamp-2 pt-2">
          {resource.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow" />
      <CardFooter>
        {author && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Avatar className="h-6 w-6">
              <AvatarImage src={author.avatar.imageUrl} alt={author.name} />
              <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span>{author.name}</span>
          </div>
        )}
        <Button asChild variant="link" className="ml-auto text-primary">
            <Link href={resource.url} target="_blank">
                View
            </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
