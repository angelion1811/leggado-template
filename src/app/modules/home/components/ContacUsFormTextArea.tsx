/* eslint-disable @typescript-eslint/no-explicit-any */

import { useField } from "formik";

export const ContacUsFormTextArea = ({ ...props }: any) => {
  const [field, meta] = useField(props);

  return (
    <div className={`col ${props.full ? "col-12" : "lg:col-6"}`}>
      <div className="relative py-3">
        <label htmlFor="" className="text-white text-lg font-medium">
          {props.label}
        </label>
        <textarea
          rows={3}
          {...field}
          className="h-auto block w-full py-3 px-4 text-base font-normal leading-normal
       text-white bg-transparent bg-clip-padding shadow-none transition-colors duration-150 overflow-visible border-b-4 border-white outline-none  "
          {...props}
        ></textarea>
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
