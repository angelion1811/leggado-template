
import { TopBarProfileDashboard } from "../components/TopBarProfileDashboard"

export const TopNavbarDashboard = () => {
  return (
    <div className="top-bar flex-wrap lg:flex-nowrap">
      <div className="flex justify-center lg:justify-end w-full items-center flex-wrap md:flex-nowrap">
        <TopBarProfileDashboard />
      </div>
    </div>
  )
}
