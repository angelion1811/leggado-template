import { LinkNavbarUsers2 } from "../components/LinkNavBarUsers2"
import { TopBarNotificationsUsers2 } from "../components/TopBarNotificationsUsers2"

export const TopNavbarUsers2 = () => {
  return (
    <div className="w-full flex-wrap lg:flex-nowrap md:bg-main">
      <div className=" flex justify-between w-full pl-5 lg:items-center flex-wrap md:flex-nowrap">
        <LinkNavbarUsers2 />
        <TopBarNotificationsUsers2 />
      </div>
    </div>
  )
}
