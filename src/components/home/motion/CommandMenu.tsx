import { Copy, FileText, FolderGit2, Hash, Moon, PenLine, SquareArrowOutUpRight } from "lucide-react"
import { toast } from "sonner"
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@/components/ui/command"
import { DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { flagship, posts, profile, projects } from "@/data/portfolio"
import { goSection, pages, sections } from "@/lib/nav"

/** Ctrl/Cmd + K palette: jump to a section, open a project or post, or run a quick action. */
export default function CommandMenu({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const navigate = (to: string) => window.dispatchEvent(new CustomEvent("route-go", { detail: to }))
  const run = (fn: () => void) => () => {
    onOpenChange(false)
    // Let the dialog close and release scroll lock before scrolling or navigating.
    setTimeout(fn, 60)
  }
  const external = (href: string) => run(() => window.open(href, "_blank", "noopener,noreferrer"))

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <DialogTitle className="sr-only">Command menu</DialogTitle>
      <DialogDescription className="sr-only">Search sections, projects, posts and quick actions.</DialogDescription>
      <CommandInput placeholder="Jump to a section, project or post…" />
      <CommandList>
        <CommandEmpty>Nothing matches that.</CommandEmpty>
        <CommandGroup heading="Sections">
          {sections.map((sec) => (
            <CommandItem key={sec.id} value={`section ${sec.label}`} onSelect={run(() => goSection(sec.id))}>
              <Hash /> {sec.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Projects">
          <CommandItem value={`project ${flagship.name} outlawed`} onSelect={external(flagship.href)}>
            <FolderGit2 /> {flagship.name}
            <span className="ml-auto font-mono text-[10px] text-muted-foreground">outlawed.live</span>
          </CommandItem>
          {projects.filter((p) => p.href).map((p) => (
            <CommandItem key={p.id} value={`project ${p.name} ${p.tag}`} onSelect={external(p.href!)}>
              <FolderGit2 /> {p.name}
              <span className="ml-auto font-mono text-[10px] text-muted-foreground">{p.linkLabel}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Writing">
          {posts.map((p) => (
            <CommandItem key={p.slug} value={`post ${p.title}`} onSelect={run(() => navigate(`/blog/${p.slug}`))}>
              <PenLine /> {p.title}
              <span className="ml-auto font-mono text-[10px] text-muted-foreground">{p.readTime}</span>
            </CommandItem>
          ))}
          <CommandItem value="page all blog posts" onSelect={run(() => navigate("/blogs"))}>
            <FileText /> All blog posts
          </CommandItem>
          {pages.filter((pg) => pg.to !== "/blogs").map((pg) => (
            <CommandItem key={pg.to} value={`page ${pg.label}`} onSelect={run(() => navigate(pg.to))}>
              <FileText /> {pg.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem value="copy email address" onSelect={run(() => navigator.clipboard?.writeText(profile.email).then(() => toast("Email copied"), () => toast("Couldn't copy. The address is in the contact section.")))}>
            <Copy /> Copy email address
          </CommandItem>
          <CommandItem value="toggle theme dark light" onSelect={run(() => window.dispatchEvent(new Event("toggle-theme")))}>
            <Moon /> Toggle light / dark
          </CommandItem>
          <CommandItem value="open github" onSelect={external(profile.links.github)}>
            <SquareArrowOutUpRight /> GitHub
          </CommandItem>
          <CommandItem value="open linkedin" onSelect={external(profile.links.linkedin)}>
            <SquareArrowOutUpRight /> LinkedIn
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
