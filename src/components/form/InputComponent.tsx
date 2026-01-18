import type { BaseSyntheticEvent } from "react";
import { Controller } from "react-hook-form";

interface ITextInputComponentProps{
  // eslint-disable-next-line
  control: any, 
  name: string, 
  errorMessage?: null | string,
  type?: "text" | "url" | "tel" | "number" | "email"
}

interface ISingleOptionType{
  label: string, value: string
}

interface ISingleFileComponentProps extends ITextInputComponentProps {
  thumb?: string | Blob
}

interface ISelectOptionComponentProps extends ITextInputComponentProps {
  options: Array<ISingleOptionType>
}

export const TextInputComponent = ({control, name, errorMessage,type}: Readonly<ITextInputComponentProps>) => {
  return (
    <>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <>
            <input
              type={type}
              className="border w-full border-gray-400 dark:border-gray-400 bg-gray-200 dark:bg-gray-500 p-2 rounded-md  text-gray-900 dark:text-gray-50"
              {...field}
            />
            <span className="text-sm text-red-400 italic">{errorMessage}</span>
          </>
        )}
      />
    </>
  );
}


export const SingleFileComponent = ({
  control,
  name,
  errorMessage,
  thumb=''
}: Readonly<ISingleFileComponentProps>) => {
  return (
    <>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <>
            {thumb ? (
              <div className="flex gap-10">
                <div className="flex flex-col gap-1 w-2/3">
                  <input
                    type="file"
                    onChange={(e: BaseSyntheticEvent) => {
                      field.onChange(e.target.files[0]);
                    }}
                    className="border w-full border-gray-400 dark:border-gray-400 bg-gray-200 dark:bg-gray-500 p-2 rounded-md  text-gray-900 dark:text-gray-50"
                  />
                  <span className="text-sm text-red-400 italic">
                    {errorMessage}
                  </span>
                </div>

                <div className="flex w-1/3">
                  <div className="w-full">
                    <img
                      src={
                        typeof thumb === "string"
                          ? thumb
                          : URL.createObjectURL(thumb)
                      }
                    />
                  </div>
                </div>
              </div>
            ) : (
              <>
                <input
                  type="file"
                  onChange={(e: BaseSyntheticEvent) => {
                    field.onChange(e.target.files[0]);
                  }}
                  className="border w-full border-gray-400 dark:border-gray-400 bg-gray-200 dark:bg-gray-500 p-2 rounded-md  text-gray-900 dark:text-gray-50"
                />
                <span className="text-sm text-red-400 italic">
                  {errorMessage}
                </span>
              </>
            )}
          </>
        )}
      />
    </>
  );
};

export const EmailInputComponent = ({
  control,
  name,
  errorMessage,
}: Readonly<ITextInputComponentProps>) => {
  return (
    <>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <>
            <input
              type="text"
              className="border w-full border-gray-400 dark:border-gray-400 bg-gray-200 dark:bg-gray-500 p-2 rounded-md  text-gray-900 dark:text-gray-50"
              {...field}
            />
            <span className="text-sm text-red-400 italic">{errorMessage}</span>
          </>
        )}
      />
    </>
  );
};


export const PasswordInputComponent = ({
  control,
  name,
  errorMessage,
}: Readonly<ITextInputComponentProps>) => {
  return (
    <>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <>
            <input
              type="password"
              className="border w-full border-gray-400 dark:border-gray-400 bg-gray-200 dark:bg-gray-500 p-2 rounded-md  text-gray-900 dark:text-gray-50"
              {...field}
            />
            <span className="text-sm text-red-400 italic">{errorMessage}</span>
          </>
        )}
      />
    </>
  );
};

export const SelectOptionComponent = ({
  name,
  control,
  errorMessage,
  options,
}: Readonly<ISelectOptionComponentProps>) => {
  return (
    <>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <>
            <select
              className="border w-full border-gray-400 dark:border-gray-400 bg-gray-200 dark:bg-gray-500 p-2 rounded-md  text-gray-900 dark:text-gray-50"
              {...field}
            >
              <option value="">-- Select Any One --</option>
              {options &&
                options.map((option: ISingleOptionType) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
            </select>
            <span className="text-sm text-red-400 italic">{errorMessage}</span>
          </>
        )}
      />
    </>
  );
};


export const MultipleOptionSingleSelectComponent = ({
  name,
  control,
  errorMessage,
  options,
}: Readonly<ISelectOptionComponentProps>) => {
  return (
    <>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <>
            
              {options &&
                options.map((option: ISingleOptionType) => (
                  <>
                    <input type="radio" {...field} value={option.value} />{option.label}
                  </>
                ))}
            
            <span className="text-sm text-red-400 italic">{errorMessage}</span>
          </>
        )}
      />
    </>
  );
};