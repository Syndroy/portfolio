import Container from "../common/Container";
import { ArrowRight, Volleyball, Clapperboard } from 'lucide-react';
import { Link } from 'next-view-transitions';
import { Card } from '../ui/card';

const setup = [
  {
    name: 'Sports',
    description: 'Sports I enjoy watching and playing to stay fit and have fun.',
    icon: <Volleyball className="size-5" />,
    href: '/sports',
  },
  {
    name: 'Movies',
    description: 'My favourite movies and Webseries.',
    icon: <Clapperboard className="size-5" />,
    href: '/movies',
  },
];
export default function PersonalLife(){
    return(
       <Container className="mt-10">
        <h4 className="text-3xl font-semibold">Personal Life</h4>
        <div className="mt-8 flex flex-col gap-4">
       {setup.map((item)=>(
        <Link className="group" href={item.href} key={item.name}>
        <Card className="flex flex-row justify-between gap-3 p-2 items-center">
          <div className="flex min-w-0 flex-row gap-2 items-center">
             <div className="bg-muted flex items-center justify-center rounded-md p-2">
                {item.icon}
              </div>
            <div className="min-w-0">
            <h3 className="font-semibold text-md">{item.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
            </div>
          </div>
          <ArrowRight className="size-4 shrink-0 transition-transform duration-300 group-hover:block md:hidden" />
        </Card>
        </Link>
       ))}
        </div>
       </Container>
    )
}
