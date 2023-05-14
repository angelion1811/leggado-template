interface Props {
  title: string;
  notPermited?: boolean;
}
export const LiPricingCard = ({ title, notPermited }: Props) => {
  return (
    <li className="py-3">
      <span className={`text-main text-lg lg:text-xl font-normal ${notPermited ? 'line-through text-gray-900 opacity-50' : ''} group-hover:text-white`}>
        {title}
      </span>
    </li>
  )
}
