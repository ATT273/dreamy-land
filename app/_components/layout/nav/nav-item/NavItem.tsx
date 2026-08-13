import Link from "next/link";
import React from "react";

interface NavItemProps {
  item: {
    name: string;
    href: string;
  };
}
const NavItem = ({ item }: NavItemProps) => {
  return (
    <Link href={item.href}>
      <li className="cursor-pointer py-2 border-b-2 border-transparent hover:border-amber-400 dark:text-white text-zinc-800">
        {item.name}
      </li>
    </Link>
  );
};

export default NavItem;
