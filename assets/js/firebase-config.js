const firebaseConfig = {
  apiKey: "AIzaSyBRlJK1mS5g3-iweuBmKmeAuUfVwfmIl_M",
  authDomain: "cafedebruno-f0993.firebaseapp.com",
  projectId: "cafedebruno-f0993",
  storageBucket: "cafedebruno-f0993.firebasestorage.app",
  messagingSenderId: "710513346143",
  appId: "1:710513346143:web:e595777cf4499d0f5dbdea",
  measurementId: "G-FLDCGD3Q6S"
};

export const isFirebaseConfigured = () =>
  firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith("TU_");

let appPromise = null;

export async function getFirebaseApp(){
  if (!isFirebaseConfigured()) return null;
  if (!appPromise){
    appPromise = import("https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js")
      .then(({ initializeApp }) => initializeApp(firebaseConfig));
  }
  return appPromise;
}

export async function getFirestoreDb(){
  const app = await getFirebaseApp();
  if (!app) return null;
  const { getFirestore } = await import("https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js");
  return getFirestore(app);
}

export async function getFirebaseAuth(){
  const app = await getFirebaseApp();
  if (!app) return null;
  const { getAuth } = await import("https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js");
  return getAuth(app);
}
