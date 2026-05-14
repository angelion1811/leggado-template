//import { ContacUsForm } from "../ContacUsForm"
import { ContacUsFormNew } from "../ContacUsFormNew"
import { ContacUsInfo } from "../ContacUsInfo"

export const SectionContacUs = () => {
  return (
    <section id="contact" className="block pt-24 pb-12 bg-formContact bg-center bg-no-repeat relative z-30">
      <div className="container mx-auto px-[15px] z-20 relative">
        <div className="row justify-center mb-12">
          <div className="col lg:col-12">
            <div className="bg-white overflow-hidden rounded-3xl flex flex-wrap">
              <ContacUsFormNew />
              <ContacUsInfo />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute top-0 opacity-40 left-0 right-0 bottom-0 w-full bg-white z-10" />
    </section>
  )
}
