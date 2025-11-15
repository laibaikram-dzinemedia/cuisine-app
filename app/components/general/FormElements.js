export function InputField({ label, type, placeholder }) {
  return (
    <div>
      <label className="block text-gray-700 font-medium mb-2">{label}</label>

      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-full border border-gray-200 p-4 
          focus:outline-none focus:ring-2 focus:ring-orange-500"
      />
    </div>
  );
}

export function TextAreaField({ label, placeholder }) {
  return (
    <div>
      <label className="block text-gray-700 font-medium mb-2">
        {label} <span className="text-red-500"></span>
      </label>

      <textarea
        rows="4"
        placeholder={placeholder}
        className="w-full rounded-3xl border border-gray-200 p-4 
          focus:outline-none focus:ring-2 focus:ring-orange-500"
      />
    </div>
  );
}

export function PrimaryButton({ children }) {
  return (
    <button
      type="submit"
      className="w-full bg-orange-600 text-white py-4 rounded-full 
        text-lg font-semibold hover:bg-orange-700 transition"
    >
      {children}
    </button>
  );
}

export function FormTitle({ title, subtitle }) {
  return (
    <div className="flex flex-col items-center jsutify center">
      <h1 className="text-[100px] mt-10">{title} </h1>
      <p className="text-[20px] max-w-[600px] text-center">{subtitle}</p>
    </div>
  );
}
