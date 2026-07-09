"use client";

import Link from "next/link";
import { Button } from "../_components/primitives/Button";
import { Input } from "../_components/primitives/Input";
import { NavigationBar } from "../_components/layout/NavigationBar";
import { Footer } from "../_components/layout/Footer";
import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <>
      <NavigationBar />
      <main className="flex-1 flex items-center justify-center px-6 py-24">
        <div className="w-full max-w-[420px] flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <h1 className="text-heading font-[500] text-midnight-ink leading-[1.14] -tracking-[0.56px]">
              Create your account
            </h1>
            <p className="text-body font-[400] text-graphite">
              Start learning with 50+ free courses.
            </p>
          </div>

          <form
            className="flex flex-col gap-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <Input
              label="Full name"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              label="Email"
              type="email"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              label="Password"
              type="password"
              placeholder="Minimum 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button variant="filled" className="w-full justify-center mt-2 text-white">
              Create account
            </Button>
          </form>

          <div className="flex items-center gap-4">
            <hr className="flex-1 border-0 h-px bg-lavender-border" />
            <span className="text-caption font-[400] text-deep-violet">or</span>
            <hr className="flex-1 border-0 h-px bg-lavender-border" />
          </div>

          <Button variant="ghost" className="w-full justify-center border border-lavender-border rounded-[28px]">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="4" />
              <path d="M21.5 12H12" />
            </svg>
            Sign up with Google
          </Button>

          <p className="text-body-sm font-[400] text-graphite text-center">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-midnight-ink underline underline-offset-2 hover:text-graphite transition-colors font-[500]"
            >
              Log in
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
