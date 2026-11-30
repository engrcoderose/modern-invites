"use client";

import type { ComponentProps } from "react";
import SharedScrollReveal from "../../../components/landing/ScrollReveal";

export default function ScrollReveal(props: ComponentProps<typeof SharedScrollReveal>) {
  return <SharedScrollReveal duration={1.7} distance={26} {...props} />;
}
