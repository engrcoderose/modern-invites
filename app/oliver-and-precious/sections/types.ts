import type { ReactNode } from "react";

export type InvitationPage = {
  id: string;
  label: string;
  tone?: "butter" | "celery" | "sage" | "blush" | "lavender" | "woodland" | "ivory" | "lace" | "white" | "off-white";
  content: ReactNode;
};
export type InvitationActions = {
  copyHashtag: () => Promise<void>;
  copied: boolean;
  copyError: boolean;
};

