export function Footer({ className = "" }: { className?: string }) {
  return (
    <footer id="footer" className={`rounded-t-card bg-text text-canvas ${className}`}>
      <div className="mx-auto flex w-full max-w-container-page flex-col items-center gap-2 px-8 py-4 md:flex-row md:items-end md:justify-between lg:px-gutter">
        <address className="text-center text-ui-s not-italic md:text-left">
          Nadiia Manakova
          <br />
          nadiiamanakova33@gmail.com
          <br />
          Швейцарія
        </address>
        <p className="flex gap-4 text-ui-s">
          <a
            href="#header"
            className="underline outline-offset-2 hover:text-accent focus-visible:outline-2 focus-visible:outline-canvas"
          >
            Нагору
          </a>
          <span>© 2026</span>
        </p>
      </div>
    </footer>
  );
}
