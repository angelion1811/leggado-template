interface Props {
  title: string;
  primary?: boolean;
  secondary?: boolean;
}
export const TitleSection = ({ title, primary, secondary }: Props) => {
  return (
    <h1
      className={`${primary ? "text-white" : "text-main"
        } ${secondary ? 'lg:text-5xl' : 'lg:text-6xl'} text-3xl md:text-5xl  font-bold transition-all duration-300 p-0 m-0`}
    >
      {title}
    </h1>
  );
};
