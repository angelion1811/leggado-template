interface Props {
  paragraph: string[]
}
export const CardInformative = ({ paragraph }: Props) => {
  return (
    <div className="col lg:col-6">
      <div className="text-justify text pt-6 pl-7 pb-9 pr-7 mb-7 rounded-xl shadow-2xl text-main lg:max-w-[500px] min-h-[250px]">
        {paragraph.map((elem, index) => (
          <p className="text-base text-main" key={index}>
            {elem}
          </p>
        ))}
      </div>
    </div>
  )
}
