import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { loginSchema, type LoginFormSchema } from "./schemas";
import Input from "../../components/ui/Input";
import { useSignIn, useSignUp } from "./hooks";
import { Navigate } from "react-router";
import { useAuthContext } from "./AuthContext";

function LoginForm() {
  const { user, isLoading } = useAuthContext();

  const {
    mutate: signUp,
    isPending: isSignUpPending,
    isError: isSignUpError,
    error: signUpError,
  } = useSignUp();
  const {
    mutate: signIn,
    isPending: isSignInPending,
    isError: isSignInError,
    error: signInError,
  } = useSignIn();
  const methods = useForm<LoginFormSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = methods;

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  if (user) {
    return <Navigate to="/" replace />;
  }

  const signUpSubmit: SubmitHandler<LoginFormSchema> = (submitData) => {
    signUp(submitData);
  };

  const signInSubmit: SubmitHandler<LoginFormSchema> = (submitData) => {
    signIn(submitData);
  };

  return (
    <div>
      <form>
        <Input {...register("email")} type="email" placeholder="Enter email" />
        {errors.email && (
          <h2 className="text-red-500">{errors.email.message}</h2>
        )}
        <Input
          {...register("password")}
          type="password"
          placeholder="Enter password"
        />
        {errors.password && (
          <h2 className="text-red-500">{errors.password.message}</h2>
        )}
        <button
          onClick={handleSubmit(signInSubmit)}
          className="bg-blue-400"
          disabled={isSignUpPending || isSignInPending}
          type="button"
        >
          Sign in
        </button>
        <button
          onClick={handleSubmit(signUpSubmit)}
          className="bg-blue-400"
          disabled={isSignUpPending || isSignInPending}
          type="button"
        >
          Sign up
        </button>
      </form>

      {isSignUpError && <h2>{signUpError.message}</h2>}
      {isSignInError && <h2>{signInError.message}</h2>}
    </div>
  );
}

export default LoginForm;
