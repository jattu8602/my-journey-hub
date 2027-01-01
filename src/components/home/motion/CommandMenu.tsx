import { Copy, FileText, FolderGit2, Hash, Moon, PenLine, SquareArrowOutUpRight } from "lucide-react"
import { toast } from "sonner"
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@/components/ui/command"
import { DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { posts, profile, projects } from "@/data/portfolio"

const sections = [
  ["hero", "Home"], ["about", "About"], ["flagship", "Outlawed 2.0"], ["projects", "More work"], ["journey", "Journey"], ["honors", "Battle record"],
  ["stack", "Loadout"], ["writing", "Writing"], ["certifications", "Credentials"], ["contact", "Contact"],
]
const pages = [["/blogs", "All blog posts"], ["/code", "Code playground"], ["/design", "The Gazette"], ["/dragon", "Dragon"]]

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
          {sections.map(([id, label]) => (
            <CommandItem key={id} value={`section ${label}`} onSelect={run(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }))}>
              <Hash /> {label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Projects">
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
          {pages.map(([to, label]) => (
            <CommandItem key={to} value={`page ${label}`} onSelect={run(() => navigate(to))}>
              <FileText /> {label}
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
