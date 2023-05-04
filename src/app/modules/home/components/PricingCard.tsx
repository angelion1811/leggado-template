interface Props {
  title: string;
  price: number;
  top?: boolean;
}
export const PricingCard = ({ title, top, price }: Props) => {
  return (
    <div className={`col md:col-4 ${top ? "" : ""}`}>
      <div className="pt-12 pb-24 md:pb-12 px-4 bg-white rounded-lg shadow-sm">
        <h4 className="font-bold text-xl text-main mb-4">{title}</h4>
        <div className="flex justify-center items-center">
          <span className="mr-2 self-start">$</span>
          <span className="text-4xl font-bold text-main">{price}</span>/{" "}
          <span className="text-lg text-main font-semibold">mes</span>
        </div>
      </div>
    </div>
  );
};
