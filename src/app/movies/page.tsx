import Container from "@/components/common/Container"
import { FocusCardsDemo } from "@/components/movies/Cards"
import Hero from "@/components/movies/Hero"

const Movies = () => {
  return (
    <Container className="min-h-screen py-14">
      <Hero/>
      <FocusCardsDemo/>
    </Container>
  )
}

export default Movies