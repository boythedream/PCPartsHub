import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-(--surface-0) px-4">
      <SignUp
        appearance={{
          variables: {
            colorPrimary: "#F5A623",
            colorPrimaryForeground: "#14100A",
            colorBackground: "#12151B",
            colorForeground: "#E8EAED",
            colorMutedForeground: "#8B93A1",
            colorInput: "#1A1E26",
            colorInputForeground: "#E8EAED",
            colorNeutral: "#E8EAED",
            borderRadius: "0.75rem",
          },
        }}
      />
    </div>
  );
}
