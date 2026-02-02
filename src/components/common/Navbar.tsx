
import Container from './Container';
import { ModeToggle } from './theme-toggle';


export default function Navbar() {
  return (
    <Container className="sticky top-0 z-20 rounded-md py-4 backdrop-blur-sm">
      <div className="flex items-center justify-between px-6">
        <div className="flex items-baseline gap-4">
          {/* <Link href="/">
            <Image
              className="h-12 w-12 rounded-md border border-gray-200 bg-blue-300 transition-all duration-300 ease-in-out hover:scale-90 dark:bg-yellow-300"
              src={navbarConfig.logo.src}
              alt={navbarConfig.logo.alt}
              width={navbarConfig.logo.width}
              height={navbarConfig.logo.height}
            />
          </Link> */}
          <div className="flex items-center justify-center gap-4">
           
             <a href="" className='hover:underline'>Work</a>
             <a href="" className='hover:underline'>Blogs</a>
             <a href="" className='hover:underline'>Projects</a>
           
          </div>

        </div>
        <div className="flex items-center gap-4">
          <ModeToggle />
        </div>
      </div>
    </Container>
  );
}
