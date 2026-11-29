// Shown for any address that doesn't exist: says so plainly and lists every page
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap">
      <div className="page-head">
        <div className="eyebrow">404</div>
        <h1>Page not found</h1>
        <p>This address doesn&apos;t exist. The page may have moved, or the link has a typo. Every page on the site:</p>
      </div>
      <div className="prose">
        <ul>
          <li><Link href="/">Home</Link>: What Evalgate does and the latest gate result</li>
          <li><Link href="/gate">The gate</Link>: Three real changes to a support chatbot and what the gate decided</li>
          <li><Link href="/runs">Answers</Link>: Every answer from every version of the demo bot, with each check&apos;s result</li>
          <li><Link href="/judge">Judge check</Link>: How closely the AI judge agrees with human grades</li>
          <li><Link href="/bot">The bot</Link>: The demo store policy, prompts and four bot versions</li>
          <li><Link href="/playground">Playground</Link>: Try Evalgate&apos;s checks on your own answers in the browser</li>
          <li><Link href="/docs">Docs</Link>: Install, write a suite, gate it in CI and calibrate an AI judge</li>
        </ul>
      </div>
    </div>
  );
}
