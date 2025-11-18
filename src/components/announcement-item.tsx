import type { Announcement } from '@/types';
import { users } from '@/lib/mock-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { format, parseISO } from 'date-fns';

type AnnouncementItemProps = {
  announcement: Announcement;
};

export default function AnnouncementItem({ announcement }: AnnouncementItemProps) {
  const author = users.find((user) => user.id === announcement.authorId);

  return (
    <div className="flex items-start space-x-4 rounded-lg p-4 transition-colors hover:bg-secondary/50">
      {author && (
        <Avatar className="h-10 w-10 border">
          <AvatarImage src={author.avatar.imageUrl} alt={author.name} />
          <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
        </Avatar>
      )}
      <div className="flex-1">
        <div className="flex items-center justify-between">
            <h4 className="font-semibold">{announcement.title}</h4>
            <time className="text-sm text-muted-foreground">
                {format(parseISO(announcement.createdAt), 'MMM d, yyyy')}
            </time>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          {announcement.content}
        </p>
        {author && (
            <p className="mt-2 text-xs text-muted-foreground">
                Posted by {author.name}
            </p>
        )}
      </div>
    </div>
  );
}
