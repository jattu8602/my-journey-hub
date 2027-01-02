import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Jugnu } from '@/components/ol/Jugnu';
import { Waves } from '@/components/ol/bits';

/** Sign-off card at the bottom of every post. */
const PostEnd = () => (
  <div className="tile mt-16 flex flex-col items-start gap-5 bg-lav p-6 sm:flex-row sm:items-center md:p-8">
    <Waves className="inset-x-0 bottom-0 h-16 w-full text-lav2" />
    <Jugnu wave shadow={false} className="h-24 w-auto shrink-0" />
    <div className="relative">
      <p className="font-display text-2xl font-black leading-tight">
        That's the <span className="slab">whole post</span>
      </p>
      <p className="mt-2 text-[15px] text-ink">Thanks for reading to the end. There are more write-ups where this came from.</p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        <Link to="/blogs" className="btn btn-primary btn-sm">More posts <ArrowUpRight className="h-4 w-4" /></Link>
        <Link to="/" className="btn btn-sm bg-paper text-ink hover:bg-card">Back to the portfolio</Link>
      </div>
    </div>
  </div>
);

export default PostEnd;
