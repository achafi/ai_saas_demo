"use client"

import Link from 'next/link';
import { SignInButton, SignedIn, SignedOut, UserButton } from '@clerk/nextjs';

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-violet-700 via-indigo-700 to-sky-600 px-6 py-20 text-white">
      <div className="absolute left-6 top-6 text-xl font-bold tracking-tight sm:left-10 sm:top-8">
        IdeaGen
      </div>

      <SignedIn>
        <div className="absolute right-6 top-6 sm:right-10 sm:top-8">
          <UserButton afterSignOutUrl="/" />
        </div>
      </SignedIn>

      <section className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-sky-100">
          AI-powered ideas
        </p>
        <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl">
          Generate Your Next
          <br />
          Big Business Idea
        </h1>
        <p className="mx-auto mb-10 mt-6 max-w-2xl text-lg leading-8 text-indigo-100 sm:text-xl">
          Harness the power of AI to discover innovative business opportunities tailored for the AI agent economy
        </p>

        <SignedOut>
          <SignInButton mode="modal">
            <button className="rounded-full bg-white px-8 py-4 text-lg font-semibold text-indigo-700 shadow-xl shadow-indigo-950/20 transition hover:-translate-y-0.5 hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              Get Started Free
            </button>
          </SignInButton>
        </SignedOut>
        <SignedIn>
          <Link
            href="/product"
            className="rounded-full bg-white px-8 py-4 text-lg font-semibold text-indigo-700 shadow-xl shadow-indigo-950/20 transition hover:-translate-y-0.5 hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Generate Ideas Now
          </Link>
        </SignedIn>
      </section>
    </main>
  );
}
