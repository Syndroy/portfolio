import Container from '../common/Container'
import { Badge } from '../ui/badge'

const Hero = () => {
   
  return (
    <Container className="flex flex-col gap-4">
        <Badge className="bg-yellow-950 text-yellow-400  rounded-sm">Personal Life - Movies</Badge>
        <h1 className="text-6xl font-semibold">Movies & <br /><span className='text-yellow-600'>Webseries</span></h1>
        <p>A curated list of films and shows that hit different. No bad picks — just the ones that stuck.</p>
        
    </Container>
  )
}

export default Hero
