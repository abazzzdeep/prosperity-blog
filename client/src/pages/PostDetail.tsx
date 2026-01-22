import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { AdPlaceholder } from "@/components/AdPlaceholder";
import { usePost } from "@/hooks/use-posts";
import { useRoute } from "wouter";
import { format } from "date-fns";
import { Loader2, ArrowLeft, Calendar, User, Tag } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function PostDetail() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug || "";
  const { data: post, isLoading, isError } = usePost(slug);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <div className="flex-grow flex items-center justify-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary" />
        </div>
        <Footer />
      </div>
    );
  }

  if (isError || !post) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <div className="flex-grow flex flex-col items-center justify-center p-4 text-center">
          <h1 className="text-4xl font-serif font-bold mb-4">Post Not Found</h1>
          <p className="text-muted-foreground mb-8">The article you are looking for doesn't exist or has been moved.</p>
          <Link href="/blog">
            <Button>Back to Blog</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />

      <main className="flex-grow">
        {/* Hero Header */}
        <div className="bg-secondary/20 border-b border-border/50 py-16 md:py-24">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <Link href="/blog" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Articles
            </Link>
            
            <div className="flex items-center justify-center gap-2 mb-6">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wide">
                {post.category}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-8 leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <time>{post.createdAt ? format(new Date(post.createdAt), "MMMM d, yyyy") : "Unknown Date"}</time>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>Editorial Team</span>
              </div>
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4" />
                <span>5 min read</span>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Main Content */}
            <article className="lg:col-span-8">
              {post.imageUrl && (
                <div className="rounded-2xl overflow-hidden mb-12 shadow-lg">
                  {/* unspash hero image finance */}
                  <img src={post.imageUrl} alt={post.title} className="w-full h-auto" />
                </div>
              )}

              {/* Ad before content */}
              <AdPlaceholder slot="content" className="mb-12" />

              <div className="prose prose-lg prose-headings:font-serif prose-headings:font-bold prose-p:text-slate-600 prose-a:text-primary prose-a:no-underline hover:prose-a:underline max-w-none">
                {/* 
                  In a real app, this would be parsed Markdown or rich text. 
                  For now, we render the raw content but styled nicely.
                */}
                <div dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br/>') }} />
              </div>

              {/* Ad in middle of content */}
              <div className="my-12">
                <AdPlaceholder slot="content" />
              </div>

              {/* Tags / Share */}
              <div className="mt-12 pt-8 border-t border-border">
                <h4 className="font-serif font-bold text-lg mb-4">Share this article</h4>
                <div className="flex gap-4">
                  <Button variant="outline" size="sm">Facebook</Button>
                  <Button variant="outline" size="sm">Twitter</Button>
                  <Button variant="outline" size="sm">LinkedIn</Button>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-8">
              <div className="sticky top-24 space-y-8">
                {/* Author Box */}
                <div className="bg-white p-6 rounded-2xl border border-border shadow-sm">
                  <h3 className="font-serif font-bold text-xl mb-4">About Prosperity Circle</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    We help beginners navigate the complex world of personal finance. Simple advice for a secure future.
                  </p>
                  <Link href="/about">
                    <Button variant="link" className="p-0 h-auto text-primary">Read More &rarr;</Button>
                  </Link>
                </div>

                {/* Sidebar Ad */}
                <AdPlaceholder slot="sidebar" />

                {/* Categories */}
                <div className="bg-secondary/20 p-6 rounded-2xl">
                  <h3 className="font-serif font-bold text-lg mb-4">Categories</h3>
                  <ul className="space-y-3">
                    {["Investing", "Budgeting", "Saving", "Retirement", "Lifestyle"].map(cat => (
                      <li key={cat}>
                        <Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors flex justify-between items-center group">
                          <span>{cat}</span>
                          <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
