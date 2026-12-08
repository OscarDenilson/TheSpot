import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';

// ============================================================
// CONFIGURACIÓN DE FIREBASE
// Consíguela en: https://console.firebase.google.com
// → Tu proyecto → Configuración del proyecto (ícono de engrane)
// ============================================================

const firebaseConfig = {
  apiKey: "AIzaSyAduTPzkvJmQvBjvN5d_54mLx0NPNTi0u0",
  authDomain: "spot-7c298.firebaseapp.com",
  projectId: "spot-7c298",
  storageBucket: "spot-7c298.firebasestorage.app",
  messagingSenderId: "871983984490",
  appId: "1:871983984490:web:0fd4596257692aac24ff13",
  measurementId: "G-QFTCQZBZ4W"
};

const ERRS = {
  'auth/email-already-in-use': 'Este correo ya está registrado',
  'auth/invalid-email': 'Correo inválido',
  'auth/weak-password': 'Contraseña muy débil (mínimo 6 caracteres)',
  'auth/user-not-found': 'No existe una cuenta con este correo',
  'auth/wrong-password': 'Contraseña incorrecta',
  'auth/invalid-credential': 'Correo o contraseña incorrectos',
  'auth/popup-closed-by-user': 'Inicio de sesión cancelado',
  'auth/network-request-failed': 'Error de conexión, verifica tu internet',
};
const friendly = code => ERRS[code] || 'Ocurrió un error, intenta de nuevo';

try {
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const googleProvider = new GoogleAuthProvider();

  // Escuchar estado de sesión
  onAuthStateChanged(auth, user => {
    const authBtns = document.getElementById('auth-btns');
    const userInfo = document.getElementById('user-info');
    if (user) {
      if (authBtns) authBtns.style.display = 'none';
      if (userInfo) userInfo.style.display = 'flex';
      const name = user.displayName || user.email.split('@')[0] || 'Usuario';
      const firstName = name.split(' ')[0];
      const nameEl = document.getElementById('u-name');
      const avatarEl = document.getElementById('u-avatar');
      if (nameEl) nameEl.textContent = firstName;
      if (avatarEl) avatarEl.textContent = firstName[0].toUpperCase();
      if (window.closeModal) window.closeModal();
      if (window.showToast) window.showToast('¡Bienvenido, ' + firstName + '!');
    } else {
      if (authBtns) authBtns.style.display = 'flex';
      if (userInfo) userInfo.style.display = 'none';
    }
  });

  // Iniciar con Google
  window.signInGoogle = async () => {
    if (window.clearErr) window.clearErr();
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (e) {
      if (window.showErr) window.showErr(friendly(e.code));
    }
  };

  // Iniciar con Correo y Contraseña
  window.emailSignIn = async () => {
    if (window.clearErr) window.clearErr();
    const email = document.getElementById('l-email')?.value.trim();
    const pass = document.getElementById('l-pass')?.value;
    if (!email || !pass) return window.showErr?.('Completa todos los campos');
    try {
      await signInWithEmailAndPassword(auth, email, pass);
    } catch (e) {
      if (window.showErr) window.showErr(friendly(e.code));
    }
  };

  // Registrar cuenta con Correo
  window.emailRegister = async () => {
    if (window.clearErr) window.clearErr();
    const name = document.getElementById('r-name')?.value.trim();
    const email = document.getElementById('r-email')?.value.trim();
    const pass = document.getElementById('r-pass')?.value;
    if (!name || !email || !pass) return window.showErr?.('Completa todos los campos');
    if (pass.length < 6) return window.showErr?.('La contraseña debe tener mínimo 6 caracteres');
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, pass);
      await updateProfile(cred.user, { displayName: name });
    } catch (e) {
      if (window.showErr) window.showErr(friendly(e.code));
    }
  };

  // Cerrar sesión
  window.signOutUser = async () => {
    await signOut(auth);
    if (window.showToast) window.showToast('Sesión cerrada');
  };

} catch (e) {
  console.warn('Firebase no configurado o error al inicializar:', e.message);
  const stub = () => window.showErr?.('Configura tus credenciales de Firebase en firebase.js para activar el login.');
  window.signInGoogle = window.emailSignIn = window.emailRegister = stub;
  window.signOutUser = () => { };
}
