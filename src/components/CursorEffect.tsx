import { useEffect, useRef, useState } from "react";

const CursorEffect = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!pointerQuery.matches || motionQuery.matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    let frame = 0;
    let x = 0;
    let y = 0;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      x = event.clientX;
      y = event.clientY;
      cursor.classList.remove("cursor-follower-hidden");

      if (!frame) {
        frame = window.requestAnimationFrame(() => {
          cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
          frame = 0;
        });
      }

      const target = event.target;
      setIsHovering(
        target instanceof Element &&
          Boolean(target.closest("a, button, input, textarea, select, summary, [role='button']")),
      );
    };

    const handlePointerLeave = () => {
      cursor.classList.add("cursor-follower-hidden");
    };

    const handlePointerEnter = () => {
      cursor.classList.remove("cursor-follower-hidden");
    };

    const handlePointerDown = () => setIsPressed(true);
    const handlePointerUp = () => setIsPressed(false);

    window.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("pointerenter", handlePointerEnter);
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("pointerenter", handlePointerEnter);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`cursor-follower cursor-follower-hidden${isHovering ? " is-hovering" : ""}${isPressed ? " is-pressed" : ""}`}
      aria-hidden="true"
    />
  );
};

export default CursorEffect;
