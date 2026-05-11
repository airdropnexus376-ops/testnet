import { CheckCircle2, Globe2, Layers3, Sparkles } from "./icons.jsx";
import { StatCard } from "./ui.jsx";

export default function SocialProof({ t }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Layers3} value={12000} label={t.totalProjects} motion="stack" />
        <StatCard icon={CheckCircle2} value={11500} label={t.successProjects} motion="check" />
        <StatCard icon={Sparkles} value={10000} label={t.community} motion="spark" />
        <StatCard icon={Globe2} value={5000} label={t.group} motion="orbit" />
      </div>
    </section>
  );
}
