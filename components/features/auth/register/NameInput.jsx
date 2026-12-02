

function NameInput({ value, onChange }) {
  return (
    <div>
      <label
        htmlFor="name"
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        Full Name
      </label>

      <input
        id="name"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        name="name"
        placeholder="Enter your full name"
        autoComplete="name"
        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  )
}

export default NameInput
