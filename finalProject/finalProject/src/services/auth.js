import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "./firebase";

export async function signUp(email, password)
{
    try
    {
        const userCreds = await createUserWithEmailAndPassword(auth, email, password);

        console.log("Account Created");
    }
    catch(err)
    {
        console.log(err.message);
        throw err;
    }
}

export async function login(email, password)
{
    try
    {
        await signInWithEmailAndPassword(auth, email, password);
        console.log("Login successful");
    }
    catch(err)
    {
        console.log(err.message);
        throw err;
    }
}

export async function logOut()
{
    await signOut(auth);
    console.log("Sign Out");
}

export function watchAuth(callback) {
  onAuthStateChanged(auth, callback);
}