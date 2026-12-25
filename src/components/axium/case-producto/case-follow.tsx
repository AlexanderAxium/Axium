"use client";

import {
  type CSSProperties,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from "react";

/**
 * For the pages that follow one thing from start to end (one hour in Bookit, one pair of shoes in Vendiq): a
 * figure stays on screen and changes as the pictures of the list go by.
 */

/** How far down the window a picture must be to count as reached. */
const REACHED_AT = 0.6;

/** How many items of the list have been reached, going down and up. */
export function useReached(): [RefObject<HTMLOListElement | null>, number] {
  const list = useRef<HTMLOListElement>(null);
  const [reached, setReached] = useState(0);

  useEffect(() => {
    const items = [...(list.current?.children ?? [])];
    const count = () =>
      setReached(
        items.filter(
          (el) =>
            el.getBoundingClientRect().top < window.innerHeight * REACHED_AT
        ).length
      );
    // It only fires when a picture crosses that line, in either direction
    const line = new IntersectionObserver(count, {
      rootMargin: `0px 0px -${Math.round((1 - REACHED_AT) * 100)}% 0px`,
    });
    for (const el of items) line.observe(el);
    return () => line.disconnect();
  }, []);

  return [list, reached];
}

/** All the states share one box: only the active one is seen. */
export function States({
  states,
  active,
  className = "",
}: {
  states: string[];
  active: number;
  className?: string;
}) {
  return (
    <span className={`grid items-center ${className}`}>
      {states.map((state, i) => (
        <span
          key={state}
          data-active={i === active}
          style={
            { "--shift": i < active ? "-0.4em" : "0.4em" } as CSSProperties
          }
          className="col-start-1 row-start-1 translate-y-(--shift) opacity-0 transition-[opacity,translate] duration-200 ease-out data-[active=true]:translate-y-0 data-[active=true]:opacity-100 data-[active=true]:delay-150 data-[active=true]:duration-400 motion-reduce:transition-none"
        >
          {state}
        </span>
      ))}
    </span>
  );
}
