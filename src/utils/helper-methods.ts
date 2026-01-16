/* eslint-disable @typescript-eslint/no-explicit-any */
import ReactHtmlParser from "html-react-parser";
import { showToast, successToast } from "./toasters";
import { store } from "../store";
import { clearUserCredential } from "../store/slices/userCredentialSlice";
import _deepClone from "clone-deep";
import { APP_DOMAIN_NAME } from "@/configs/constants";
import moment from "moment";

export const splitFullName = (fullName = "") => {
  if (!fullName)
    return {
      first: "",
      last: "",
    };

  const splitName = fullName.split(" ");

  return {
    first: splitName?.[0]?.trim() || "",
    last: splitName?.slice(1)?.join(" ")?.trim() || "",
  };
};

export const getFullName = (name: {
  first?: string;
  last?: string;
}): string => {
  return (
    capitalize(name?.first?.trim() || "") +
    " " +
    capitalize(name?.last?.trim() || "")
  ).trim();
};

export const openUrlOnNewTab = (url: string, isOpenDirect = true): void => {
  if (isOpenDirect) {
    window.open(url, "_blank");
    return;
  }

  const fullLink =
    url.startsWith("http://") || url.startsWith("https://")
      ? url
      : `https://${url}`;

  window.open(fullLink, "_blank");
};

/**
 * Copies the text passed as param to the system clipboard
 * Check if using HTTPS and navigator.clipboard is available
 * Then uses standard clipboard API, otherwise uses fallback
 */
export const copyToClipboard = (content: string): void => {
  if (window.isSecureContext && navigator.clipboard) {
    navigator.clipboard.writeText(content);
    successToast("Copied");
  }
};

export const getPhoneNumberFromBrackets = (number?: string): string => {
  let phone = "";
  if (number) {
    if (number.includes("(") && number.includes(")")) {
      phone = number.split(")")[1];
    } else {
      phone = number;
    }
  }
  return phone;
};

export const getPhoneCodeFromBrackets = (number?: string): string => {
  let phone = "";
  if (number && number.includes("(") && number.includes(")"))
    phone = number.split(")")[0].slice(1);
  return phone;
};

export const formatPhoneNumber = (phone?: string): string => {
  if (phone) {
    if (phone.includes("(") && phone.includes(")")) {
      const phoneSplit = phone.split(")");
      return `${phoneSplit[0].slice(1)} ${phoneSplit[1]}`;
    } else {
      return phone;
    }
  } else {
    return "N/A";
  }
};

export const formatCurrencyValue = (data: number): string => {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });
  const currency = formatter.format(data);
  // if (currency && currency.split(".")[1] === "00") {
  //   return currency.split(".")[0]; /* $2,500 */
  // }
  return currency; /* $2,500.15 */
};

/**
 * Validates if a string is a valid URL
 * @param url - The URL string to validate
 * @returns true if the URL is valid (or empty), false otherwise
 */
export const isValidUrl = (url: string): boolean => {
  if (!url.trim()) return true; // Empty URLs are allowed (optional fields)
  try {
    const urlObj = new URL(url);
    return urlObj.protocol === "http:" || urlObj.protocol === "https:";
  } catch {
    return false;
  }
};

/**
 * Validates if a string is a valid subdomain
 * @param subdomain - The subdomain string to validate
 * @returns object with isValid boolean and error message if invalid
 */
export const validateSubdomain = (
  subdomain: string
): { isValid: boolean; error?: string } => {
  if (!subdomain.trim()) {
    return { isValid: false, error: "Subdomain is required" };
  }

  const trimmedSubdomain = subdomain.trim();

  // Check length
  if (trimmedSubdomain.length < 3) {
    return {
      isValid: false,
      error: "Subdomain must be at least 3 characters long",
    };
  }

  if (trimmedSubdomain.length > 63) {
    return { isValid: false, error: "Subdomain must not exceed 63 characters" };
  }

  // Check if starts or ends with hyphen
  if (trimmedSubdomain.startsWith("-") || trimmedSubdomain.endsWith("-")) {
    return {
      isValid: false,
      error: "Subdomain cannot start or end with a hyphen",
    };
  }

  // Check allowed characters: lowercase letters, numbers, and hyphens only
  const validPattern = /^[a-z0-9-]+$/;
  if (!validPattern.test(trimmedSubdomain)) {
    return {
      isValid: false,
      error:
        "Subdomain can only contain lowercase letters, numbers, and hyphens",
    };
  }

  return { isValid: true };
};

export const sleepTime = (n: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, n));

export const capitalize = (s: string) => {
  return s.charAt(0).toUpperCase() + s.slice(1);
};

export const capitalizeEveryFirstLetter = (text = "") => {
  const modifiedText = text
    .toLowerCase()
    .split(" ")
    .map((s) => s.charAt(0).toUpperCase() + s.substring(1))
    .join(" ");
  return modifiedText;
};

export const deepClone = (data: any) => {
  return _deepClone(data);
};

export const expireSession = (
  navigate?: (
    pathname: string,
    options?: { replace?: boolean | undefined; state?: unknown }
  ) => void
): void => {
  store.dispatch(clearUserCredential());

  if (navigate) navigate("/login", { replace: true });
  else window.location.reload();

  showToast({ description: "Session Expired", type: "destructive" });
};

export const reactHtmlParser = (text = "") => {
  try {
    return text ? ReactHtmlParser(text) : "";
  } catch (error) {
    console.log({ error });
    return "";
  }
};

const twoDigitNumber = (num: number): string => {
  return `${num < 10 ? `0${num}` : num}`;
};

export const formatNumberInShort = (
  num: number | null | undefined,
  digits: number = 1
): string => {
  if (num == null || isNaN(num)) return "0";

  const lookup = [
    { value: 1e12, symbol: "T" },
    { value: 1e9, symbol: "B" },
    { value: 1e6, symbol: "M" },
    { value: 1e3, symbol: "k" },
    { value: 1, symbol: "" },
  ];

  const item =
    lookup.find(({ value }) => num >= value) ?? lookup[lookup.length - 1];

  const formatted = (num / item.value).toFixed(digits);
  return formatted.replace(/\.0+$/, "") + item.symbol; // Remove unnecessary decimals
};

export const handleBrokenImageURL = (): ((props: {
  event?: React.SyntheticEvent<HTMLImageElement, Event>;
  url?: string;
  fallbackImg?: string;
}) => void) => {
  let timer: NodeJS.Timeout | null = null;
  let count = 0;

  return ({ event, url, fallbackImg }) => {
    if (timer) clearTimeout(timer);

    if (!event) return;

    if (!url) {
      (event.target as HTMLImageElement).src = fallbackImg || "";
      return;
    }

    if (count > 30) {
      (event.target as HTMLImageElement).src = fallbackImg || "";
      return;
    }

    timer = setTimeout(() => {
      (event.target as HTMLImageElement).src = url;
      count++;
    }, 2000) as unknown as NodeJS.Timeout;
  };
};

export const getWindowDimensions = () => {
  try {
    const screenWidth =
      window?.innerWidth ||
      document?.documentElement?.clientWidth ||
      document?.body.clientWidth;
    const screenHeight =
      window?.innerHeight ||
      document?.documentElement?.clientHeight ||
      document?.body?.clientHeight;

    return {
      screenWidth,
      screenHeight,
    };
  } catch (error) {
    console.log(error);
    return {};
  }
};

/**
 * input - address object;
 * address = {
 *  street: String,
 *  line1: String,
 *  line2: String,
 *  city: String,
 *  state: String,
 *  zip: String,
 * }
 *
 * @param {Address} address - Object
 * @returns - address in single line text
 */

export const shareLinkOnSocialMedia = ({ type = "", link = "" }) => {
  if (!link) {
    console.log("Link not found");
    return;
  }

  switch (type) {
    case "whatsapp": {
      link += `&pf=whatsapp`;
      openUrlOnNewTab(
        `https://web.whatsapp.com/send?text=${encodeURIComponent(link)}`
      );
      break;
    }
    case "telegram": {
      link += `&pf=telegram`;
      openUrlOnNewTab(
        `https://telegram.me/share/url?url=${encodeURIComponent(link)}`
      );
      break;
    }
    case "instagram": {
      copyToClipboard(`${link}&pf=instagram`);
      setTimeout(() => {
        openUrlOnNewTab(`https://www.instagram.com/`);
      }, 400);
      break;
    }
    case "facebook": {
      link += `&pf=facebook`;
      openUrlOnNewTab(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          link
        )}`
      );
      break;
    }
    case "twitter": {
      link += `&pf=twitter`;
      openUrlOnNewTab(
        `https://twitter.com/share?url=${encodeURIComponent(link)}`
      );
      break;
    }
    case "linkedin": {
      link += `&pf=linkedin`;
      openUrlOnNewTab(
        `https://www.linkedin.com/shareArticle?url=${encodeURIComponent(link)}`
      );
      break;
    }
    case "email": {
      link += `&pf=email`;
      openUrlOnNewTab(
        `mailto:?subject=I wanted you to see this site&body=Check out this site ${encodeURIComponent(
          link
        )}.`
      );
      break;
    }
    default: {
      console.log("Invalid Query >> ", { type, link });
    }
  }
};

/**
 * convert seconds into hh:mm:ss format
 *
 * @param {number} seconds
 * @returns {string}
 */
export const convertSecondsToHourMinSec = (seconds: number): string => {
  if (!seconds) return "";

  let sec = Math.floor(seconds);

  if (sec < 60) {
    return `00:${twoDigitNumber(sec)}`;
  } else {
    let min = Math.floor(sec / 60);
    sec = sec % 60;
    if (min < 60) {
      return `${twoDigitNumber(min)}:${twoDigitNumber(sec)}`;
    } else {
      const hour = Math.floor(min / 60);
      min = min % 60;
      if (hour < 24) {
        return `${twoDigitNumber(hour)}:${twoDigitNumber(min)}:${twoDigitNumber(
          sec
        )}`;
      } else {
        return "";
      }
    }
  }
};

export const extractQueryParams = (): Record<string, string | undefined> => {
  const {
    location: { search: queryParamString },
  } = window;

  const params: Record<string, string | undefined> = {};

  if (queryParamString.length > 1 && queryParamString.indexOf("?") > -1) {
    let queryString = queryParamString.replace("?", "");
    queryString = decodeURIComponent(queryString);

    const queryPairs = queryString.split("&");

    queryPairs.forEach((pair) => {
      const [key, value] = pair.split("=");
      params[key] = value;
    });
  }

  return params;
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
};

/**
 * Convert base64 string to binary data (Uint8Array)
 * Handles data URLs with prefixes like "data:image/png;base64,"
 *
 * @param {string | null} base64 - Base64 encoded string
 * @returns {Uint8Array} - Binary data as Uint8Array
 */
export const base64ToBinary = (base64: string | null): Uint8Array => {
  if (!base64) return new Uint8Array();

  // Remove data URL prefix if present (e.g., "data:image/png;base64,")
  const base64Data = base64.includes(",") ? base64.split(",")[1] : base64;

  try {
    const binaryString = atob(base64Data); // Decode Base64 to binary string
    const len = binaryString.length;
    const bytes = new Uint8Array(len); // Create a byte array

    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i); // Convert each char to byte
    }

    return bytes; // Return the byte array
  } catch (error) {
    console.error("Error converting base64 to binary:", error);
    return new Uint8Array();
  }
};

/**
 * Convert binary data (Uint8Array) to base64 string
 *
 * @param {Uint8Array} binaryData - Binary data as Uint8Array
 * @param {string} mimeType - Optional MIME type for data URL (e.g., "image/png")
 * @returns {string} - Base64 encoded string or data URL
 */
export const binaryToBase64 = (
  binaryData: Uint8Array,
  mimeType?: string
): string => {
  if (!binaryData || binaryData.length === 0) return "";

  try {
    // Convert Uint8Array to binary string
    let binaryString = "";
    for (let i = 0; i < binaryData.length; i++) {
      binaryString += String.fromCharCode(binaryData[i]);
    }

    // Encode to base64
    const base64 = btoa(binaryString);

    // Return as data URL if MIME type is provided
    if (mimeType) {
      return `data:${mimeType};base64,${base64}`;
    }

    return base64;
  } catch (error) {
    console.error("Error converting binary to base64:", error);
    return "";
  }
};

/**
 * Log FormData contents for debugging
 *
 * @param {FormData} formData - FormData object to log
 * @param {string} label - Optional label for the log
 */
export const logFormData = (
  formData: FormData,
  label: string = "FormData"
): void => {
  console.log(`${label} contents:`);
  for (const [key, value] of formData.entries()) {
    if (value instanceof File) {
      console.log(
        `  ${key}: File(${value.name}, ${value.size} bytes, ${value.type})`
      );
    } else {
      console.log(`  ${key}: ${String(value)}`);
    }
  }
};

/**
 * Create a FormData object from an object with file handling
 *
 * @param {Record<string, any>} data - Object to convert to FormData
 * @returns {FormData} - FormData object
 */
export const createFormData = (data: Record<string, any>): FormData => {
  const formData = new FormData();

  Object.entries(data).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      if (value instanceof File || value instanceof Blob) {
        formData.append(key, value);
      } else if (typeof value === "object") {
        formData.append(key, JSON.stringify(value));
      } else {
        formData.append(key, String(value));
      }
    }
  });

  return formData;
};

// Helper: check if allowed to navigate to target step based on completed steps
// completed: number of steps completed so far
// target: step number user wants to navigate to
// Returns true if navigation is allowed, false otherwise
// Rules:
// - If no steps completed (0), can only go to step 1
// - If 1-2 steps completed, can go to any completed step or next step
// - If 3+ steps completed, can go to any completed step or up to 2 steps ahead
export const canGoToStep = (completed: number, target: number): boolean => {
  if (completed === 0) {
    return target === 1;
  }
  if (completed === 1 || completed === 2) {
    return target >= 1 && target <= completed + 1;
  }
  return target >= 1 && target <= completed + 2;
};

// create a function to get the platform url based on the domain management data

export const getPlatformUrl = (domainManagementData: any): string => {
  if (domainManagementData?.domainType === "newDomain") {
    return `https://${domainManagementData?.domainName}`;
  }
  if (domainManagementData?.domainType === "subdomain") {
    return `https://${domainManagementData?.domainName}${APP_DOMAIN_NAME}`;
  }
  return `https://app.${domainManagementData?.domainName}`;
};

// create a function to format date and time form "2025-08-28T13:20:27.662Z"  to "MM/DD/YYYY hh:mm A  "
export const formatDateTime = (dateTime: string): string => {
  return moment(dateTime).format("MM/DD/YYYY hh:mm A");
};
