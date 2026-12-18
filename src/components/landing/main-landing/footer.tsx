import Image from "next/image";
import Link from "next/link";

const FOOTER_LINKS: [string, string[]][] = [
  ["Exams", ["UPSC", "SSC CGL", "IBPS PO", "RRB NTPC", "NEET"]],
  ["Platform", ["Browse Tests", "Leaderboard", "Analytics", "Pricing"]],
  ["Company", ["About", "Blog", "Privacy", "Terms"]],
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-5 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              {/* <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-black">
                <span className="text-xs font-bold text-white">T</span>
              </div>
              <span className="text-base font-bold text-black">Prathmik</span> */}
               <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <Image src="/images/logo/logo_1.png" alt="Prathamik" width={150} height={40} priority />
        </Link>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-slate-500">
              Real mock tests for real exams. Built for India's competitive exam aspirants.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-8 text-sm">
            {FOOTER_LINKS.map(([heading, items]) => (
              <div key={heading}>
                <p className="mb-3 font-semibold text-black">{heading}</p>
                {items.map((e) => (
                  <p key={e} className="mb-1.5 cursor-pointer text-slate-500 hover:text-black">{e}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-slate-200 pt-5 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Prathmik. All rights reserved.
        </div>
      </div>
    </footer>
  );
}