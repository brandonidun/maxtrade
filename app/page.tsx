import Image from "next/image";
import { Hero1 } from "../components/hero01";
import { Hero2 } from "../components/hero02";
import { Navbar1 } from "../components/navbar1";
import LogoLoop from "@/components/LogoLoop";
import {
  SiBitcoin,
  SiBinance,
  SiLitecoin,
  SiTether,
  SiEthereum,
} from "react-icons/si";
import ScrollVelocity from "@/components/ScrollVelocity";
import { Gallery6 } from "@/components/gallery6";

const techLogos = [
  { node: <SiBitcoin />, title: "Bitcoin", href: "https://react.dev" },
  { node: <SiBinance />, title: "Binance", href: "https://nextjs.org" },
  {
    node: <SiLitecoin />,
    title: "Litecoin",
    href: "https://www.typescriptlang.org",
  },
  {
    node: <SiTether />,
    title: "Tether",
    href: "https://tailwindcss.com",
  },
  {
    node: <SiEthereum />,
    title: "Ethereum",
    href: "https://tailwindcss.com",
  },
];

// Alternative with image sources
const imageLogos = [
  {
    src: "/logos/company1.png",
    alt: "Company 1",
    href: "https://company1.com",
  },
  {
    src: "/logos/company2.png",
    alt: "Company 2",
    href: "https://company2.com",
  },
  {
    src: "/logos/company3.png",
    alt: "Company 3",
    href: "https://company3.com",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen w-screen flex-col font-sans overflow-x-hidden">
      <div className="w-full fixed top-0 left-0 z-50 px-5 bg-background">
        <Navbar1 />
      </div>

      <main className="flex flex-col items-center justify-center w-full px-5 space-y-16">
        <div className="w-full pt-16">
          <Hero1
            heading="Welcome to Maxtrade!"
            description="Yours Truly Crypto Currency Trading Platform
            Trust Us, We Got Everything You Need to Tune-Up Your Money"
            buttons={{
              primary: {
                text: "Get Started",
                url: "#",
              },
              secondary: {
                text: "Contact Us",
                url: "#",
              },
            }}
          />
        </div>

        <div className="relative w-full overflow-hidden py-8">
          <LogoLoop
            logos={techLogos}
            speed={80}
            direction="left"
            logoHeight={60}
            gap={40}
            pauseOnHover
            scaleOnHover
            ariaLabel="Technology partners"
          />
        </div>

        <div className="w-full">
          <Hero2
            heading="Buy, and Trade Crypto"
            description="Welcome to Pulse Trading Co., your trusted partner in the world of trading. At Pulse, we are committed to delivering exceptional trading experiences tailored to meet the diverse needs of our clientele. Founded by a team of seasoned financial experts and technology innovators, we offer cutting-edge tools and insightful market analysis designed to empower traders of all levels.

            Join us at Pulse Trading Co. and experience trading that beats with the market’s rhythm!"
          />
        </div>

        <ScrollVelocity
          texts={[
            "Trusted Security, Secure Systems,24/7 Support, Always Reliable",
          ]}
          velocity={50}
          className="custom-scroll-text"
        />

        <div className="w-full">
          <Gallery6 />
        </div>
      </main>
    </div>
  );
}
