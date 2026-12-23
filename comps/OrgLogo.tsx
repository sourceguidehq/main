import Image from 'next/image';
import { type Organization, orgAvatar } from '@/lib/organizations';

export default function OrgLogo({ org }: { org: Pick<Organization, 'github' | 'logo'> }) {
  const src = org.github ? orgAvatar(org.github) : org.logo;
  if (!src) return <span className="h-10 w-10 shrink-0 rounded-md border bg-muted" />;
  return (
    <Image
      src={src}
      alt=""
      width={40}
      height={40}
      unoptimized
      className="h-10 w-10 shrink-0 rounded-md border bg-white object-contain"
    />
  );
}
