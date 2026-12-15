"use client";

import { useEffect, useRef, useState } from "react";
import { logout } from "@/actions/auth";

export default function ProfileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event) {
      if (!menuRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  return (
    <div ref={menuRef} className="relative mr-4">
      <button
        type="button"
        aria-label="Abrir menu do perfil"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="mt-2 w-13"
      >
        <img src="/img/profile.png" alt="" className="w-full cursor-pointer" />
      </button>

      {isOpen && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 w-40 overflow-hidden rounded-md border-t-4 border-1 border-t-(--jadeGreen) bg-(--mintCream)/50 text-(--mintCream)"
        >
          <a
            href="/perfil"
            role="menuitem"
            className="block px-4 py-2"
          >
            Meu perfil
          </a>
          <form action={logout}>
            <button
              type="submit"
              role="menuitem"
              className="w-full px-4 py-2 text-left cursor-pointer"
            >
              Sair
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
