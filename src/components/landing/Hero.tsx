"use client";

import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import { motion } from "motion/react";
import Image from "next/image";
import profile from "../../../public/chanhdai-avatar-ghibli.webp";
import Container from "../common/Container";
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

  const info = [
    { description: "Goa, India", Icon: MapPinIcon },
    { description: currentTime , Icon: Clock },
    { description: "+91 7775968113", Icon: PhoneIcon },
    { description: "araujosyndroy@gmail.com", Icon: Mail },
    { description: "https://syndroyaraujo.com", Icon: Globe },
    { description: "he/him", Icon: Mars },
  ];

  return (
    <Container className="mx-auto max-w-5xl">
      <div className="sm:flex gap-4">
        <Image
          src={profile}
          alt="hero"
          className="size-40 rounded-full bg-blue-300 dark:bg-yellow-300"
        />
        <div className="flex flex-col pl-4 w-full justify-end">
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
        </div>
      </div>

      {/* Text Area */}
      <div className="flex gap-2 my-3">
        <div className="bg-muted flex items-center justify-center rounded-md p-2">
          <CodeXmlIcon />
        </div>
        <p className="font-semibold text-lg">
          Full Stack Developer at
          <a href="" className="hover:underline">
            {" "}
            Endure Technology Solution
          </a>
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {info.map(({ Icon, description }, index) => (
          <div key={index} className="flex gap-2">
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
