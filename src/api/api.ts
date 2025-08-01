import axios from "axios"
import type { RandomUserResponse } from "@/types/user"

export async function getRandomUsers(count = 15) {
  const response = await axios.get<RandomUserResponse>(
    `https://randomuser.me/api/?results=${count}`
  )
  return response.data.results
}
