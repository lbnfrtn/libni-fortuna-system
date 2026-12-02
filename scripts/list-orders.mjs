import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
initializeApp({ credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)), projectId: process.env.FIREBASE_PROJECT_ID });
const snap = await getFirestore().collection("lf_orders").orderBy("createdAt","desc").limit(6).get().catch(async()=>await getFirestore().collection("lf_orders").limit(6).get());
for (const d of snap.docs) { const o=d.data(); console.log(o.id, "|", o.offerName, "|", o.status, "|", (o.instalments?.[0]?.invoiceUrl?"has-link":"no-link")); }
