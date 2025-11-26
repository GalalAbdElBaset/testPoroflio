 // components/DarkModeToggle.js
"use client";
import { useEffect, useState } from "react";
import { AiOutlineMoon } from "react-icons/ai";
import { IoSunny } from "react-icons/io5";
export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // أول تحميل، شوف لو في حاجة محفوظة
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    } else {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  return (
    <button onClick={toggleTheme}>
      {isDark ? (
        <IoSunny className="text-2xl text-[#7b7b7b]" />
      ) : (
        <AiOutlineMoon className="text-2xl text-[#7b7b7b]" />
      )}
    </button>
  );
}
