import { useState } from "react";
import Image from "next/image";
import type { GetStaticProps, NextPage } from "next";
import CopyToClipboard from "react-copy-to-clipboard";
import { CheckCircleIcon, CommandLineIcon, DocumentDuplicateIcon } from "@heroicons/react/24/outline";
import { HooksExample } from "~~/components/HooksExample";
import { MetaHeader } from "~~/components/MetaHeader";
import { SE2Stats, SE2StatsData } from "~~/components/SE2Stats";
import { SkillCardMini } from "~~/components/SkillCardMini";
import { SKILL_MD_URL, SkillsExample } from "~~/components/SkillsExample";
import TrackedLink from "~~/components/TrackedLink";

type HomeProps = {
  se2Stats: SE2StatsData | null;
};

const Home: NextPage<HomeProps> = ({ se2Stats }) => {
  const [npxCommandCopied, setNpxCommandCopied] = useState(false);
  const [skillUrlCopied, setSkillUrlCopied] = useState(false);

  const featuredSkills = [
    {
      name: "Ponder",
      description: "Self-hosted contract event indexing with GraphQL and SQL.",
      href: "https://docs.scaffoldeth.io/build-with-ai/ponder",
    },
    {
      name: "ERC-721",
      description: "Mint, manage metadata, and render on-chain NFTs.",
      href: "https://docs.scaffoldeth.io/build-with-ai/erc-721",
    },
    {
      name: "x402",
      description: "Gate API routes and pages with stablecoin micropayments.",
      href: "https://docs.scaffoldeth.io/build-with-ai/x402",
    },
  ];

  return (
    <>
      <MetaHeader />
      {/* Hero section  */}
      <div
        className="flex flex-col items-center pt-8 pb-20 gap-12 md:gap-20 lg:pb-[29rem]"
        style={{
          backgroundImage: `url(/assets/heroPattern.svg)`,
          backgroundRepeat: "repeat",
          backgroundPosition: "center bottom",
          backgroundSize: "cover",
        }}
      >
        <div className="flex items-center gap-2">
          <div className="flex relative w-10 h-10">
            <Image alt="SE2 logo" className="cursor-pointer" fill src="/logo.svg" />
          </div>
          <p className="text-3xl m-0 font-medium mt-1">Scaffold-ETH 2</p>
        </div>
        <div className="flex flex-col justify-center items-center gap-8 mb-14 px-4">
          <h1 className="text-center text-3xl lg:text-5xl max-w-md lg:max-w-2xl px-3 m-0">
            Everything you need to build dApps on Ethereum
          </h1>
          <p className="m-0 text-center max-w-xl px-3">
            A modern, clean version of Scaffold-ETH with NextJS, RainbowKit, Wagmi and Typescript. Supports Hardhat and
            Foundry.
          </p>
          <div className="flex flex-col gap-5 items-center mb-2">
            <div className="flex items-center gap-2 mx-2">
              <CopyToClipboard
                text={"npx create-eth@latest"}
                onCopy={() => {
                  setNpxCommandCopied(true);
                  setTimeout(() => {
                    setNpxCommandCopied(false);
                  }, 800);
                }}
              >
                <div className="max-w-sm flex border-2 border-primary rounded-xl px-3 sm:px-5 py-1 gap-2">
                  <p className="m-0 text-center text-sm sm:text-base font-bold">npx create-eth@latest</p>
                  {npxCommandCopied ? (
                    <CheckCircleIcon
                      className="text-xl font-normal h-6 w-4 cursor-pointer flex-shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <DocumentDuplicateIcon
                      className="text-xl font-normal h-6 w-4 cursor-pointer flex-shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
              </CopyToClipboard>
            </div>
            <div className="flex gap-4 items-baseline mb-4">
              <div className="flex flex-col gap-1.5">
                <TrackedLink
                  id="Docs"
                  href="https://docs.scaffoldeth.io/"
                  className="btn btn-outline btn-xs px-4 h-8 bg-base-100 normal-case font-normal text-sm"
                >
                  Docs
                </TrackedLink>
                <TrackedLink
                  id="skill.md"
                  href="https://docs.scaffoldeth.io/SKILL.md"
                  className="text-xs link text-center"
                >
                  SKILL.md
                </TrackedLink>
              </div>
              <TrackedLink
                id="Github"
                href="https://github.com/scaffold-eth/scaffold-eth-2"
                className="btn btn-outline btn-xs px-4 h-8 bg-neutral text-white normal-case font-normal text-sm flex items-center gap-1"
              >
                Github
                <Image src="/assets/ghIcon.png" alt="github icon" height={20} width={20} />
              </TrackedLink>
            </div>
            <div className="flex flex-col items-center gap-1 mx-2 mt-2 mb-1">
              <p className="m-0 text-center text-sm sm:text-base font-medium">Built-in Skills</p>
              <p className="m-0 text-center text-sm">
                Ships in <code>.agents/skills/</code> with <code>AGENTS.md</code> and{" "}
                <TrackedLink id="ETHSkillsHero" href="https://ethskills.com" className="link">
                  ETHSkills
                </TrackedLink>
                .{" "}
                <TrackedLink id="SkillsOverviewHero" href="https://docs.scaffoldeth.io/build-with-ai" className="link">
                  Overview →
                </TrackedLink>
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-5xl">
              {featuredSkills.map((skill, index) => (
                <SkillCardMini key={index} skill={skill} />
              ))}
            </div>
            <div className="w-full max-w-5xl flex justify-end">
              <p className="m-0 text-center lg:text-left link">
                <TrackedLink id="SkillsListHero" href="https://docs.scaffoldeth.io/build-with-ai/skills">
                  Explore all skills
                </TrackedLink>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SE2 Video and Stats */}
      <div className="bg-base-300/20">
        <div className="container max-w-[90%] lg:max-w-5xl m-auto pt-16 pb-8 lg:pt-20 lg:pb-10">
          <SE2Stats stats={se2Stats} />
          <div className="w-full rounded-2xl overflow-hidden shadow-lg shadow-primary">
            <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
              <iframe
                src="https://www.youtube.com/embed/AUwYGRkxm_8"
                title="Scaffold-ETH Intro Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute top-0 left-0 w-full h-full"
              ></iframe>
            </div>
          </div>
        </div>
      </div>

      {/* Debug Contracts */}
      <div className="bg-base-300/20">
        <div className="container max-w-[90%] lg:max-w-7xl m-auto py-16 lg:py-20 lg:pl-12 lg:pr-6 flex flex-col-reverse lg:flex-row items-center gap-5 lg:gap-0">
          <div className="space-y-6">
            <div className="flex items-center justify-center lg:flex-col lg:items-start lg:justify-start gap-2 pt-4 lg:pt-0">
              <Image src="/assets/debugLogo.svg" alt="debug icon" height={30} width={30} />
              <p className="text-center lg:text-left text-xl m-0 font-light">DEBUG CONTRACTS</p>
            </div>
            <h2 className="text-2xl lg:text-4xl md:w-3/5 lg:w-4/5 lg:max-w-none mx-auto text-center lg:text-left lg:mx-0 font-medium">
              Experiment with Solidity using a frontend that adapts to your smart contract
            </h2>
            <p className="m-auto text-center lg:text-left lg:mx-0 max-w-[400px] md:max-w-md lg:max-w-none lg:w-3/4">
              Debug and refine your smart contracts with a live-updating frontend. Scaffold-ETH 2 is an ideal stack for
              progressing from rapid prototyping to production-grade dApps.
            </p>
          </div>
          <div className="max-w-[400px] lg:max-w-none">
            <Image src="/assets/se2DebugContracts.png" alt="Debug contracts" width={1400} height={1400} />
          </div>
        </div>
      </div>

      {/* SE-2 Components */}
      <div className="bg-base-300/60">
        <div className="container max-w-[90%] lg:max-w-7xl m-auto py-16 lg:py-20 lg:px-12 flex flex-col lg:flex-row justify-between items-center gap-5 lg:gap-0">
          <div className="flex flex-col items-center">
            <div className="max-w-[400px] lg:max-w-none">
              <Image src="/assets/se2Components.png" alt="Scaffold-ETH 2 components" width={900} height={900} />
            </div>
          </div>
          <div className="space-y-6 flex flex-col items-center lg:items-end">
            <div className="flex items-center justify-center lg:flex-col lg:items-start lg:justify-start gap-2 lg:w-3/4 pt-4 lg:pt-0">
              <Image src="/assets/sparkles.svg" alt="debug icon" height={20} width={20} />
              <p className="text-center lg:text-left text-xl m-0 font-light">COMPONENTS</p>
            </div>
            <div className="md:w-3/4 lg:max-w-none space-y-5">
              <h2 className="text-2xl lg:text-4xl lg:w-4/5 text-center lg:text-left font-medium">
                Common web3 components in tailwind and daisy UI
              </h2>
              <p className="m-auto text-center lg:text-left lg:mx-0 max-w-[400px] md:max-w-md lg:max-w-none lg:w-3/4">
                Accelerate your dapp development using our pre-built components for common web3 use cases. Tailwind and
                daisyUI to style your dapp and give it a modern and appealing design.
              </p>
              <p className="m-auto text-center lg:text-left lg:mx-0 max-w-[400px] md:max-w-md lg:max-w-none lg:w-3/4 link">
                <TrackedLink id="Components" href="https://docs.scaffoldeth.io/components/">
                  Check out all the components
                </TrackedLink>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div id="skills-section" className="bg-base-200">
        <div className="container max-w-[90%] lg:max-w-7xl m-auto py-16 lg:py-20 lg:px-12 flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-0">
          <div className="w-full lg:w-3/5 lg:order-2 lg:pl-20">
            <SkillsExample />
          </div>

          <div className="w-full lg:w-2/5 lg:order-1 space-y-6">
            <div className="flex items-center justify-center lg:flex-col lg:items-start lg:justify-start gap-2 pt-4 lg:pt-0">
              <CommandLineIcon className="h-7 w-7" aria-hidden="true" />
              <p className="text-center lg:text-left text-xl m-0 font-light">SKILLS</p>
            </div>
            <h2 className="text-2xl lg:text-4xl text-center lg:text-left font-medium">
              Built for coding agents out of the box
            </h2>
            <div className="text-center lg:text-left space-y-4 max-w-[450px] md:max-w-[600px] lg:max-w-none m-auto lg:mx-0 md:px-12 lg:px-0">
              <p>
                Every Scaffold-ETH 2 project ships with <code>AGENTS.md</code> and a curated set of skills in{" "}
                <code>.agents/skills/</code>, combining SE-2 integration patterns with core Ethereum knowledge from{" "}
                <TrackedLink id="ETHSkillsSection" href="https://ethskills.com" className="link">
                  ETHSkills
                </TrackedLink>
                .
              </p>
              <p>
                Point your coding agent at <code>docs.scaffoldeth.io/SKILL.md</code> to scaffold a new dApp from
                scratch, or describe what you want to build inside your project.
              </p>
            </div>
            <p
              className="m-auto text-center lg:text-left lg:mx-0 max-w-[400px] lg:max-w-none"
              style={{ marginBottom: "-1rem" }}
            >
              Start with your agent:
            </p>
            <div className="w-full max-w-[450px] mx-auto lg:mx-0">
              <CopyToClipboard
                text={SKILL_MD_URL}
                onCopy={() => {
                  setSkillUrlCopied(true);
                  setTimeout(() => {
                    setSkillUrlCopied(false);
                  }, 800);
                }}
              >
                <button
                  type="button"
                  aria-label={skillUrlCopied ? "Copied SKILL.md URL" : "Copy SKILL.md URL"}
                  className="w-full flex items-center justify-between border-2 border-primary rounded-xl px-3 py-2 text-xs sm:text-sm bg-transparent cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span className="mr-2 truncate">{SKILL_MD_URL}</span>
                  {skillUrlCopied ? (
                    <CheckCircleIcon className="text-xl font-normal h-6 w-4 flex-shrink-0" aria-hidden="true" />
                  ) : (
                    <DocumentDuplicateIcon className="text-xl font-normal h-6 w-4 flex-shrink-0" aria-hidden="true" />
                  )}
                </button>
              </CopyToClipboard>
              <span className="sr-only" role="status" aria-live="polite">
                {skillUrlCopied ? "Copied SKILL.md URL to clipboard" : ""}
              </span>
            </div>
            <div className="space-y-3">
              <p className="m-auto text-center lg:text-left lg:mx-0 max-w-[400px] lg:max-w-none lg:pr-6 link">
                <TrackedLink id="SkillsSectionList" href="https://docs.scaffoldeth.io/build-with-ai/skills">
                  Browse all skills
                </TrackedLink>
              </p>
              <p className="m-auto text-center lg:text-left lg:mx-0 max-w-[400px] lg:max-w-none lg:pr-6 link">
                <TrackedLink id="SkillsSectionGuide" href="https://docs.scaffoldeth.io/build-with-ai">
                  Read the guide
                </TrackedLink>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Buidl in Community */}
      <div className="bg-[url(/assets/bgHero.png)] h-[576px] bg-cover bg-center flex items-end justify-center">
        <div className="flex flex-col justify-center items-center bg-base-200 w-4/5 max-w-3xl lg:w-5/12 rounded-3xl shadow-lg shadow-primary p-10 gap-4 -mb-12">
          <p className="text-center text-3xl font-medium m-0">Buidl in Community</p>
          <p className="text-center m-0">
            You can build and learn together with the BuidlGuidl community, joining over 800 members in creating
            products, prototypes, and tutorials to enrich the web3 ecosystem.
          </p>
          <TrackedLink
            id="BuidlGuidl"
            href="https://buidlguidl.com"
            className="btn btn-outline btn-sm px-5 h-10 bg-base-100 normal-case font-normal text-lg"
          >
            Learn More
          </TrackedLink>
        </div>
      </div>

      {/* Hooks and Utils */}
      <div className="bg-base-200 pt-12">
        <div className="container max-w-[80%] lg:max-w-7xl m-auto py-24 lg:py-20 lg:pl-12 lg:pr-6 flex flex-col-reverse lg:flex-row items-center gap-5 lg:gap-28">
          <div className="space-y-6 flex-shrink lg:w-2/3 lg:self-start lg:mt-14">
            <div className="flex items-center justify-center lg:flex-col lg:items-start lg:justify-start gap-2 pt-4 lg:pt-0">
              <Image src="/assets/atom.svg" alt="debug icon" height={40} width={40} />
              <p className="text-center lg:text-left text-xl m-0 font-light">HOOKS AND UTILS</p>
            </div>

            <h2 className="text-2xl lg:text-4xl text-center lg:text-left font-medium">
              Custom Wagmi <br /> hooks and utils
            </h2>
            <p className="m-auto text-center lg:text-left lg:mx-0 max-w-[400px] md:max-w-md lg:max-w-none lg:pr-6">
              Designed to simplify interactions with your deployed smart contracts. These hooks are wrappers around{" "}
              <span className="italic">Wagmi</span>, an easy-to-use interface with typescript autocompletions for
              reading from, writing to, and monitoring events emitted by your smart contracts.
            </p>
            <p className="m-auto text-center lg:text-left lg:mx-0 max-w-[400px] md:max-w-md lg:max-w-none lg:pr-6 link">
              <TrackedLink id="Hooks" href="https://docs.scaffoldeth.io/hooks/">
                Check out all the available hooks
              </TrackedLink>
            </p>
          </div>
          <HooksExample />
        </div>
      </div>

      {/* Block Explorer */}
      <div className="bg-base-300/60">
        <div className="container max-w-[90%] lg:max-w-7xl m-auto py-24 lg:pb-20 lg:pt-28 lg:pl-4  flex flex-col justify-between items-center lg:flex-row gap-5 lg:gap-0">
          <div className="flex flex-col items-center">
            <div className="max-w-[400px] lg:max-w-none">
              <Image src="/assets/se2BlockExplorer.png" alt="Block Explorer" width={1400} height={1400} />
            </div>
          </div>

          <div className="space-y-6 flex flex-col items-center lg:pl-16">
            <div className="flex items-center justify-center lg:flex-col lg:items-start lg:justify-start gap-2 lg:w-3/4 pt-4 lg:pt-0">
              <Image src="/assets/magnifying.svg" alt="debug icon" height={20} width={20} />
              <p className="text-center lg:text-left text-xl m-0 font-light">BLOCK EXPLORER</p>
            </div>
            <div className="md:w-3/4 lg:max-w-none space-y-6">
              <h2 className="text-2xl lg:text-4xl text-center lg:text-left font-medium">
                Built-in Block Explorer to check transaction data easily during your tests
              </h2>
              <p className="m-auto text-center lg:text-left lg:mx-0 max-w-[400px] md:max-w-md lg:max-w-none lg:w-3/4">
                Review transaction data from your local tests to make sure everything is working as expected. With our
                built-in Block Explorer, you can check the transaction details from your dapp while tinkering with it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  try {
    const res = await fetch("http://projects.scaffoldeth.io/api/repositories/stats");
    const data = await res.json();
    return {
      props: {
        se2Stats: {
          totalRepositories: data.totalRepos ?? 0,
          totalStars: data.totals?.totalStars ?? 0,
          totalForks: data.totals?.totalForks ?? 0,
        },
      },
      revalidate: 21600, // Revalidate every 6 hours
    };
  } catch {
    return {
      props: { se2Stats: null },
      revalidate: 60, // Retry sooner on error
    };
  }
};

export default Home;
