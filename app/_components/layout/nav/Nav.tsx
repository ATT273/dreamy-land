import { cn } from "@/lib/utils";
import NavItem from "./nav-item/NavItem";

const NAV_ITEMS = [
  { name: "Home", href: "/" },
  { name: "Members", href: "/members" },
];

interface NavProps {
  className?: string;
  listClassName?: string;
}
const Nav = ({ className, listClassName }: NavProps) => {
  return (
    <nav className={cn("absolute top-0 left-0 w-full bg-transparent z-999 text-zinc-900 dark:text-white", className)}>
      <ul className={cn("w-full px-4 flex flex-row gap-4 justify-end", listClassName)}>
        {NAV_ITEMS.map((item) => {
          return <NavItem key={item.name} item={item} />;
        })}
      </ul>
    </nav>
  );
};

export default Nav;
