import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import TableOfContents from "./TableOfContents";
import { useState } from "react";

interface TOCItem {
  id: string;
  title: string;
  level: number;
}

interface MobileTableOfContentsProps {
  items: TOCItem[];
}

const MobileTableOfContents = ({ items }: MobileTableOfContentsProps) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <button type="button" className="btn btn-ghost btn-sm">
            <Menu className="h-4 w-4" />
            Contents
          </button>
        </SheetTrigger>
        <SheetContent side="right" className="w-[84vw] overflow-y-auto border-0 bg-paper sm:w-[350px]">
          <SheetHeader className="mb-6">
            <SheetTitle className="font-display text-xl font-extrabold">Contents</SheetTitle>
          </SheetHeader>
          <TableOfContents
            items={items}
            onItemClick={() => setOpen(false)}
          />
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileTableOfContents;
