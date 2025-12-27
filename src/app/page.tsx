import {NavbarDemo} from "@/components/Navbar";
import { TimelineDemo } from "@/components/Work";

export default function Home() {
  return (
    <div className="container max-w-7xl mx-auto">
      <NavbarDemo/>
      <TimelineDemo/>
    </div>
  )
}
