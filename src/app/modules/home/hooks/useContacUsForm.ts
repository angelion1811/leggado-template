import { useFormik } from "formik";
import * as Yup from "yup";
import { ContacUsInserrt } from "../interfaces/contacUs";
import { useLoading } from "../../../../_core/hooks/useLoading";

const initialValues: ContacUsInserrt = {
  name: "",
  phone: "",
  email: "",
  verifyEmail: "",
  message: "",
  agree: false,
};
export const useContacUsForm = () => {
  const { disableLoading, enableLoading, loading } = useLoading();
  const validationSchema = Yup.object().shape({
    name: Yup.string().required("Campo requerido"),
    email: Yup.string().required("Campo requerido"),
    verifyEmail: Yup.string()
      .oneOf([Yup.ref("email"), 'Los correos no coinciden'], "Los correos no coinciden")
      .required("Campo Obligatorio"),
    message: Yup.string().required("Campo requerido"),
    agree: Yup.bool().oneOf(
      [true],
      "Debes aceptar nuestras políticas de privacidad"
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
