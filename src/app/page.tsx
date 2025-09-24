// app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-6 text-center">Welcome to My Next.js 15 Project!</h1>

      <p className="text-lg mb-6 text-center">
        This is a simple frontend example with an image.
      </p>

      <div className="mb-6">
        <Image
          src="/ai pic2.webp" // ye image aapke public folder me honi chahiye
          alt="Sample Picture"
          width={400}
          height={300}
          className="rounded-lg shadow-lg"
        />
      </div>

      <p className="text-center text-gray-700">
        You can replace this image with any image in your `public` folder.
      </p>
    </main>
  );
}
