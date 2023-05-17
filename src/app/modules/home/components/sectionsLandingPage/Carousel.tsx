import { TitleSection } from "../TitleSection"

export const SectionCarousel = () => {
  return (
    <section className="py-28 block bg-white">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-center">
          <div className="col lg:col-10">
            <div className="mb-14 -mt-4 text-center">
              <TitleSection title="Más razones para que tu riqueza digital" secondary />
              <TitleSection title=" no acabe en un ataúd" secondary />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
