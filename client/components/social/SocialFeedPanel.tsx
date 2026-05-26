import { Heart, MessageCircle, Share2, Trophy } from "lucide-react";

const posts = [
  { user: "Nova", action: "shared a recursion replay", stat: "1.8k XP" },
  { user: "Mira", action: "beat the Array Pulse boss", stat: "Loop Sage" },
  { user: "Kai", action: "published a graph traversal clip", stat: "42 likes" }
];

export function SocialFeedPanel() {
  return (
    <section className="glass rounded-lg p-5">
      <div className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
        <Trophy size={18} className="text-solar" />
        Community Feed
      </div>
      <div className="space-y-3">
        {posts.map((post) => (
          <article key={post.user} className="rounded-lg border border-white/10 bg-black/20 p-4">
            <p className="font-bold text-white">{post.user} <span className="font-normal text-ink/65">{post.action}</span></p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold uppercase tracking-wider text-ink/55">
              <span className="rounded-md bg-white/10 px-2 py-1">{post.stat}</span>
              <span className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-1"><Heart size={13} /> React</span>
              <span className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-1"><MessageCircle size={13} /> Comment</span>
              <span className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-1"><Share2 size={13} /> Clip</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
