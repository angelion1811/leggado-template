import { LinkNavbar } from "../components/LinkNavbar"
import { Sidebar } from "./Sidebar"

export const Navbar = () => {
  return (
    <nav className="side-nav flex flex-col justify-cenetr relative">
      <LinkNavbar />
      <Sidebar />
    </nav>
  )
}
