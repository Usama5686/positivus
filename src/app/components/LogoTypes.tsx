import Image from "next/image";
import ScrollFade from "./animation/ScrollFade";

function LogoTypes({ company, name }: { company: any; name: string }) {
  return (
    <ScrollFade direction="up">
      <Image
        src={company}
        alt={name}
        width={124}
        height={48}
        loading="eager"
        priority
        className="h-auto brightness-105 grayscale filter"
      />
    </ScrollFade>
  );
}

export default LogoTypes;
