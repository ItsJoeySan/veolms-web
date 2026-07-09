import Link from "next/link";
import { Button } from "../primitives/Button";

export function HeroSection() {
  return (
    <section className="bg-indigo-ink selection:bg-frost selection:text-indigo-ink">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-20 md:py-32">
        <div className="flex flex-col items-start gap-8 max-w-4xl">
          <div className="flex flex-col items-start gap-6">
            <span className="text-eyebrow font-[500] text-pure-white/80 uppercase tracking-[0.1em]">
              Learning platform
            </span>
            <h1 className="text-[clamp(40px,8vw,80px)] font-[500] text-pure-white leading-[0.9] -tracking-[clamp(-1.2px,-0.03em,-2.4px)]">
              Master modern technology and build your career
            </h1>
            <p className="text-[clamp(18px,2.2vw,22px)] font-[400] text-pure-white/70 leading-[1.18] max-w-2xl">
              Hands-on courses built by industry experts. From fundamentals to
              advanced topics, learn at your own pace and earn certifications
              that advance your career.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            <Link href="/register" className="w-full sm:w-auto">
              <Button
                variant="filled"
                className="w-full sm:w-auto bg-white/90  hover:bg-white"
              >
                Get started
              </Button>
            </Link>
            <Link href="/login" className="w-full sm:w-auto">
              <Button variant="ghost" className="w-full sm:w-auto text-white/80 hover:text-white">
                Sign in with your account &rarr;
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
