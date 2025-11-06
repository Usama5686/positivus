import Image from "next/image";

function LogoTypes({ company, name }: { company: any; name: string }) {
  return (
    <Image
      src={company}
      alt={name}
      width={124}
      height={48}
      loading="eager"
      priority
      className="h-auto brightness-105 grayscale filter"
    />
  );
}

export default LogoTypes;
