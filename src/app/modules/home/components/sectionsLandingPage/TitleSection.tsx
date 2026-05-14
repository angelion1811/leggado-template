
interface ITitleSection {
  title: string|null|undefined
}
export const TitleSection = ({title="Title"}: ITitleSection) => {
  return (
    <section className="shadow-polygon">
      <div className="pt-48 pb-48 block  bg-white title-div">
        <div className="container mx-auto px-[15px]">
          <div className="row justify-center ">
            <div className="col lg:col-10 ">
              <div className="mb-14 -mt-4 justify-center flex flex-col ">
                <h2 className=" text-5xl font-bold transition-all duration-300 text-main">
                  {title}
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
