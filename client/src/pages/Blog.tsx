import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { PostCard } from "@/components/PostCard";
import { AdPlaceholder } from "@/components/AdPlaceholder";
import { usePosts } from "@/hooks/use-posts";
import { Loader2 } from "lucide-react";

export default function Blog() {
  const { data: posts, isLoading, isError } = usePosts();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />

      <main className="flex-grow py-16 md:py-24">
        <div className="container mx-auto px-4">
          
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Our Blog</h1>
            <p className="text-xl text-muted-foreground">
              Explore our latest articles on saving, investing, and building a secure financial future.
            </p>
          </div>

          <AdPlaceholder slot="header" className="mb-16" />

          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="w-12 h-12 animate-spin text-primary" />
            </div>
          ) : isError ? (
            <div className="text-center py-12">
              <p className="text-destructive font-medium">Failed to load posts. Please try again later.</p>
            </div>
          ) : posts?.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No posts found yet. Check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts?.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}

          <div className="mt-16 text-center">
            <AdPlaceholder slot="content" />
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
