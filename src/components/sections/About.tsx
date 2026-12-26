import Image from "next/image";
import Link from "next/link";
import flatlay from "@/assets/photos/flatlay.webp";
import reading from "@/assets/photos/reading.webp";
import standing from "@/assets/photos/standing.webp";
import { SplitSection } from "./SplitSection";

const photo = "relative aspect-cover overflow-hidden rounded-card";

export function About({ as }: { as?: "h1" | "h2" }) {
  return (
    <SplitSection
      id="about"
      as={as}
      title="Коротко"
      accentTitle="про мене"
      accentClassName="lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:self-center"
    >
      <div className={`${photo} lg:col-span-4 lg:col-start-5 lg:row-start-1 lg:mt-8`}>
        <Image src={reading} alt="Nadiia Manakova за роботою" fill sizes="(min-width: 64rem) 30vw, 100vw" className="object-cover" />
      </div>
      <div className="flex flex-col items-start gap-4 lg:col-span-3 lg:col-start-1 lg:row-start-2">
        <p className="text-ui-m">
          У веб-дизайні з 2013 року, маю досвід у графічному дизайні, друці та 3D. Зараз
          створюю маркетингові матеріали в medtech-компанії у Швейцарії.
        </p>
        {/* На самій сторінці /about посилання вело б саме на себе. */}
        {as !== "h1" && (
          <Link
            href="/about"
            className="text-ui-m underline outline-offset-2 hover:text-text-muted focus-visible:outline-2 focus-visible:outline-text"
          >
            Більше про мене
          </Link>
        )}
      </div>
      <div className={`${photo} lg:col-span-4 lg:col-start-4 lg:row-start-3`}>
        <Image src={flatlay} alt="" fill sizes="(min-width: 64rem) 30vw, 100vw" className="object-cover" />
      </div>
      <div className={`${photo} lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-2 lg:self-start`}>
        <Image src={standing} alt="" fill sizes="(min-width: 64rem) 30vw, 100vw" className="object-cover" />
      </div>
    </SplitSection>
  );
}
