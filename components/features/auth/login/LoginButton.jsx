

function LoginButton({ isLoading }) {
  return (
    <button
      type="submit"
      disabled={isLoading}
      className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200"
    >
        {isLoading ? "Logging In..." : "Login"}
    </button>
  )
}

export default LoginButton;
