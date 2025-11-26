"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  onIdTokenChanged,
  signInWithGoogle,
  signOut,
} from "@/src/lib/firebase/auth";
import { setCookie, deleteCookie } from "cookies-next";

function useUserSession(initialUser) {
  useEffect(() => {
    return onIdTokenChanged(async (user) => {
      if (user) {
        const idToken = await user.getIdToken();
        await setCookie("__session", idToken);
      } else {
        await deleteCookie("__session");
      }
      
      if (initialUser?.uid === user?.uid) {
        return;
      }
      window.location.reload();
    });
  }, [initialUser]);

  return initialUser;
}

export default function Header({ initialUser }) {
  const user = useUserSession(initialUser);

  const handleSignOut = (event) => {
    event.preventDefault();
    signOut();
  };

  const handleSignIn = (event) => {
    event.preventDefault();
    signInWithGoogle();
  };

  return (
    <header>
      <nav>
        <Link href="/" className="logo">
          Friendly Eats
        </Link>
        {user ? (
          <div className="profile">
            <p>{user.displayName}</p>
            <div className="menu">
              <button onClick={handleSignOut}>Sign Out</button>
            </div>
          </div>
        ) : (
          <div className="profile">
            <a href="#" onClick={handleSignIn}>
              Sign In with Google
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}