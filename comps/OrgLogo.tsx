import Image from 'next/image';
import { type Organization, orgAvatar } from '@/lib/organizations';
import { cn } from '@/lib/utils';

const shape = 'h-12 w-12 shrink-0 rounded-[0.875rem] border';

type Props = { org: Pick<Organization, 'github' | 'logo'>; className?: string };

export default function OrgLogo({ org, className }: Props) {
  const src = org.github ? orgAvatar(org.github) : org.logo;
  if (!src) return <span className={cn(shape, 'bg-muted', className)} />;
  return (
    <Image
      src={src}
      alt=""
      width={48}
      height={48}
      unoptimized
      className={cn(shape, 'bg-white object-contain', className)}
    />
  );
}
