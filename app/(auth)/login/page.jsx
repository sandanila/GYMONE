import LoginForm from "@/components/features/auth/login/LoginForm"

function page() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">

            <h1 className="text-2xl font-bold text-center">
                Member Login
            </h1>

            <p className="text-gray-500 text-center mt-2">
                Login to your Gym Account
            </p>

            <div className="mt-6">
                <LoginForm/>
            </div>

        </div>
    </div>
  )
}

export default page;
