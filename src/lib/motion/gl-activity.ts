/** The shared canvas runs frameloop="demand". Scenes report when they are near the viewport;
 *  the driver in GLRoot only requests frames while at least one scene is active. */
let active = 0;
export const glActivity = {
  acquire() {
    active++;
    let released = false;
    return () => {
      if (released) return;
      released = true;
      active = Math.max(0, active - 1);
    };
  },
  get active() {
    return active > 0;
  },
};
