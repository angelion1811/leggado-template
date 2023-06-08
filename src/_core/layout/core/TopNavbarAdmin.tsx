import { LinkNavbarAdmin } from "../components/LinkNavBarAdmin"
import { TopBarNotificationsAdmin } from "../components/TopBarNotificationsAdmin"
import { TopBarProfileAdmin } from "../components/TopBarProfileAdmin"

export const TopNavbarAdmin = () => {
  return (
    <div className="bg-main w-screen flex flex-nowrap md:absolute">
      <LinkNavbarAdmin />
      <div className=" flex justify-between md:justify-end w-full pl-5 items-center flex-wrap md:flex-nowrap">
        <TopBarNotificationsAdmin />
        <TopBarProfileAdmin />

      </div>
    </div>
  )
}
