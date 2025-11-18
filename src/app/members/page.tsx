import PageHeader from '@/components/page-header';
import { users } from '@/lib/mock-data';
import UserCard from '@/components/user-card';

export default function MembersPage() {
  return (
    <>
      <PageHeader
        title="Community Members"
        description="Connect with other members of our community. Find people with similar interests and skills."
      />
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      </div>
    </>
  );
}
