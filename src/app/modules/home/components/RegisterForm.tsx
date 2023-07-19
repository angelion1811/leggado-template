import { FormikProvider } from "formik";
import { useRegisterForm } from "../hooks/useRegisterForm";
import { RegisterFormInput } from "./RegisterFormInput";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export const RegisterForm = () => {
  const { formik, loading } = useRegisterForm();
  const {t} = useTranslation("RegisterForm")
  return (
    <div className=" max-w-full  py-1 px-12 block">
      <div className="row justify-center">
        <div className="col-12 md:col-10 text-center">
          <h3 className="text-main font-bold text-[5.7vw] md:text-[2vw]">{t("Form")}</h3>
        </div>
        <div className="col-12 md:col-5 text-center">
          <h6 className="text-main text-[4vw] md:text-[1vw] mb-5">{t("Form1")}</h6>
        </div>
      </div>
      <FormikProvider value={formik}>
        <form className="row justify-center" onSubmit={formik.handleSubmit}>
          <div className=" col-11 md:col-10 flex justify-center">
            <RegisterFormInput
              className ="py-2 pl-5 w-full rounded-xl drop-shadow-[0_5px_10px_rgba(0,0,0,0.5)] outline-none placeholder:text-[3.5vw] md:placeholder:text-lg"
              placeholder={t("email")}
              {...formik.getFieldProps("email")}
            />
          </div>
          <div className="col-11 md:col-10 flex justify-center">
            <RegisterFormInput
            className = "py-2 pl-5 w-full rounded-xl drop-shadow-[0_5px_10px_rgba(0,0,0,0.5)] outline-none placeholder:text-[3.5vw] md:placeholder:text-lg"
            placeholder={t("password")}
            {...formik.getFieldProps("password")}
            type={'password'}
            />
          </div>
          <div className= " col-11 md:col-10 flex justify-center">
          <RegisterFormInput
            className = "py-2 pl-5 w-full rounded-xl drop-shadow-[0_5px_10px_rgba(0,0,0,0.5)] outline-none placeholder:text-[3.5vw] md:placeholder:text-lg"
            placeholder={t("confirm_password")}
            {...formik.getFieldProps("confirm_password")}
            type={'password'}
          />
          </div>
          
          <div className="col col-10 pt-3">
            <div className="flex flex-wrap justify-center items-center mr-auto">
              <input
                type="checkbox"
                className="input border mr-3"
                id="acepted"
                {...formik.getFieldProps("agree")}
              />
              <label
                className="cursor-pointer select-none opacity-90 text-[3vw] md:text-[0.8vw]"
                htmlFor="acepted"
              >
                {t("paragraph1")}
              </label>
              <Link
                to="/legal-warning"
                className="text-main ml-2 font-bold underline  hover:opacity-100 transition-all duration-300 text-[3vw] md:text-[0.8vw]"
              >
                {t("paragraph2")}
              </Link>
              <label
                className="cursor-pointer select-none opacity-90 mx-2 text-[3vw] md:text-[0.8vw]"
                htmlFor="acepted"
              >
                {` ${t("and")} `}
              </label>
              <Link
                to="/privacy"
                className="text-main font-bold underline hover:opacity-100 transition-all duration-300 text-[3vw] md:text-[0.8vw]"
              >
                {t("paragraph3")}
              </Link>
            </div>
            {formik.touched.agree && Boolean(formik.errors.agree) && (
              <div className="text-left mt-1 mb-3 relative">
                <div className="text-white opacity-80 text-base font-medium">
                  {formik.errors.agree}
                </div>
              </div>
            )}
          </div>
          <div className="col col-11 my-4 flex justify-center">
            <button
              disabled={loading || !formik.isValid}
              type="submit"
              className="bg-main disabled:cursor-not-allowed disabled:hover:opacity-80 text-white font-semibold block py-3 px-2 text-center text-[4vw] md:text-[1vw] w-[100%] md:w-[30%] shadow-sm rounded-2xl"
            >
              {t("register")}
            </button>
          </div>
        </form>
      </FormikProvider>
    </div>
  );
};



""