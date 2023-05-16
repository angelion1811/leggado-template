import { InformativeThreeData } from "../../../../data/informative"
import { TitleSection } from "../TitleSection"

export const InformativeThree = () => {
  return (
    <section className="pb-14 pt-16 block bg-main">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-center">
          <div className="col lg:col-10">
            <div className="mb-14 -mt-4 text-center">
              <TitleSection title="Más razones para que tu riqueza digital" primary secondary />
              <TitleSection title=" no acabe en un ataúd" primary secondary />
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col md:col-12">
            <h2 className="text-white font-bold text-xl md:text-2xl mb-4">Si tienes...</h2>
            <ul>
              {InformativeThreeData.map((elem) => (
                <li key={elem.text} className="text-white font-medium text-lg mb-2 flex items-center justify-start text-justify relative">
                  <span className="h-3 w-3 bg-homeExt block mr-2 absolute md:-left-4 top-2" />
                  <span className="ml-5">{elem.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
