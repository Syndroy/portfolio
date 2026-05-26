import Container from "../common/Container";
import trophies from "../../../public/won-it-all.jpg";
import championsleague from "../../../public/champions-league-trophy.jpg";
import premierleague from "../../../public/premier-league-trophy.jpg";
import chelseaflag from "../../../public/chelseaflag.jpg";
import { Card, CardTitle } from "../ui/card";
const Achievements = () => {
  const carddata = [
    {
      title: "35+ Major Trophies",
      image: trophies,
    },
    {
      title: "2x Champions League",
      image: championsleague,
    },
    {
      title: "6 Premier League Titles",
      image: premierleague,
    },
    {
      title: "120+ Years Of History",
      image: chelseaflag,
    },
  ];
  return (
    <Container className="mt-10">
      <div>infintie scroll</div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {carddata.map((data) => (
          <Card
            key={data.title}
            className="relative my-4 h-50 overflow-hidden border-0 p-0 transition-transform duration-500 hover:scale-105"
            style={{
              backgroundImage: `url(${data.image.src})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-black/30" aria-hidden="true" />

            <div className="relative z-10 flex h-full items-end p-4">
              <CardTitle className="text-white text-2xl font-semibold">{data.title}</CardTitle>
            </div>
          </Card>
        ))}
      </div>
    </Container>
  );
};

export default Achievements;
