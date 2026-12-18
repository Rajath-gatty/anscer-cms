"use client";

import { useEffect } from "react";

type DomRuntimeInit = (root: HTMLElement) => () => void;
type Instance = { dispose: () => void; timer?: number };

const instances = new WeakMap<HTMLElement, Instance>();

/**
 * Runs an imperative page script (canvas simulations, DOM-built widgets) against server-rendered
 * markup once per mounted root, and disposes it when the root unmounts.
 *
 * While the markup is still attached, disposal is deferred by a tick so React's dev-only
 * mount → unmount → mount cycle reuses the running instance instead of initialising twice on the
 * same DOM (which would duplicate generated nodes).
 */
export function useDomRuntime(rootId: string, init: DomRuntimeInit) {
  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root) return;

    let instance = instances.get(root);
    if (instance) {
      window.clearTimeout(instance.timer);
    } else {
      instance = { dispose: init(root) };
      instances.set(root, instance);
    }

    const current = instance;
    const dispose = () => {
      current.dispose();
      instances.delete(root);
    };
    return () => {
      // A real unmount has already detached the markup, so stop right away; otherwise this is the
      // dev-only remount and the next mount will cancel the deferred disposal.
      if (!root.isConnected) dispose();
      else current.timer = window.setTimeout(dispose, 0);
    };
  }, [rootId, init]);
}
