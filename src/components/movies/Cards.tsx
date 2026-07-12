import { FocusCards } from "@/components/ui/focus-cards";
import Container from "../common/Container";
import PrisonBreak from "../../../public/movies/prison-break.jpg";
import Hangover from "../../../public/movies/hangover.webp";
import Cobrakai from "../../../public/movies/cobrakai.webp";
import BreakingBad from "../../../public/movies/breaking-bad.webp";
export function FocusCardsDemo() {
  const cards = [
    {
      title: "Prison Break",
      src: PrisonBreak,
    },
    {
      title: "The Hangover",
      src: Hangover,
    },
    {
      title: "Cobra Kai",
      src: Cobrakai,
    },
    {
      title: "Breaking Bad",
      src: BreakingBad,
    },
  ];

  return( 
  <Container className="mt-10">
  <FocusCards cards={cards} />
  </Container>
  );
}
