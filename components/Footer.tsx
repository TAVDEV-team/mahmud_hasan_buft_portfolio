
export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-mist">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-center sm:px-8 md:flex-row md:text-left lg:px-12">
        <p className="text-xs text-muted/60">
          © {new Date().getFullYear()} Md Mahmud Hasan Bhuiyan. All rights reserved.
        </p>
        <a
          href="https://tavdev.com/"
          target="_blank"
          rel="noopener noreferrer nofollow"
          aria-label="TAV DEV — Website development and SEO"
          className="group text-xs text-muted/60 transition-colors hover:text-ink"
        >
          Website development &amp; SEO by{" "}
          <span className="font-semibold text-accent transition-colors group-hover:text-ink">
            TAV DEV
          </span>
        </a>
      </div>
    </footer>
  );
}
