// The Alpha Human training album: every training photo on the site, in story order (first day →
// graduation). Tapping any of them anywhere on /alphahumantraining opens this album full screen
// at that photo (app/components/alpha-human/lightbox.tsx).
//
// Source: Libni's folders ~/Downloads/NLP and ~/Downloads/NLP/website (2026-12-15/16), resized to
// 1800 px with camera/location data stripped. Captions describe only what the photo shows (MINE).
// Removed at her request (2026-12-16): the certificate photo with one graduate, and the raised-hand
// photo ("i dont like this", "change to something else").
// 2026-12-16, "add some photos too on some sections so its not wordy!": 14 more from the same folder,
// for the sections that were only words. Dark ones lifted a little; nothing else retouched.

export type AhPhoto = { id: string; src: string; w: number; h: number; alt: string; caption: string };

const P = (id: string, w: number, h: number, caption: string, alt: string): AhPhoto => ({
  id, src: `/alphahuman/training/${id}.jpg`, w, h, caption, alt,
});

export const TRAINING_PHOTOS: AhPhoto[] = [
  P("welcome", 1350, 1800, "Welcome to the training", "Students seated before a wall of windows over the city, beside a hand-lettered welcome sign"),
  P("room", 1800, 1012, "The room on a training day", "Libni teaching from the front of the room while students listen and take notes"),
  P("day-teaching", 1350, 1800, "Teaching by the windows", "Libni teaching from the front of the room by the windows while the class listens"),
  P("flipchart", 1800, 1200, "Learning at the flip chart", "A lesson at the flip chart while students listen from their chairs"),
  P("teaching-flip-chart", 1600, 1167, "Belief change, on the flip chart", "Libni teaching at the flip chart while students take notes"),
  P("class-by-the-windows", 1500, 1600, "A class by the windows", "Students listening while Libni teaches in front of windows over the city"),
  P("listening", 1600, 1067, "Listening and taking notes", "Students listening with notebooks open, beside a sign that reads There Are No Rules"),
  P("libni-teaching", 1200, 1800, "Libni teaching", "Libni laughing with the room while teaching the Immersive NLP Practitioner Training"),
  P("libni-smiling", 1275, 1600, "Libni, between lessons", "Libni smiling behind her music stand, in front of blue curtains"),
  P("session", 1600, 1600, "A live session, in front of the class", "Libni reading from her notes while a smiling student sits across from her, with online classmates on a screen"),
  P("suggestion", 1600, 1067, "A live demonstration", "Libni watching as a student holds both arms out with eyes lowered, beside the welcome sign"),
  P("demonstration", 1350, 1800, "Libni demonstrating live", "Libni guiding a student through a technique in front of the group"),
  P("practice", 1800, 1200, "Practice in small groups", "Two students practising together with their workbooks"),
  P("candlelight-group", 1600, 993, "The group, by candlelight", "Libni and four students smiling together by candlelight, with crystal bowls beside them and the city at dusk behind"),
  P("conversation", 1600, 1067, "Practice, one to one", "Two students talking through an exercise with a highlighted workbook"),
  P("presenting", 1600, 1057, "Libni presenting", "Libni in a white shirt, speaking to the class in front of windows over the city"),
  P("guiding", 1067, 1600, "One guides, one explores", "A student reading from the workbook as they guide a classmate"),
  P("pairs", 1800, 1200, "Practising in pairs", "One student guides another through a technique, Alpha Human workbook in hand"),
  P("class-skyline", 1600, 1128, "A lesson above the city", "Two students listening to Libni, with the city skyline behind her"),
  P("balcony", 1500, 1600, "A pause between sessions", "Two students looking out over the city from the balcony"),
  P("online-seat", 1600, 1067, "A seat in the room for someone online", "A laptop on a chair by the windows, showing a student who joined by video"),
  P("online-class", 1350, 1800, "In the room and online, one class", "Students gathered around a laptop showing their classmates who joined online"),
  P("sharing", 1067, 1600, "A student speaks, the room listens", "A student seated and speaking to the group while Libni stands beside the window"),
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
