import { InformativeThreeData } from "../../../../data/informative"

export const InformativeThree = () => {
  return (
    <section className="pb-14 pt-16 block bg-main">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-center">
          <div className="col lg:col-10">
            <div className="mb-14 -mt-4 text-center">
              <h2 className="text-5xl font-bold transition-all duration-300 text-white">
                Más razones para que tu riqueza digital
              </h2>
              <h2 className="text-5xl font-bold transition-all duration-300 text-white">
                no acabe en un ataúd
              </h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col md:col-12">
            <h2 className="text-white font-bold text-2xl mb-4">Si tienes...</h2>
            <ul>
              {InformativeThreeData.map((elem) => (
                <li key={elem.text} className="text-white font-medium text-lg mb-2 flex items-center justify-start">
                  <span className="h-3 w-3 bg-homeExt block mr-2 absolute -left-4" />
                  {elem.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
