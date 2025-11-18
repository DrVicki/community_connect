import type { User } from '@/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

type UserCardProps = {
  user: User;
};

export default function UserCard({ user }: UserCardProps) {
  return (
    <Card className="text-center transition-all hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="items-center">
        <Avatar className="h-24 w-24 border-2 border-primary">
          <AvatarImage src={user.avatar.imageUrl} alt={user.name} />
          <AvatarFallback className="text-3xl">
            {user.name.charAt(0)}
          </AvatarFallback>
        </Avatar>
      </CardHeader>
      <CardContent>
        <CardTitle className="font-headline">{user.name}</CardTitle>
        <CardDescription className="mt-2 line-clamp-2">
          {user.bio}
        </CardDescription>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {user.interests.slice(0, 3).map((interest) => (
            <Badge key={interest} variant="secondary">
              {interest}
            </Badge>
          ))}
        </div>
        <Button asChild className="mt-6" variant="outline">
          <Link href="/profile">View Profile</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
