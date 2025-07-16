import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>How reverse face search works</h1>
      <p>A plain explanation of what a face search can and cannot tell you, with a tool built in.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Similar faces are not the same person; results need checking.</small></p>
    </main>
  );
}
