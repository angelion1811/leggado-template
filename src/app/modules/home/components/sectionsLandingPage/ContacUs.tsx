import { ContacUsForm } from "../ContacUsForm"
import { ContacUsInfo } from "../ContacUsInfo"

export const SectionContacUs = () => {
  return (
    <section className="block pt-24 pb-12 bg-white">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-center">
          <div className="col lg:col-12">
            <div className="bg-white overflow-hidden rounded-3xl flex flex-wrap">
              <ContacUsForm />
              <ContacUsInfo />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
