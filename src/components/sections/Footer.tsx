import { TextLink } from "@/components/TextLink";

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
          <TextLink href="#header" tone="inverse">
            Нагору
          </TextLink>
          <span>© 2026</span>
        </p>
      </div>
    </footer>
  );
}
