import crypto from "crypto";
import axios from "axios";

const HIBP_API_URL = "https://api.pwnedpasswords.com/range/";

export async function checkHIBP(password) {
  try {
    // Hash the password using SHA-1
    const hash = crypto
      .createHash("sha1")
      .update(password)
      .digest("hex")
      .toUpperCase();

    // Use k-anonymity: send only first 5 characters
    const prefix = hash.substring(0, 5);
    const suffix = hash.substring(5);

    // Query the API with the prefix
    const response = await axios.get(`${HIBP_API_URL}${prefix}`, {
      headers: {
        "User-Agent": "Secure-Password-Manager",
      },
    });

    // Check if our hash suffix is in the results
    const hashes = response.data.split("\n");

    for (const line of hashes) {
      const [hashSuffix, count] = line.split(":");
      if (hashSuffix === suffix) {
        return {
          breached: true,
          count: parseInt(count),
        };
      }
    }

    return {
      breached: false,
      count: 0,
    };
  } catch (error) {
    console.error("Error checking HIBP:", error.message);
    return {
      breached: false,
      count: 0,
      error: "Could not check breach database",
    };
  }
}
