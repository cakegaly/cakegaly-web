import { ProfileCard } from '@/components/shared/profile-card';
import { BlogList } from '@/features/blog/components/blog-list';

export const dynamic = 'force-static';
export const revalidate = false;

export default async function IndexPage() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="container-wrapper">
        <div className="container py-16">
          <div className="flex flex-col gap-8">
            <ProfileCard />
            <BlogList withZenn />
          </div>
        </div>
      </div>
    </div>
  );
}
