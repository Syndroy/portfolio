import Container from '@/components/common/Container'
import Hero from '@/components/sports/Hero'
import Achievements from '@/components/sports/Achievements'
import BestClub from '@/components/sports/BestClub'
import History from '@/components/sports/History'

const Sports = () => {
  return (
    <Container className="min-h-screen py-14">
      <Hero/>
      <Achievements/>
      <BestClub/>
      <History/>
    </Container>
  )
}

export default Sports