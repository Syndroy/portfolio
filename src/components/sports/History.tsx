import Container from "../common/Container"
import bayern from "../../../public/bayern.jpg"
import jose from "../../../public/jose.jpg"
import zola from "../../../public/zola.jpg"
import conference from "../../../public/conference-league.jpg"
import clubworldcup from "../../../public/club world cup.jpg"
import Image from "next/image"

const History = () => {
    const victories = [{
        img:bayern,
        date:"Munich · May 2012",
        title:"The Miracle at the Allianz Arena",
        description:"Down to ten men in Bayern's own stadium. Drogba's 88th-minute header forced extra time. Chelsea won on penalties. The most improbable Champions League victory in history.",
    },
    {
       img:jose,
        date:"London · 2004–06",
        title:"Mourinho's Invincibles",
        description:"Back-to-back Premier League titles. A record 95 points in a single season. The most dominant Chelsea side ever assembled — ruthless, relentless, unstoppable." 
    },
    {
       img:zola,
        date:"Porto · May 1998",
        title:"First European Trophy",
        description:"Gianfranco Zola off the bench. One touch, one goal. Chelsea lifted the UEFA Cup Winners' Cup and announced themselves as a genuine European force." 
    },
    {
       img:conference,
        date:"Wrocław · May 2025",
        title:"The European Grand Slam",
        description:"Cole Palmer's brilliance. A comeback from 1-0 down against Real Betis. Chelsea win the Conference League to become the only club ever to hold all five UEFA trophies." 
    },
    {
    img: clubworldcup,
    date: "New Jersey · July 2025",
    title: "Champions of the World",
    description: "Cole Palmer. Two goals in eight minutes. A 3-0 demolition of PSG at MetLife Stadium. Chelsea become the first winners of the expanded FIFA Club World Cup — completing the most decorated season in the club's history."
}
]
  return (
    <Container className="mt-10">
        <h1 className="text-6xl font-semibold">Nights that made<br /><span className='text-blue-500'>history.</span></h1>
        {
            victories.map((victory,index) =>(
                <div key={index}>
                    <Image alt={victory.title} src={victory.img} className="w-full mt-10 rounded-md"/>
                    <p className="text-blue-500 font-bold mt-4">{victory.date}</p>
                    <h2 className="text-2xl font-semibold">{victory.title}</h2>
                    <p className="mb-10 text-muted-foreground">{victory.description}</p>
                </div>
            ))
        }
    </Container>
  )
}

export default History
