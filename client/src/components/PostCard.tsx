import { Link } from "wouter";
import { type Post } from "@shared/schema";
import { format } from "date-fns";
import { ArrowRight } from "lucide-react";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group flex flex-col h-full bg-white rounded-2xl border border-border/50 hover:border-primary/20 hover:shadow-lg transition-all duration-300 overflow-hidden">
      {/* Image Container */}
      {post.imageUrl && (
        <div className="aspect-[16/9] w-full overflow-hidden bg-secondary/30 relative">
          <img 
            src={post.imageUrl} 
            alt={post.title}
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4">
            <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-primary shadow-sm">
              {post.category}
            </span>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="flex flex-col flex-grow p-6 md:p-8">
        <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
          <time dateTime={post.createdAt?.toString()}>
            {post.createdAt ? format(new Date(post.createdAt), "MMMM d, yyyy") : "Recently"}
          </time>
          <span>•</span>
          <span>5 min read</span>
        </div>

        <h3 className="text-xl md:text-2xl font-serif font-bold text-foreground mb-3 group-hover:text-primary transition-colors leading-tight">
          <Link href={`/blog/${post.slug}`} className="hover:underline decoration-2 underline-offset-4 decoration-primary/30 hover:decoration-primary">
            {post.title}
          </Link>
        </h3>

        <p className="text-muted-foreground line-clamp-3 mb-6 flex-grow leading-relaxed">
          {post.excerpt}
        </p>

        <Link href={`/blog/${post.slug}`} className="inline-flex items-center text-sm font-semibold text-primary hover:text-primary/80 transition-colors">
          Read Article <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
