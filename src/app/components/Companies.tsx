import LogoTypes from "./LogoTypes";

import megazon from "@/../public/assets/copmanies/megazon.png";
import hubspot from "@/../public/assets/copmanies/hubspot.png";
import dribble from "@/../public/assets/copmanies/dribble.png";
import netflix from "@/../public/assets/copmanies/netflix.png";
import notion from "@/../public/assets/copmanies/notion.png";
import zoom from "@/../public/assets/copmanies/zoom.png";

const _companies = [
  { id: 1, company: megazon, name: "megazon" },
  { id: 2, company: hubspot, name: "hubspot" },
  { id: 3, company: dribble, name: "dribble" },
  { id: 4, company: netflix, name: "netflix" },
  { id: 5, company: notion, name: "notion" },
  { id: 6, company: zoom, name: "zoom" },
];
function Companies() {
  return (
    <div className="mt-17.5 grid grid-cols-2 place-items-center gap-10 sm:grid-cols-3 lg:grid-cols-6 lg:gap-26">
      {_companies.map(({ company, id, name }) => (
        <LogoTypes key={id} company={company} name={name} />
      ))}
    </div>
  );
}

export default Companies;
