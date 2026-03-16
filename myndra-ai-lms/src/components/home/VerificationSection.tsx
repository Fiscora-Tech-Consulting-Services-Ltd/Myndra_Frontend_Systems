// "use client";

// import { useSearchParams, useRouter } from "next/navigation";
// import { useState } from "react";

// export function VerificationSection() {

//   const router = useRouter();
//   const searchParams = useSearchParams();

//   const email = searchParams.get("email");

//   const [code, setCode] = useState<string>("");

//   const handleVerify = (): void => {

//     if (code.length !== 6) {
//       alert("Enter a valid 6 digit code");
//       return;
//     }

//     router.push("/onboarding/field");
//   };

//   return (
//     <div className="verify-container">

//       <h1>Check your inbox</h1>

//       <p>
//         Enter the 6-digit code we sent to <strong>{email}</strong>
//       </p>

//       <input
//         type="text"
//         placeholder="6-digit code"
//         maxLength={6}
//         value={code}
//         onChange={(e) => setCode(e.target.value)}
//       />

//       <button onClick={handleVerify}>
//         Sign up
//       </button>

//       <p>
//         Didn’t receive the code? <span>Resend code</span>
//       </p>

//     </div>
//   );
// }


"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";

export function VerificationSection() {

  const router = useRouter();
  const searchParams = useSearchParams();

  const email = searchParams?.get("email") || "";

  const [code, setCode] = useState<string>("");

  const handleVerify = (): void => {

    if (code.length !== 6) {
      alert("Enter a valid 6 digit code");
      return;
    }

    router.push("/onboarding/field");
  };

  return (
    <div className="verify-container">

      <h1>Check your inbox</h1>

      <p>
        Enter the 6-digit code we sent to <strong>{email}</strong>
      </p>

      <input
        type="text"
        placeholder="6-digit code"
        maxLength={6}
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <button onClick={handleVerify}>
        Sign up
      </button>

      <p>
        Didn’t receive the code? <span>Resend code</span>
      </p>

    </div>
  );
}
