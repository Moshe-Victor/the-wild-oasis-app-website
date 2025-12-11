function Button() {
  return (
    <button
      className="flex items-center gap-6 text-lg border border-primary-300 px-10 py-4 font-medium text-black"
      onClick={() => {
        alert("ggg");
      }}
    >
      text
    </button>
  );
}

export default Button;
