

function RegisterLayout({ children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">

        <h1 className="text-2xl font-bold text-center">
            Member Registration
        </h1>

        <p className="text-gray-500 text-center mt-2">
            Create your Gym Membership Account
        </p>

        <div className="mt-6">
            {children}
        </div>
        
      </div>
    </div>
  )
}

export default RegisterLayout
