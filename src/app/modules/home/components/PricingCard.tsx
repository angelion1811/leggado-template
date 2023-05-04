interface Props {
  title: string;
  top?: boolean;
}
export const PricingCard = ({ title, top }: Props) => {
  return (
    <div className={`col md:col-4 ${top ? '' : ''}`}>
      <div className="pt-12 pb-24 md:pb-12 px-4 bg-white rounded-lg shadow-sm">
        <h4 className="font-bold text-xl text-main">{title}</h4>
      </div>
    </div>
  )
}