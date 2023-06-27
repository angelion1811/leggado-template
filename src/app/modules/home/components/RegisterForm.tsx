import { FormikProvider } from "formik";
import { useRegisterForm } from "../hooks/useRegisterForm";
import { RegisterFormInput } from "./RegisterFormInput";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export const RegisterForm = () => {
  const { formik, loading } = useRegisterForm();
  const {t} = useTranslation("RegisterForm")
  return (
    <div className="flex-grow-0 flex-shrink-0 basis-full lg:basis-1/2 max-w-full lg:max-w-1/2 py-7 px-12 block bg-main">
      <div className="row justify-center">
        <div className="col col-10 text-center">
          <h3 className="text-white font-bold text-3xl">{t("Form")}</h3>
        </div>
        <div className="col col-10 text-center">
          <h6 className="text-[gray] text-xl mb-12">{t("Form1")}</h6>
        </div>
      </div>
      <FormikProvider value={formik}>
        <form className="row justify-center" onSubmit={formik.handleSubmit}>
          <RegisterFormInput placeholder={t("name")} {...formik.getFieldProps("name")} />
          <RegisterFormInput
            placeholder={t("email")}
            {...formik.getFieldProps("email")}
          />
          <RegisterFormInput
            placeholder={t("password")}
            {...formik.getFieldProps("password")}
            type={'password'}

          />
          <RegisterFormInput
            placeholder={t("confirm_password")}
            {...formik.getFieldProps("confirm_password")}
            type={'password'}
          />
          <div className="col col-10 pt-3">
            <div className="flex flex-wrap items-center mr-auto">
              <input
                type="checkbox"
                className="input border mr-2"
                id="acepted"
                {...formik.getFieldProps("agree")}
              />
              <label
                className="cursor-pointer select-none text-white opacity-90"
                htmlFor="acepted"
              >
                {t("paragraph1")}
              </label>
              <Link
                to="/legal-warning"
                className="text-homeExt opacity-80 ml-1 font-medium hover:opacity-100 transition-all duration-300 text-lg"
              >
                {t("paragraph2")}
              </Link>
              <label
                className="cursor-pointer select-none text-white opacity-90 mx-2"
                htmlFor="acepted"
              >
                {` ${t("and")} `}
              </label>
              <Link
                to="/privacy"
                className="text-homeExt opacity-80 ml-1 font-medium hover:opacity-100 transition-all duration-300 text-lg"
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
          <div className="col col-11 my-4">
            <button
              disabled={loading || !formik.isValid}
              type="submit"
              className="bg-homeExt opacity-80 hover:opacity-100 disabled:cursor-not-allowed disabled:hover:opacity-80 text-white font-semibold block py-3 px-2 text-center w-full shadow-sm rounded-2xl"
            >
              {t("register")}
            </button>
          </div>
        </form>
      </FormikProvider>
    </div>
  );
};
