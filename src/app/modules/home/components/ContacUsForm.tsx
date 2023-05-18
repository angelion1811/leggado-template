import { FormikProvider } from "formik";
import { useContacUsForm } from "../hooks/useContacUsForm";
import { ContacUsFormInput } from "./ContacUsFormInput";
import { ContacUsFormTextArea } from "./ContacUsFormTextArea";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export const ContacUsForm = () => {
  const { formik, loading } = useContacUsForm();
  const {t} = useTranslation("ContacUsForm")
  return (
    <div className="flex-grow-0 flex-shrink-0 basis-full lg:basis-8/12 max-w-full lg:max-w-8/12 py-7 px-12 block bg-main">
      <h3 className="text-white font-bold text-3xl mb-12">{t("Form")}</h3>
      <FormikProvider value={formik}>
        <form className="row" onSubmit={formik.handleSubmit}>
          <ContacUsFormInput label={t("name")} {...formik.getFieldProps("name")} />
          <ContacUsFormInput
            label={t("phone")}
            {...formik.getFieldProps("phone")}
          />
          <ContacUsFormInput
            label={t("email")}
            {...formik.getFieldProps("email")}
          />
          <ContacUsFormInput
            label={t("verifyEmail")}
            {...formik.getFieldProps("verifyEmail")}
          />
          <ContacUsFormTextArea
            label={t("message")}
            {...formik.getFieldProps("message")}
            full
          />
          <div className="col col-12">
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
                to=""
                className="text-homeExt opacity-80 ml-1 font-medium hover:opacity-100 transition-all duration-300 text-lg"
              >
                {t("paragraph2")}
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
          <div className="col col-12 my-4">
            <button
              disabled={loading || !formik.isValid}
              type="submit"
              className="bg-homeExt opacity-80 hover:opacity-100 disabled:cursor-not-allowed disabled:hover:opacity-80 text-white font-semibold block py-3 px-2 text-center w-full shadow-sm"
            >
              {t("send")}
            </button>
          </div>
        </form>
      </FormikProvider>
    </div>
  );
};
