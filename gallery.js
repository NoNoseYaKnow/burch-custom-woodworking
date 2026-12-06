// The gallery. To add a project: put the photos in images/gallery/ and add an entry below.
// Projects show in the order listed, so put the newest or best first.
//   title:    short name shown under the photo
//   category: one of the CATEGORIES below
//   note:     optional one-line detail (wood, finish, where it went)
//   photos:   one or more filenames in images/gallery/. For a before/after, write
//             { file: "x.jpg", label: "Before" }. The first photo is the cover
//             unless you set cover: (0 is the first photo, 1 the second, and so on).
//   position: optional, which part of the cover photo the tile shows when it's cropped,
//             as "left/right%" then "top/bottom%", e.g. "center bottom" or "50% 20%".

window.CATEGORIES = ["Cabinetry", "Built-ins", "Furniture & More"];

window.GALLERY = [
  {
    title: "Kitchen island",
    category: "Cabinetry",
    note: "Painted island with a butcher-block top, shown in the shop and in its new kitchen",
    photos: ["island-shop.jpg", "island-kitchen.jpg"],
  },
  {
    title: "Closets and window seat",
    category: "Built-ins",
    note: "A full bedroom wall: two closets with a drawered window seat between them",
    photos: ["bedroom-wall.jpg"],
  },
  {
    title: "Pantry cabinet",
    category: "Cabinetry",
    note: "Shelves in the doors and a pull-out drawer below",
    photos: ["pantry-closed.jpg", "pantry-open.jpg"],
    cover: 1,
  },
  {
    title: "Shaker cabinet doors",
    category: "Cabinetry",
    note: "A run of painted doors ready to hang",
    photos: ["shaker-doors.jpg"],
  },
  {
    title: "Dovetailed pull-out",
    category: "Cabinetry",
    note: "Dovetail joints on a roll-out shelf",
    photos: ["dovetail-drawer.jpg"],
  },
  {
    title: "Doors to drawers",
    category: "Cabinetry",
    note: "Base cabinet rebuilt with deep drawers, so there's no crouching to reach the back",
    photos: [
      { file: "drawers-before.jpg", label: "Before" },
      { file: "drawers-after.jpg", label: "After" },
    ],
    cover: 1,
  },
  {
    title: "Appliance garage",
    category: "Cabinetry",
    note: "A roll-up door to tuck the countertop appliances away, for a client in Nixa",
    photos: ["appliance-garage.jpg"],
  },
  {
    title: "Recessed bathroom shelves",
    category: "Built-ins",
    note: "Set into the wall to save space",
    photos: ["bathroom-shelves.jpg"],
  },
  {
    title: "Basement cabinet repairs",
    category: "Cabinetry",
    note: "Repairs and refinishing to get a home ready to sell",
    photos: ["basement-cabinets.jpg"],
    position: "center bottom",
  },
  {
    title: "Headboard",
    category: "Furniture & More",
    note: "Pine headboard with a framed panel",
    photos: ["headboard.jpg"],
  },
  {
    title: "Cutting boards",
    category: "Furniture & More",
    note: "Striped hardwood boards with juice grooves, one with a cut-out handle",
    photos: ["cutting-board-striped.jpg", "cutting-board-handle.jpg"],
  },
  {
    title: "Sliding divider",
    category: "Furniture & More",
    note: "Slatted divider with a sliding section",
    photos: ["sliding-divider.jpg"],
  },
  {
    title: "Walnut picture frame",
    category: "Furniture & More",
    note: "Solid walnut frame for an art print",
    photos: ["walnut-frame.jpg"],
    position: "center 8%",
  },
];
