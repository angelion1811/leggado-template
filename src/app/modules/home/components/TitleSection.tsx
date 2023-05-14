interface Props {
  title: string;
  primary?: boolean;
}
export const TitleSection = ({ title, primary }: Props) => {
  return (
    <h1
      className={`${primary ? "text-white" : "text-main"
        } text-3xl md:text-5xl lg:text-6xl font-bold transition-all duration-300 p-0 m-0`}
    >
      {title}
    </h1>
  );
};
