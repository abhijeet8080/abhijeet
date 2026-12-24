import { WALLPAPERS } from "@/constant/wallpapers";

const LAST_KEY = "abhi-os:last-wallpaper";

declare global {
  interface Window {
    /** Id of the wallpaper this page load opened with. */
    firstWallpaper?: string;
  }
}

/**
 * Runs in <head>, before anything is painted, so a refresh opens straight on its
 * random wallpaper. It never picks the one from the load before.
 */
export const firstWallpaperScript = `(function(all){
var last;try{last=localStorage.getItem("${LAST_KEY}")}catch(e){}
all=all.filter(function(w){return w[0]!==last});
var pick=all[Math.floor(Math.random()*all.length)],root=document.documentElement;
window.firstWallpaper=pick[0];
root.style.setProperty("--first-wallpaper",'url("'+pick[1]+'")');
root.dataset.wallpaperInk=pick[2]?"dark":"light";
try{localStorage.setItem("${LAST_KEY}",pick[0]);localStorage.removeItem("abhi-os:wallpaper")}catch(e){}
})(${JSON.stringify(WALLPAPERS.map((w) => [w.id, w.poster, w.darkText ? 1 : 0]))})`;
