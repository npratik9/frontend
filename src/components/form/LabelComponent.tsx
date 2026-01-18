export interface ILabelProps {
  htmlFor?: string;
  value: string;
}

export const LabelComponent = ({htmlFor, value}: Readonly<ILabelProps>) => {
  return (
    <>
      <label htmlFor={htmlFor} className="w-1/3 text-gray-950 dark:text-gray-100">
        {value}
      </label>
    </>
  );
}