import { AboutDetailsData } from "../../../../data/aboutDetails"
import { AboutDetailsCard } from "../AboutDetailsCard"

export const SectionAboutDetails = () => {
  return (
    <section className="pb-14 pt-16 block bg-white">
      <div className="container mx-auto px-[15px] lg:px-0">
        <div className="row my-8">
          {
            AboutDetailsData.map(elem => (
              <AboutDetailsCard item={elem} key={elem.title} />
            ))
          }
        </div>
      </div>
    </section>
  )
}
