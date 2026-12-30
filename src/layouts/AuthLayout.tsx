import AuthStatic from "../components/authentication/AuthStatic";
import AuthForm from "../components/authentication/AuthForm";

export default function AuthLayout() {
  return (
    <section className="bg-slate-100 p-5 h-screen">
      <div className="container mx-auto">
        <div className="flex justify-between flex-wrap items-center">
          <div className="md:w-6/12 p-3 w-full">
            <AuthStatic />
          </div>
          <div className="md:w-5/12 w-full">
            <AuthForm />
          </div>
        </div>
      </div>
    </section>
  );
}