import Link from "next/link";
import { Tile } from "@/components/Tile";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-start py-24">
      <div className="flex gap-2" aria-hidden>
        <Tile tone="blue" shape="ring" size={56} />
        <Tile shape="ring" size={56} />
        <Tile tone="red" shape="ring" size={56} />
      </div>
      <h1 className="h-display mt-8">This page is missing.</h1>
      <p className="mt-4 max-w-md text-lg text-muted">
        The link may be old, or the event may have moved. The pages below are a good place to start again.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Go home
        </Link>
        <Link href="/events" className="btn btn-outline">
          See events
        </Link>
      </div>
    </div>
  );
}
