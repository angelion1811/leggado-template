import { LinkNavbar } from "../components/LinkNavbar"
import { SidebarUsers } from "./SidebarUsers"

export const NavbarUsers = () => {
  return (
    <nav className="side-nav flex flex-col justify-cenetr relative">
      <LinkNavbar />
      <SidebarUsers />
    </nav>
  )
}
