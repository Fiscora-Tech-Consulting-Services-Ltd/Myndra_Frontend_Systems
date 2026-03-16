"use client";

import { useRouter } from "next/navigation";

export default function OccupationSection() {

  const router = useRouter();

  return (
    <div className="onboarding">

      <h2>Which occupation are you learning for?</h2>

      <label>
        <input type="radio" name="occupation" />
        Back End Web Developer
      </label>

      <label>
        <input type="radio" name="occupation" />
        Front End Developer
      </label>

      <label>
        <input type="radio" name="occupation" />
        Full Stack Developer
      </label>

      <button onClick={() => router.push("/onboarding/skills")}>
        Next
      </button>

    </div>
  );
}
