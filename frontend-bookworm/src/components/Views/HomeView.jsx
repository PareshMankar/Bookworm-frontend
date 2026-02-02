import React from "react";
import { Star, Clock, Heart } from "lucide-react";

const FeatureCard = ({ icon, title, desc }) => (
  <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="mb-4">{icon}</div>
    <h3 className="font-serif font-bold text-lg mb-2">{title}</h3>
    <p className="text-slate-500 text-sm leading-relaxed italic">{desc}</p>
  </div>
);

export const HomeView = () => (
  <div className="animate-in fade-in duration-1000">
    <section className="relative overflow-hidden rounded-[2rem] p-12 bg-slate-900 text-white min-h-[300px] flex flex-col justify-center">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#C5A059]/20 to-transparent" />
      <h2 className="text-5xl font-serif font-bold mb-4 relative z-10 italic">
        Your private world of stories, <span className="text-[#C5A059] underline decoration-white/20 underline-offset-8">carefully chosen.</span>
      </h2>
      <p className="text-slate-400 font-serif text-xl max-w-xl">A curated collection for those who read deeply and live intentionally.</p>
    </section>

    <div className="grid md:grid-cols-3 gap-6 mt-12">
      <FeatureCard icon={<Star className="text-amber-400" />} title="Curated with Care" desc="Every book is chosen for how it feels." />
      <FeatureCard icon={<Clock className="text-blue-400" />} title="Read Without Owning" desc="Borrow books for a short while." />
      <FeatureCard icon={<Heart className="text-rose-400" />} title="A Shelf That's Yours" desc="Books you buy stay with you forever." />
    </div>
  </div>
);