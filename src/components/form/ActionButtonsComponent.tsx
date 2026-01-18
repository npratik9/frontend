import type { ReactNode } from "react";

export interface IActionButtonsProps{
  isDisabled?: boolean,
  btnLabel?: ReactNode 
}
export const CancelButton = ({isDisabled, btnLabel='Cancel'}: Readonly<IActionButtonsProps>) => {
  return (
    <>
      <button
        type="reset"
        disabled={isDisabled}
        className="disabled:cursor-not-allowed disabled:bg-red-900/40 w-full bg-red-900 p-2 rounded-md hover:bg-red-800 hover:scale-98 transition hover:cursor-pointer"
      >
        {btnLabel}
      </button>
    </>
  );
}

export const SubmitButton = ({isDisabled, btnLabel='Submit'}: Readonly<IActionButtonsProps>) => {
  return (
    <>
      <button
        type="submit"
        disabled={isDisabled}
        className="disabled:cursor-not-allowed disabled:bg-teal-900/40 w-full bg-teal-900 p-2 rounded-md hover:bg-teal-800 hover:scale-98 transition hover:cursor-pointer"
      >
        {btnLabel}
      </button>
    </>
  );
}