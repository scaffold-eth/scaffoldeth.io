export const SKILL_MD_URL = "https://docs.scaffoldeth.io/SKILL.md";

export const SkillsExample = () => {
  return (
    <div className="w-full max-w-[600px] mx-auto lg:mr-0 bg-white rounded-2xl p-6 drop-shadow-[0px_0px_10px_rgba(139,178,241,0.50)]">
      <div className="bg-base-300/40 w-full border border-primary rounded-3xl p-5 lg:p-6 text-xs lg:text-sm font-mono space-y-4">
        <div className="space-y-1.5">
          <p className="m-0 text-xs uppercase tracking-wider text-gray-600">Prompt</p>
          <p className="m-0 text-[#006E67] break-all">{SKILL_MD_URL}</p>
          <p className="m-0 text-gray-800">Build a gated content app with x402 stablecoin payments.</p>
        </div>

        <div className="border-t border-primary/40 pt-4 space-y-1.5">
          <p className="m-0 text-xs uppercase tracking-wider text-gray-600">Loaded in your project</p>
          <p className="m-0">
            <span className="text-[#5638D8]">AGENTS.md</span>{" "}
            <span className="text-gray-600"># stack, hooks, commands</span>
          </p>
          <p className="m-0">
            <span className="text-[#5638D8]">.agents/skills/x402/SKILL.md</span>{" "}
            <span className="text-gray-600"># SE-2 wiring</span>
          </p>
          <p className="m-0">
            <span className="text-[#5638D8]">.agents/skills/security/SKILL.md</span>{" "}
            <span className="text-gray-600"># + ETHSkills</span>
          </p>
        </div>
      </div>
    </div>
  );
};
