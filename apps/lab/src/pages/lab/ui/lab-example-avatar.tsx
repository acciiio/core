"use client";

import { Avatar, AvatarGroup } from "@acciiio/ui/avatar";

export const LabExampleAvatar = () => {
  return (
    <div className="flex items-center gap-6">
      <Avatar size="lg" name="Hana Kim" />
      <AvatarGroup>
        <Avatar name="Yuna Seo" />
        <Avatar name="Mina Park" />
        <Avatar name="Two more" fallback="+2" />
      </AvatarGroup>
    </div>
  );
};
