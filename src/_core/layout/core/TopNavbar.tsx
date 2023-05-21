import { TopBarBreadcrumb } from "../components/TopBarBreadcrumb"
import { TopBarNotifications } from "../components/TopBarNotifications"
import { TopBarProfile } from "../components/TopBarProfile"

export const TopNavbar = () => {
  return (
    <div className="top-bar flex-wrap lg:flex-nowrap">
      <TopBarBreadcrumb />
      <div className="flex justify-between lg:justify-end w-full items-center flex-wrap md:flex-nowrap">
        <TopBarNotifications />
        <TopBarProfile />
      </div>
    </div>
  )
}
