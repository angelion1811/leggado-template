import { useFormik } from "formik";
import * as Yup from "yup";
import { ContacUsInserrt } from "../interfaces/contacUs";
import { useLoading } from "../../../../_core/hooks/useLoading";
import { useTranslation } from "react-i18next";

const initialValues: ContacUsInserrt = {
  name: "",
  phone: "",
  email: "",
  verifyEmail: "",
  message: "",
  agree: false,
};

export const useRegisterForm = () => {
  const {t} = useTranslation("ContacUsForm")
  const required = t("Required"),
        Obligatory = t("Obligatory"),
        Match = t("match"),
        policies = t("policies")

  const { disableLoading, enableLoading, loading } = useLoading();
  const validationSchema = Yup.object().shape({
    name: Yup.string().required(required),
    email: Yup.string().required(required),
    verifyEmail: Yup.string()
      .oneOf([Yup.ref("email"), 'Los correos no coinciden'], Match)
      .required(Obligatory),
    message: Yup.string().required(required),
    agree: Yup.bool().oneOf(
      [true],
      policies
    ),
  });
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      try {
        enableLoading();
        console.log(values);
      } catch (error) {
        console.log(error);
      } finally {
        disableLoading();
      }
    },
  });
  return { formik, loading };
};
