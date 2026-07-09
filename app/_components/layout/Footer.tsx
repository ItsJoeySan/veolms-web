import Link from "next/link";

const footerColumns = [
  {
    title: "Product",
    links: [
      { href: "#", label: "Courses" },
      { href: "#", label: "Pricing" },
      { href: "#", label: "For teams" },
      { href: "#", label: "Mobile app" },
    ],
  },
  {
    title: "Platform",
    links: [
      { href: "#", label: "Progress" },
      { href: "#", label: "Certificates" },
      { href: "#", label: "Community" },
      { href: "#", label: "API" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "#", label: "Blog" },
      { href: "#", label: "Tutorials" },
      { href: "#", label: "Documentation" },
      { href: "#", label: "Help center" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "#", label: "About us" },
      { href: "#", label: "Careers" },
      { href: "#", label: "Contact" },
      { href: "#", label: "Press" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-indigo-ink selection:bg-frost selection:text-indigo-ink mt-20 md:mt-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-16">
          {footerColumns.map((col) => (
            <div key={col.title} className="flex flex-col gap-6">
              <span className="text-caption font-[500] text-pure-white/70 uppercase tracking-[0.1em]">
                {col.title}
              </span>
              <ul className="flex flex-col gap-4">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-body-sm font-[400] text-pure-white/70 hover:text-pure-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <hr className="border-0 h-px bg-deep-violet my-12" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <Link
            href="/"
            className="text-body font-[500] text-periwinkle-wash"
          >
            VeoLMS
          </Link>
          <p className="text-body-sm font-[400] text-periwinkle-wash">
            &copy; {new Date().getFullYear()} VeoLMS. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
