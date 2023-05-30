import { Link } from "react-router-dom"
import Logo from '../../../assets/media/logo/logo-white.webp'
export const LinkNavbarAdmin = () => {
  return (
    <Link to="/" className="">
      <img
        alt="Legaddo digital"
        className="collapse w-1 md:visible md:w-56"
        src={Logo}
      />
    </Link>
  )
}
