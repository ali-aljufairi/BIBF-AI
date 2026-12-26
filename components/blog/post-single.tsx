import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Backlinks from "../misc/backlinks";
import PostBody from "./post-body";
import { formatDate, slugifyCategory } from "../../lib/format";

type Props = {
  title: string;
  content: string;
  date?: string;
  category: string;
  minutes: number;
  dek: string | null;
  isPost: boolean;
  backlinks: {
    [k: string]: {
      title: string;
      excerpt: string;
    };
  };
};

function PostSingle({ title, date, category, minutes, dek, isPost, content, backlinks }: Props) {
  const hasBacklinks = Object.keys(backlinks).length > 0;
  const back = isPost ? { href: "/blog", label: "All posts" } : { href: "/notes", label: "All notes" };

  return (
    <article>
      <header className="border-b border-rule">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <Link
            href={back.href}
            className="inline-flex items-center gap-1.5 text-sm text-subtle transition hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" /> {back.label}
          </Link>
          <div className="mt-4">
            <h1 className="mt-4 text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-ink sm:text-5xl md:text-6xl">
              {title}
            </h1>
            {dek && <p className="mt-5 text-xl leading-snug text-subtle">{dek}</p>}
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-subtle">
              {isPost ? (
                <p className="text-cobalt">{category === "Notes" ? "Essay" : category}</p>
              ) : (
                <Link href={`/notes?topic=${slugifyCategory(category)}`} className="text-cobalt transition hover:text-ink">
                  {category}
                </Link>
              )}
              {date && (
                <time dateTime={date} className="tabular">
                  {formatDate(date)}
                </time>
              )}
              <span className="tabular">{minutes} min read</span>
              <span>Ali Aljufairi</span>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-16 px-4 pt-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="min-w-0">
          <PostBody content={content} />
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          {hasBacklinks && (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <h2 className="font-semibold sm:col-span-2 lg:col-span-1">Linked from</h2>
              <Backlinks backlinks={backlinks} />
            </div>
          )}
          <Link
            href={back.href}
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-cobalt hover:underline"
          >
            <ArrowLeft className="h-4 w-4" /> Back to {back.label.toLowerCase()}
          </Link>
        </aside>
      </div>
    </article>
  );
}

export default PostSingle;
