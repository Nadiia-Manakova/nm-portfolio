import Image from "next/image";
import phone from "@/assets/photos/phone.webp";
import sofa from "@/assets/photos/sofa.webp";
import working from "@/assets/photos/working.webp";
import { SplitSection } from "./SplitSection";

const photo = "relative overflow-hidden rounded-card";

export function About({ as }: { as?: "h1" | "h2" }) {
  return (
    <SplitSection
      id="about"
      as={as}
      title="Коротко про мене"
      accentTitle="дизайн і код"
      accentClassName="lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:self-center"
    >
      <div className={`${photo} aspect-cover lg:col-span-4 lg:col-start-5 lg:row-start-1 lg:mt-8`}>
        <Image src={working} alt="Nadiia Manakova за роботою" fill sizes="(min-width: 64rem) 30vw, 100vw" className="object-cover" />
      </div>
      <p className="text-ui-m lg:col-span-3 lg:col-start-1 lg:row-start-2">
        У веб-дизайні з 2013 року, маю досвід у графічному дизайні, друці та 3D. Зараз
        створюю маркетингові матеріали в medtech-компанії у Швейцарії.
      </p>
      <div className={`${photo} aspect-cover w-3/4 lg:col-span-4 lg:col-start-4 lg:row-start-3 lg:w-full`}>
        <Image src={sofa} alt="" fill sizes="(min-width: 64rem) 30vw, 75vw" className="object-cover" />
      </div>
      <div className={`${photo} aspect-cover w-3/4 justify-self-end lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-2 lg:w-full lg:self-start`}>
        <Image src={phone} alt="" fill sizes="(min-width: 64rem) 30vw, 75vw" className="object-cover" />
      </div>
    </SplitSection>
  );
}
