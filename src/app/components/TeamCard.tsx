import Image from "next/image";
import ScrollFade from "./animation/ScrollFade";

function TeamCard({
  name,
  title,
  description,
  image,
  index,
  length,
}: {
  name: string;
  title: string;
  description: string;
  image: string;
  index: number;
  length: number;
}) {
  const delayPattern = () => index * 0.1;

  return (
    <ScrollFade direction="up" delay={delayPattern()}>
      <div className="relative max-w-[387px] rounded-[45px] border border-b-6 px-[35px] py-10">
        <div className="max-w-[317px]">
          <div className="flex items-end space-x-5 whitespace-nowrap">
            <Image src={image} alt={name} width={105} height={102} />

            <div className="text-p-desk">
              <p className="font-extrabold">{name}</p>
              <p className="font-thin">{title}</p>
            </div>
          </div>
          <hr className="my-7" />

          <p className="sm:text-p-desk font-thin">{description}</p>
        </div>
        <Image
          src="/assets/linkedin.svg"
          alt="linkedin logo"
          width={34}
          height={34}
          className="absolute top-8 right-8"
        />
      </div>
    </ScrollFade>
  );
}

export default TeamCard;
