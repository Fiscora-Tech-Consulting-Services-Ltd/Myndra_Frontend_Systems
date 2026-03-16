"use client";

import { useRouter } from "next/navigation";

export default function FieldSection() {

  const router = useRouter();

  return (
    <div className="onboarding">

      <h2>What field are you learning for?</h2>

      <label>
        <input type="radio" name="field" />
        Software Development
      </label>

      <label>
        <input type="radio" name="field" />
        Data & Analytics
      </label>

      <label>
        <input type="radio" name="field" />
        Design
      </label>

      <button onClick={() => router.push("/onboarding/occupation")}>
        Next
      </button>

    </div>
  );
}
