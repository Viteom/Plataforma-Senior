import type { Metadata } from "next";

import { EditorHistoria } from "@/components/web/recorrido/talento";

export const metadata: Metadata = { title: "Tu historia" };

export default function Historia() {
  return <EditorHistoria />;
}
