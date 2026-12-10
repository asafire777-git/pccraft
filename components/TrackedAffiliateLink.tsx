'use client';

import React from 'react';
import { trackAffiliateClick, AffiliatePlatform, AffiliateZone } from '@/lib/gtag';

interface TrackedAffiliateLinkProps {
  href: string;
  platform: AffiliatePlatform;
  zone: AffiliateZone;
  itemId?: string;
  itemName?: string;
  price?: number;
  category?: string;
  className?: string;
  title?: string;
  children: React.ReactNode;
}

export default function TrackedAffiliateLink({
  href,
  platform,
  zone,
  itemId,
  itemName,
  price,
  category,
  className,
  title,
  children,
}: TrackedAffiliateLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer nofollow"
      title={title}
      className={className}
      onClick={() =>
        trackAffiliateClick({
          platform,
          zone,
          itemId,
          itemName,
          price,
          category,
        })
      }
    >
      {children}
    </a>
  );
}
