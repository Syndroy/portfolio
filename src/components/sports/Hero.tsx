import Container from '../common/Container'
import { Badge } from '../ui/badge'

const Hero = () => {
    const chelseainfo = [{
        title:"Founded",
        description:"1905"
    },
    {
        title:"Home",
        description:"Stamford Bridge, London"
    },
    {
        title:"Nickname",
        description:"The Blues"
    },
    {
        title:"Kit",
        description:"Royal Blue"
    }
]
  return (
    <Container className="flex flex-col gap-4">
        <Badge className='bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 rounded-sm'>Personal Life - Sports</Badge>
        <h1 className="text-6xl font-semibold">Always <br /><span className='text-blue-500'>in Blue.</span></h1>
        <p>Supporting Chelsea FC isn&apos;t a hobby — it&apos;s a way of life. From Stamford Bridge to every corner of Europe, the Blues have given me some of the greatest moments football has ever seen.</p>
        <div className='flex gap-3 flex-wrap'>
            {chelseainfo.map((info) =>(
                <Badge key={info.title} variant={'secondary'} className='rounded-sm'>
                    <span className='font-bold'>{info.title} -</span>{info.description}
                </Badge>
            ))}
        </div>
    </Container>
  )
}

export default Hero
