// The Alpha Human training album: every training photo on the site, in story order (first day →
// graduation). Tapping any of them anywhere on /alphahumantraining opens this album full screen
// at that photo (app/components/alpha-human/lightbox.tsx).
//
// Source: Libni's folders ~/Downloads/NLP and ~/Downloads/NLP/website (2026-12-15/16), resized to
// 1800 px with camera/location data stripped. Captions describe only what the photo shows (MINE).
// Removed at her request (2026-12-16): the certificate photo with one graduate, and the raised-hand
// photo ("i dont like this", "change to something else").

export type AhPhoto = { id: string; src: string; w: number; h: number; alt: string; caption: string };

const P = (id: string, w: number, h: number, caption: string, alt: string): AhPhoto => ({
  id, src: `/alphahuman/training/${id}.jpg`, w, h, caption, alt,
});

export const TRAINING_PHOTOS: AhPhoto[] = [
  P("welcome", 1350, 1800, "Welcome to the training", "Students seated before a wall of windows over the city, beside a hand-lettered welcome sign"),
  P("room", 1800, 1012, "The room on a training day", "Libni teaching from the front of the room while students listen and take notes"),
  P("day-teaching", 1350, 1800, "Teaching by the windows", "Libni teaching from the front of the room by the windows while the class listens"),
  P("flipchart", 1800, 1200, "Learning at the flip chart", "A lesson at the flip chart while students listen from their chairs"),
  P("libni-teaching", 1200, 1800, "Libni teaching", "Libni laughing with the room while teaching the Immersive NLP Practitioner Training"),
  P("demonstration", 1350, 1800, "Libni demonstrating live", "Libni guiding a student through a technique in front of the group"),
  P("practice", 1800, 1200, "Practice in small groups", "Two students practising together with their workbooks"),
  P("pairs", 1800, 1200, "Practising in pairs", "One student guides another through a technique, Alpha Human workbook in hand"),
  P("online-class", 1350, 1800, "In the room and online, one class", "Students gathered around a laptop showing their classmates who joined online"),
  P("graduation-online", 1800, 1012, "A certificate for a graduate online", "A certificate held up beside a laptop showing the graduate who joined online"),
  P("graduation-group", 1800, 1012, "Graduation, in the room and online", "Classmates celebrating a certificate beside a laptop showing a graduate who joined online"),
  P("graduates", 1350, 1800, "Graduation day", "Graduates holding up their certificates, with Libni behind them and a classmate joining on a laptop"),
  P("certificates", 1800, 1200, "A graduate and her certificates", "A smiling graduate holding her certificates by the window"),
];

export const photo = (id: string): AhPhoto => {
  const p = TRAINING_PHOTOS.find((x) => x.id === id);
  if (!p) throw new Error(`No Alpha Human photo "${id}"`);
  return p;
};
