import { LinkNavbarAdmin } from "../components/LinkNavBarAdmin"
import { TopBarNotificationsAdmin } from "../components/TopBarNotificationsAdmin"
import { TopBarProfileAdmin } from "../components/TopBarProfileAdmin"

export const TopNavbarAdmin = () => {
  return (
    <div className="flex flex-wrap lg:flex-nowrap md:bg-main">
      <LinkNavbarAdmin />
      <div className=" flex justify-between lg:justify-end w-full pl-5 items-center flex-wrap md:flex-nowrap">
        <TopBarNotificationsAdmin />
        <TopBarProfileAdmin />

      </div>
    </div>
  )
}
