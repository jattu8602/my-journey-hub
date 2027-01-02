import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, BookOpen } from "lucide-react";
import { Jugnu } from "@/components/ol/Jugnu";
import { Slab, Sparkle, Wave } from "@/components/ol/bits";

const NotFound = () => {
  const location = useLocation();

  return (
    <main className="mx-auto max-w-6xl px-5 py-8 md:px-10 md:py-12">
      <div className="tile grid min-h-[calc(100svh-15rem)] place-items-center bg-lav px-6 py-14 text-center">
        <Wave className="right-0 top-0 w-72 text-lav2" />
        <Wave corner="bl" className="bottom-0 left-0 w-64 text-lav2" />
        <Sparkle className="absolute left-[18%] top-[20%] w-5 text-sun animate-twinkle" />
        <Sparkle className="absolute right-[22%] top-[30%] w-4 text-grape-2 animate-twinkle" style={{ animationDelay: "-1.3s" }} />
        <div className="relative">
          <div className="flex items-center justify-center gap-2 font-display font-black leading-none text-[clamp(5rem,20vw,11rem)]">
            <span>4</span>
            <Jugnu mood="wow" track className="h-[0.95em] w-auto" title="Jugnu the firefly, surprised" />
            <span>4</span>
          </div>
          <h1 className="mt-4 font-display font-black leading-[1.06] text-[clamp(1.7rem,5vw,3rem)]">
            This page flew <Slab>off</Slab>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-ink">
            Jugnu looked everywhere for <code className="rounded-md bg-paper/70 px-1.5 py-0.5 font-mono text-[13px]">{location.pathname}</code> and
            came back with nothing.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/" className="btn btn-primary"><ArrowLeft className="h-4 w-4" /> Back home</Link>
            <Link to="/blogs" className="btn bg-paper text-ink hover:bg-card"><BookOpen className="h-4 w-4" /> Read the blog</Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
