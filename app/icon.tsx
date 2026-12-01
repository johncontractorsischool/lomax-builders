import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const logo = await readFile(
    join(process.cwd(), "public/images/lomax-logo-light-grey.png"),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#30382e",
        }}
      >
        <img
          src={`data:image/png;base64,${logo.toString("base64")}`}
          alt="Lomax Builders"
          width={60}
          height={(60 * 2375) / 3915}
        />
      </div>
    ),
    size,
  );
}
