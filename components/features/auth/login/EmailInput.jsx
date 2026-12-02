

function EmailInput({ value, onChange }) {
  return (
    <div>
      <label
        htmlFor="email"
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        Email Address
      </label>

      <input
        id="email"
        type="email"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter your email"
        autoComplete="email"
        className="w-full border border-gray-300 rounded-lg px-4 py-3"
      />
    </div>
  )
}

export default EmailInput;
