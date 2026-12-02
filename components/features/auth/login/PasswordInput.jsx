

function PasswordInput({ value, onChange }) {
  return (
    <div>
      <label
        htmlFor="password"
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        Password
      </label>

      <input
        id="password"
        type="password"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter your password"
        autoComplete="current-password"
        className="w-full border border-gray-300 rounded-lg px-4 py-3"
      />
    </div>
  )
}

export default PasswordInput
