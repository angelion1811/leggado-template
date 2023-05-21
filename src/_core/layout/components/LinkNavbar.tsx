import { Link } from "react-router-dom"
import Logo from '../../../assets/media/logo/logo-white.webp'
export const LinkNavbar = () => {
  return (
    <Link to="/" className="flex items-center pl-5 pt-8">
      <img
        alt="Legaddo digital"
        className="w-72"
        src={Logo}
      />
    </Link>
  )
}
