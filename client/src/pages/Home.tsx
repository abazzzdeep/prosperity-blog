import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { PostCard } from "@/components/PostCard";
import { AdPlaceholder } from "@/components/AdPlaceholder";
import { usePosts } from "@/hooks/use-posts";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, TrendingUp, ShieldCheck, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { data: posts, isLoading } = usePosts();

  // Featured Categories
  const features = [
    {
      icon: TrendingUp,
      title: "Smart Investing",
      desc: "Learn the basics of growing your wealth steadily over time."
    },
    {
      icon: ShieldCheck,
      title: "Budgeting Basics",
      desc: "Simple strategies to save more without sacrificing your lifestyle."
    },
    {
      icon: BookOpen,
      title: "Financial Literacy",
      desc: "Understand the jargon and take control of your financial future."
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-secondary/30 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-1.5 mb-6 text-sm font-medium text-primary bg-primary/10 rounded-full"
            >
              Start Your Journey to Financial Freedom
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground mb-6 leading-tight text-balance"
            >
              Master Your Money, <br/> 
              <span className="text-primary italic">Secure Your Future</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              Practical tips, simple guides, and honest advice for students and young professionals looking to build wealth the right way.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/blog">
                <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6 rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all">
                  Start Reading <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 py-6 rounded-xl border-2 hover:bg-secondary/50">
                  Our Mission
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Abstract Background Decoration */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-30 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -left-24 w-72 h-72 bg-blue-200 rounded-full blur-3xl" />
        </div>
      </section>

      {/* Ad Space */}
      <div className="bg-white border-y border-border/50 py-4">
        <div className="container mx-auto px-4">
          <AdPlaceholder slot="header" />
        </div>
      </div>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-2xl bg-secondary/20 hover:bg-secondary/40 transition-colors text-center"
              >
                <div className="inline-flex p-4 rounded-xl bg-white shadow-sm mb-6 text-primary">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Posts */}
      <section className="py-20 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-primary font-bold tracking-wider uppercase text-sm">From the Blog</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mt-2">Latest Articles</h2>
            </div>
            <Link href="/blog">
              <Button variant="ghost" className="hidden md:flex">View All Posts <ArrowRight className="ml-2 w-4 h-4" /></Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-[400px] bg-gray-100 animate-pulse rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {posts?.slice(0, 3).map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}

          <div className="mt-12 text-center md:hidden">
            <Link href="/blog">
              <Button variant="outline" className="w-full">View All Posts</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Join the Circle</h2>
          <p className="text-primary-foreground/80 text-lg mb-8">
            Get weekly financial tips delivered straight to your inbox. No spam, just value.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-grow px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <Button size="lg" variant="secondary" className="py-6 px-8 rounded-xl font-bold">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
