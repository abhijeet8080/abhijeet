# Portfolio desktop windows and folders

## References

Desktop screenshots of [Alma home](https://alma.inc/) and [Alma Demos](https://alma.inc/demos/) were reviewed at a 1440 × 1000 viewport on December 2, 2026. Home uses a compact charcoal title bar over darker content, grouped toolbar controls, and blue tabbed folders over the wallpaper. Demos adds a slim favorites sidebar, a three-column gallery, and a footer with an item count. The screenshots establish the desktop appearance.

Apple’s macOS 27 Golden Gate design uses a more uniform toolbar, tighter window corners, edge-to-edge sidebars, and colored sidebar symbols. Apple's Finder guide shows how favorites, locations, and tags organize browsing. [WWDC26 keynote](https://developer.apple.com/videos/play/wwdc2026/101/?time=349), [Finder settings](https://support.apple.com/en-gb/guide/mac-help/mchlp2803/27/mac/27)

## Portfolio implementation

- Use an 18px window radius, a 48px title bar, system type, and a thin highlight around the active window. Keep the traffic-light controls small inside larger click targets. Inactive windows use muted controls and softer shadows.
- Pair a translucent frame with a solid charcoal content pane. Use an edge-to-edge, lightly tinted sidebar with colored icons and a wallpaper-accent selection. Use the existing desktop wallpaper and accent system.
- Use layered folder artwork with a paper edge, tinted front, and a small project-specific symbol. Build folder artwork in CSS and use existing Lucide icons for the symbols.
- Make Projects available from the desktop, Finder in the Dock, and the File menu. Let visitors browse in grid or list view. Each folder opens a project summary with links to the case study and any available source or live site.
- On narrow screens, show project locations above the content, use two icon columns, and keep the window's scrolling area within the viewport.

## Desktop chrome

The supplied Alma captures show low-profile menu highlights, restrained framing around dropdowns, a rounded system-controls panel, and distinct app silhouettes. The portfolio uses its own ak mark and app artwork, with a dark menu gradient to maintain contrast over bright wallpaper.

- Give active menu items a compact highlight and use a tinted, blurred surface with a thin top edge for popovers.
- In Control Center, lead with playable media and group the four existing toggles above the display and sound sliders. Keep labels and current values readable within the controls.
- Use a translucent Dock tray with original layered app icons and distinguish apps through color and silhouette. Keep the Projects folder artwork consistent between the Dock and desktop.
- Group window title icons and viewing controls into compact bordered surfaces. Keep the existing traffic-light actions and drag behavior.
