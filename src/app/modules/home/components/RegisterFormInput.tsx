/* eslint-disable @typescript-eslint/no-explicit-any */

import { useField } from "formik";

export const RegisterFormInput = ({ ...props }: any) => {
  const [field, meta] = useField(props)

  return (
    <div className={`col col-10 bg-[white]  my-3 rounded-2xl`}>
      <div className="relative py-1 ">
        <label htmlFor="" className="text-main text-lg font-medium">
          {props.label}
        </label>
        <input
          {...field}
          type="text"
          className="h-auto block w-full py-2 px-4 text-base font-normal leading-normal
       text-main bg-transparent bg-clip-padding shadow-none transition-colors duration-150 overflow-visible border-b-4 border-white outline-none  "
          {...props}
        />
        {meta.touched && Boolean(meta.error) && (
          <div className="text-left mt-1 mb-3 relative">
            <div className="text-white opacity-80 text-base font-medium">
              {meta.error}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
