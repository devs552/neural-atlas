"use client";
export default function Error({ reset }) {
  return (
    <>
      <h1>Could not load data</h1>
      <p>Check that MongoDB is running and MONGODB_URI in .env.local is correct.</p>
      <button onClick={reset}>Try again</button>
    </>
  );
}
