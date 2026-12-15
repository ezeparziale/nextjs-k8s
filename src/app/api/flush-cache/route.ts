import { NextRequest } from "next/server"
import { flushCache } from "@mrjasonroy/cache-components-cache-handler"

export async function GET(req: NextRequest) {
  const token = req.headers.get("x-api-key")

  if (token === process.env.X_API_KEY) {
    await flushCache({ scope: "all" })

    return Response.json({ message: "Redis cleaned" }, { status: 200 })
  }

  return Response.json({ message: "Unauthorized" }, { status: 401 })
}
