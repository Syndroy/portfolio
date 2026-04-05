"use client";

import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import { motion } from "motion/react";
import Image from "next/image";
import profile from "../../../public/luffy.jpg";
import { Button } from "@/components/ui/button";
import Container from "../common/Container";
import { GitHub } from "../TechStack/github";
import { LinkedIn } from "../TechStack/linkedin";
import {
  PhoneIcon,
  CodeXmlIcon,
  Clock,
  Mars,
  Mail,
  Globe,
  MapPinIcon,
} from "lucide-react";
import { useState, useEffect } from "react";
import { Instagram } from "../TechStack/instagram";

export default function Hero() {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeString = now.toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
      setCurrentTime(timeString);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const socials = [
      { name: "GitHub", Icon: GitHub, url: "https://github.com/Syndroy" },
      { name: "LinkedIn", Icon: LinkedIn, url: "https://www.linkedin.com/in/syndroy-araujo-a0621123b/" },
      { name: "Instagram", Icon: Instagram, url: "https://www.instagram.com/syndroy_20" },
    ];

  const info = [
    { description: "Goa, India", Icon: MapPinIcon },
    { description: currentTime , Icon: Clock },
    { description: "+91 7775968113", Icon: PhoneIcon },
    { description: "araujosyndroy@gmail.com", Icon: Mail },
    { description: "https://araujosyndroy.in", Icon: Globe },
    { description: "he/him", Icon: Mars },
  ];

  return (
    <Container className="mx-auto max-w-5xl">
      <div className="sm:flex gap-4">
        <Image
          src={profile}
          alt="hero"
          className="h-40 w-40 md:w-50 rounded-full"
        />
        <div className="flex flex-col w-full justify-evenly gap-2">
          <div className="">
          <h1 className="-translate-y-px text-3xl font-semibold">
            Syndroy Araujo
          </h1>
          <div className="text-gray-500">
            <motion.div>
              <LayoutTextFlip
                words={[
                  "Building scalable web apps",
                  "Engineering full-stack systems",
                  "Performance-driven development",
                  "Full-stack, done right",
                ]}
              />
            </motion.div>
          </div>
        </div>
        <div className=" flex gap-4">
          {
            socials.map(({name, Icon, url}, index)=>(
                <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="gap-2"
                    ><a href={url} target="_blank" className="flex gap-2 items-center">
                      <Icon className="w-4 h-4" />
                      {name}
                      </a>
                    </Button>
                    
              )
            )}
        </div>
        </div>
      </div>

      {/* Text Area */}
      <div className="flex gap-2 my-3 items-center">
        <div className="bg-muted flex items-center justify-center rounded-md p-2">
          <CodeXmlIcon />
        </div>
        <p className="font-semibold text-lg">
          Full Stack Developer at
          <a href="https://endure.tech/" target="_blank"className="hover:underline">
            {" "}
            Endure Technology Solution
          </a>
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {info.map(({ Icon, description }, index) => (
          <div key={index} className="flex gap-2 items-center">
            <div className="bg-muted flex items-center justify-center rounded-md p-2">
              <Icon aria-hidden />
            </div>
            <p>{description}</p>
          </div>
        ))}
      </div>

      {/* Social Links */}
      <div className="mt-8 flex gap-2"></div>
    </Container>
  );
}
