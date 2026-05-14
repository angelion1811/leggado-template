
import { RegisterForm } from "../RegisterForm"
import { RegisterInfo } from "../RegisterInfo"
export const RegisterSection = () => {
  return (
    <section className="block pt-2 pb-12 bg-[yellow] bg-center bg-no-repeat relative z-30 bg-danger">
      <div className="container mx-auto px-[15px] z-20 relative bg-[blue]">
        <div className="row justify-center mb-12">
          <div className="col lg:col-12">
            <div className="bg-white overflow-hidden flex flex-wrap">
              <RegisterForm />
              <RegisterInfo />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute top-0 opacity-40 left-0 right-0 bottom-0 w-full bg-white z-10" />
    </section>
  )
}
