import { Link } from "react-router-dom"
import Logo from '../../../assets/media/logo/logo-white.webp'
export const LinkNavbarUsers2 = () => {
  return (
    <Link to="/" className="">
      <img
        alt="Legaddo digital"
        className="w-36 md:w-56"
        src={Logo}
      />
    </Link>
  )
}
