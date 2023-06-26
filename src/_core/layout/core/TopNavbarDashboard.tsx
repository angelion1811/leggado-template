import { TopBarBreadcrumbDashboard } from "../components/TopBarBreadcrumbDashboard"
import { TopBarNotifications } from "../components/TopBarNotifications"
import { TopBarProfileDashboard } from "../components/TopBarProfileDashboard"

export const TopNavbarDashboard = () => {
  return (
    <div className="top-bar flex-wrap lg:flex-nowrap">
      <TopBarBreadcrumbDashboard />
      <div className="flex justify-between lg:justify-end w-full items-center flex-wrap md:flex-nowrap">
        <TopBarNotifications />
        <TopBarProfileDashboard />
      </div>
    </div>
  )
}
