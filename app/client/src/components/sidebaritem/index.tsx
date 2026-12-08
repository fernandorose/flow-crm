import { useState } from "react";
import { Link } from "react-router-dom";

interface SidebarItemProps {
  label: string;
  path?: string;
  children?: {
    label: string;
    path: string;
  }[];
}

const SidebarItem = ({ label, path, children }: SidebarItemProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li
      className="sidebar_item"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {path ? (
        <Link to={path}>{label}</Link>
      ) : (
        <button onClick={() => setIsOpen(!isOpen)}>{label}</button>
      )}

      {children && isOpen && (
        <ul className="submenu">
          {children.map((item) => (
            <li key={item.path}>
              <Link to={item.path}>{item.label}</Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};

export default SidebarItem;
