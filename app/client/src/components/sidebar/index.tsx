import SidebarItem from "../sidebaritem";
import { Sidebar } from "./styles";

export const sidebarItems = [
  {
    label: "Profile",
    children: [
      { label: "My Profile", path: "/profile" },
      { label: "Account", path: "/account" },
      { label: "Security", path: "/security" },
    ],
  },
];

const SideBar = () => {
  return (
    <Sidebar>
      <div>
        <img src="/logo.svg" alt="logo" width={150} />
      </div>
      <ul className="menu">
        {sidebarItems.map((item) => (
          <SidebarItem key={item.label} {...item} />
        ))}
      </ul>
    </Sidebar>
  );
};

export default SideBar;
