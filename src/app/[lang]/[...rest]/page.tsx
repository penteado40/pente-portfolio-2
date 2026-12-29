import { notFound } from "next/navigation";

// Any address without a page of its own, so the 404 renders inside the root
// layout, in the visitor's language (see ../not-found.tsx).
export default function UnknownPage() {
  notFound();
}
