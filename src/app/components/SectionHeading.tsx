function SectionHeading({
  heading,
  text1,
  text2,
}: {
  heading: string;
  text1: string;
  text2: string;
}) {
  return (
    <div className="mx-auto mt-21 flex max-w-sm flex-col items-center space-y-8 text-center sm:max-w-xl lg:mt-34 lg:max-w-full lg:flex-row lg:space-y-0 lg:space-x-10 lg:text-left">
      <h2 className="text-h2-desk bg-accent w-fit rounded-lg px-[7px] font-extrabold">
        {heading}
      </h2>
      <p className="text-p-desk font-normal">
        {text1}
        <br />
        {text2}
      </p>
    </div>
  );
}

export default SectionHeading;
