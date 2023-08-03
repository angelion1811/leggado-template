import { LinkNavbarAdmin } from "../components/LinkNavBarAdmin"
//import { TopBarNotificationsAdmin } from "../components/TopBarNotificationsAdmin"
import { TopBarProfileAdmin } from "../components/TopBarProfileAdmin"

export const TopNavbarAdmin = () => {
  return (
    <div className="bg-main flex items-center flex-wrap md:flex-nowrap h-[10vh]">
      <LinkNavbarAdmin />
      <div className=" flex justify-center md:justify-end w-full pr-10 items-center flex-wrap md:flex-nowrap">
        {/*<TopBarNotificationsAdmin />*/}
        <TopBarProfileAdmin />

      </div>
    </div>
  )
}
