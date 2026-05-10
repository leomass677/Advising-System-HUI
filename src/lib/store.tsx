import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { auth, firestore } from "@/lib/firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from "firebase/auth";
import {
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  collection,
  getDocs,
} from "firebase/firestore";
import curriculumData from "../data/curriculum.json";

// Types
export interface StudentUser {
  id?: string;
  name: string;
  matricNumber: string;
  programme: "SEN" | "CYB" | "CMP";
  programmeName: string;
  department: string;
  level: "100" | "200" | "300" | "400";
  modeOfEntry: string;
  yearOfEntry: string;
  email: string;
}

export interface CourseGrade {
  [courseCode: string]: number;
}

interface AppContextType {
  user: StudentUser | null;
  firebaseUser: FirebaseUser | null;
  grades: CourseGrade;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  updateGrade: (code: string, point: number) => Promise<void>;
  resetGrades: () => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
  isLoading: boolean;
  curriculum: any;
}

interface RegisterData {
  email: string;
  password: string;
  name: string;
  programme: string;
  level: string;
  modeOfEntry: string;
  yearOfEntry: string;
  matricNumber?: string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<StudentUser | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [grades, setGrades] = useState<CourseGrade>({});
  const [isLoading, setIsLoading] = useState(true);

  // Helper functions
  const getProgrammeName = (programme: string): string => {
    const names: Record<string, string> = {
      SEN: "Software Engineering",
      CYB: "Cybersecurity",
      CMP: "Computer Science",
    };
    return names[programme] || programme;
  };

  const getDepartment = (programme: string): string => {
    const depts: Record<string, string> = {
      SEN: "Computing Sciences",
      CYB: "Computing Sciences",
      CMP: "Computing Sciences",
    };
    return depts[programme] || "Computing Sciences";
  };

  // Helper function to get auth headers for API calls
  const getAuthHeaders = async () => {
    const token = await firebaseUser?.getIdToken();
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  };

  // Listen to Firebase Auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      console.log(
        "Auth state changed:",
        fbUser ? `User: ${fbUser.email}` : "No user",
      );
      setFirebaseUser(fbUser);

      if (fbUser) {
        try {
          // Fetch user data from Firestore
          const userDoc = await getDoc(doc(firestore, "students", fbUser.uid));

          if (userDoc.exists()) {
            const userData = userDoc.data() as StudentUser;
            setUser({ ...userData, id: fbUser.uid });
            console.log("User data loaded:", userData.name);

            // Fetch grades from subcollection
            const gradesCollection = collection(
              firestore,
              "students",
              fbUser.uid,
              "grades",
            );
            const gradesSnapshot = await getDocs(gradesCollection);

            const gradesObj: CourseGrade = {};
            gradesSnapshot.forEach((doc) => {
              const data = doc.data();
              gradesObj[data.courseCode] = data.gradePoint;
            });

            setGrades(gradesObj);
            console.log(
              "Grades loaded:",
              Object.keys(gradesObj).length,
              "courses",
            );
          } else {
            console.error("User document not found in Firestore");
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      } else {
        setUser(null);
        setGrades({});
      }

      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const register = async (data: RegisterData) => {
    try {
      setIsLoading(true);
      console.log("🚀 Registering with email:", data.email);

      // 1. Create Firebase Auth user
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password,
      );

      const fbUser = userCredential.user;
      console.log("✅ Firebase user created:", fbUser.uid);

      // Generate matric number if not provided
      let matricNumber = data.matricNumber;
      if (!matricNumber) {
        const year = data.yearOfEntry.slice(-2);
        const programmeCode = data.programme;
        const randomNum = Math.floor(Math.random() * 1000)
          .toString()
          .padStart(3, "0");
        matricNumber = `${year}${programmeCode}${randomNum}`;
      }

      // 2. Create student document in Firestore
      const studentData: StudentUser = {
        id: fbUser.uid,
        name: data.name,
        matricNumber: matricNumber,
        programme: data.programme as "SEN" | "CYB" | "CMP",
        programmeName: getProgrammeName(data.programme),
        department: getDepartment(data.programme),
        level: data.level as "100" | "200" | "300" | "400",
        modeOfEntry: data.modeOfEntry,
        yearOfEntry: data.yearOfEntry,
        email: data.email,
      };

      await setDoc(doc(firestore, "students", fbUser.uid), studentData);
      console.log("✅ Student document created");

      setUser(studentData);
    } catch (error: any) {
      console.error("Registration error:", error);
      if (error.code === "auth/email-already-in-use") {
        throw new Error("Email already registered. Please login instead.");
      } else if (error.code === "auth/weak-password") {
        throw new Error("Password should be at least 6 characters");
      }
      throw new Error(error.message || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      console.log("🔐 Logging in with email:", email);

      // THIS WILL FAIL IF PASSWORD IS INCORRECT - Firebase validates!
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );
      const fbUser = userCredential.user;
      console.log("✅ Firebase authentication successful:", fbUser.uid);

      // Get user data from Firestore
      const userDoc = await getDoc(doc(firestore, "students", fbUser.uid));

      if (!userDoc.exists()) {
        throw new Error("User data not found in database");
      }

      const userData = userDoc.data() as StudentUser;
      setUser({ ...userData, id: fbUser.uid });
      console.log("✅ User data loaded:", userData.name);

      // Fetch grades from subcollection
      const gradesCollection = collection(
        firestore,
        "students",
        fbUser.uid,
        "grades",
      );
      const gradesSnapshot = await getDocs(gradesCollection);

      const gradesObj: CourseGrade = {};
      gradesSnapshot.forEach((doc) => {
        const data = doc.data();
        gradesObj[data.courseCode] = data.gradePoint;
      });

      setGrades(gradesObj);
      console.log(
        "✅ Grades loaded:",
        Object.keys(gradesObj).length,
        "courses",
      );
    } catch (error: any) {
      console.error("Login error:", error);

      // Firebase provides specific error codes
      if (error.code === "auth/user-not-found") {
        throw new Error(
          "No account found with this email. Please register first.",
        );
      } else if (error.code === "auth/wrong-password") {
        throw new Error("Incorrect password. Please try again.");
      } else if (error.code === "auth/invalid-email") {
        throw new Error("Invalid email format.");
      } else if (error.code === "auth/too-many-requests") {
        throw new Error("Too many failed attempts. Please try again later.");
      } else {
        throw new Error(error.message || "Login failed");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      console.log("🚪 Logging out...");
      await signOut(auth);
      setUser(null);
      setFirebaseUser(null);
      setGrades({});
      console.log("✅ Logged out successfully");
    } catch (error) {
      console.error("Logout error:", error);
      throw error;
    }
  };

  const forgotPassword = async (email: string) => {
    try {
      setIsLoading(true);
      console.log("📧 Sending password reset email to:", email);

      // Firebase's built-in password reset - this actually works!
      await sendPasswordResetEmail(auth, email);

      console.log("✅ Password reset email sent");
      // Note: Firebase sends email even if user doesn't exist (for security)
    } catch (error: any) {
      console.error("Forgot password error:", error);

      // For security, don't reveal if email exists or not
      if (error.code === "auth/invalid-email") {
        throw new Error("Please enter a valid email address.");
      } else if (error.code === "auth/too-many-requests") {
        throw new Error("Too many requests. Please try again later.");
      } else {
        // Generic message for security
        throw new Error(
          "If an account exists with this email, you will receive a reset link.",
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const updateGrade = async (code: string, point: number) => {
    try {
      if (!firebaseUser) throw new Error("Not authenticated");

      if (point === -1) {
        // Delete grade from subcollection
        await deleteDoc(
          doc(firestore, "students", firebaseUser.uid, "grades", code),
        );
        const newGrades = { ...grades };
        delete newGrades[code];
        setGrades(newGrades);
        console.log("✅ Grade deleted:", code);
      } else {
        // Save grade to subcollection
        await setDoc(
          doc(firestore, "students", firebaseUser.uid, "grades", code),
          {
            courseCode: code,
            gradePoint: point,
            updatedAt: new Date().toISOString(),
          },
        );

        setGrades({ ...grades, [code]: point });
        console.log("✅ Grade saved:", code, point);
      }

      // Also call your backend API if needed
      try {
        const headers = await getAuthHeaders();
        const payload = { courseCode: code, gradePoint: point };

        await fetch("/api/grades", {
          method: "POST",
          headers,
          body: JSON.stringify(payload),
        });
      } catch (error) {
        console.warn(
          "Backend grade update failed, but Firestore updated:",
          error,
        );
      }
    } catch (error) {
      console.error("Failed to update grade:", error);
      throw error;
    }
  };

  const resetGrades = async () => {
    try {
      if (!firebaseUser) throw new Error("Not authenticated");

      // Delete all grades in the subcollection
      const gradesCollection = collection(
        firestore,
        "students",
        firebaseUser.uid,
        "grades",
      );
      const gradesSnapshot = await getDocs(gradesCollection);

      const deletePromises = gradesSnapshot.docs.map((doc) =>
        deleteDoc(doc.ref),
      );
      await Promise.all(deletePromises);

      setGrades({});
      console.log("✅ All grades reset");
    } catch (error) {
      console.error("Failed to reset grades:", error);
      throw error;
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        firebaseUser,
        grades,
        login,
        register,
        logout,
        updateGrade,
        resetGrades,
        forgotPassword,
        isLoading,
        curriculum: curriculumData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
