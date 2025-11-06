function Button({ text, background }: { text: string; background: string }) {
  const buttonStyle = () => {
    if (background === "light")
      return "text-dark border hover:bg-dark hover:text-light";
    else if (background === "dark")
      return "text-white bg-dark border hover:bg-transparent hover:text-dark";
    else if (background === "accent")
      return "text-dark bg-accent border border-accent hover:bg-transparent hover:text-accent";
  };
  return (
    <button
      className={`text-p font-light ${buttonStyle()} transform cursor-pointer rounded-xl px-[2.18rem] py-5 whitespace-nowrap transition delay-50 duration-300`}
    >
      {text}
    </button>
  );
}

export default Button;
