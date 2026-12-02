

function RegisterButton({ isLoading }) {
  return (
    <button
      type="submit"
      disabled={isLoading}
      className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition duration-200"
    >
        {isLoading ? "Creating Account..." : "Create Account"}
    </button>
  )
}

export default RegisterButton;
