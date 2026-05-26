import Container from "../common/Container"
import Image from "next/image"
import stadium from "../../../public/chelseastadium.jpg"

const BestClub = () => {
    const records = [{
        title:"First to win every UEFA trophy",
        description:"Champions League, Europa League, Conference League, Cup Winners' Cup, and Super Cup — Chelsea hold them all. No other club can say that"
    },
    {
        title:"6 Premier League titles",
        description:"Back-to-back under Mourinho with a record 95-point season. More PL titles than Arsenal and Spurs combined this century."
    },
    {
        title:"The 2012 miracle in Munich",
        description:"Ten men. Bayern's own ground. 88th minute. Penalties. The most improbable European triumph ever witnessed."
    },
    {
        title:"8 FA Cups",
        description:"Joint-most successful club in FA Cup history. More than Arsenal. More than Tottenham."
    },
    {
        title:"Legends that defined an era",
        description:"Drogba. Lampard. Terry. Zola. Players who didn't just win trophies — they became the soul of the club"
    }
]
  return (
    <Container className="mt-10">
      <div>
        <h1 className="text-6xl font-semibold">The best club <br /> <span className="text-blue-500">in London.</span></h1>
        <p className="mb-10 mt-4">No other London club comes close to Chelsea&apos;s combined domestic and European dominance. The Blues have rewritten history more than once — and they&apos;re not done yet.</p>
      </div>
      <div>
        <Image src={stadium} alt="Chelsea Stadium" className="rounded-md" />
      </div>
      <div className="mt-10">
        {
            records.map((record,index)=>(
                <div key={index} className="border p-4 flex hover:bg-muted/30">
                    <div className="flex items-center p-4 font-extrabold text-xl text-blue-500">{index+1}</div>
                    <div>
                    <h1 className="text-xl font-semibold">{record.title}</h1>
                    <p className="text-sm text-muted-foreground">{record.description}</p>
                    </div>
                </div>
            ))
        }
      </div>
    </Container>
  )
}

export default BestClub
