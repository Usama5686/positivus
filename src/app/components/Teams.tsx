import SectionHeading from "./SectionHeading";
import TeamCard from "./TeamCard";

function Teams() {
  const teams = [
    {
      id: 1,
      name: "John Smith",
      title: "CEO and Founder",
      description:
        "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy",
      image: "/assets/Picture.svg",
    },
    {
      id: 2,
      name: "John Smith",
      title: "CEO and Founder",
      description:
        "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy",
      image: "/assets/Picture.svg",
    },
    {
      id: 3,
      name: "John Smith",
      title: "CEO and Founder",
      description:
        "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy",
      image: "/assets/Picture.svg",
    },
    {
      id: 4,
      name: "John Smith",
      title: "CEO and Founder",
      description:
        "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy",
      image: "/assets/Picture.svg",
    },
    {
      id: 5,
      name: "John Smith",
      title: "CEO and Founder",
      description:
        "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy",
      image: "/assets/Picture.svg",
    },
    {
      id: 6,
      name: "John Smith",
      title: "CEO and Founder",
      description:
        "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy",
      image: "/assets/Picture.svg",
    },
  ];

  return (
    <div>
      <SectionHeading
        heading="Team"
        text1="Meet the skilled and experienced team behind our "
        text2="successful digital marketing strategies"
      />
      <div className="mt-20 grid grid-cols-1 place-items-center gap-10 md:grid-cols-2 lg:grid-cols-3">
        {teams.map(({ id, name, title, image, description }, index) => (
          <TeamCard
            key={id}
            name={name}
            title={title}
            description={description}
            image={image}
            index={index}
            length={teams.length}
          />
        ))}
      </div>
    </div>
  );
}

export default Teams;
