import { v4 as uuidv4 } from "uuid";

const DEVICE_KEY = "hr_device_id";

export function getOrCreateDeviceId(): string {
  let deviceId = localStorage.getItem(DEVICE_KEY);

  if (!deviceId) {
    deviceId = uuidv4();
    localStorage.setItem(DEVICE_KEY, deviceId);
  }

  return deviceId;
}

export type DevicePlatform = "ANDROID" | "IOS" | "WINDOWS" | "MAC" | "LINUX" | "UNKNOWN";

export function getDeviceInfo() {
  const ua = navigator.userAgent;
  let platform: DevicePlatform = "UNKNOWN";
  if (/android/i.test(ua)) platform = "ANDROID";
  else if (/iphone|ipad|ipod/i.test(ua)) platform = "IOS";
  else if (/windows/i.test(ua)) platform = "WINDOWS";
  else if (/mac os|macintosh/i.test(ua)) platform = "MAC";
  else if (/linux/i.test(ua)) platform = "LINUX";

  const isMobile = platform === "ANDROID" || platform === "IOS";
  const browser = /edg\//i.test(ua)
    ? "Edge"
    : /chrome|crios/i.test(ua)
      ? "Chrome"
      : /firefox|fxios/i.test(ua)
        ? "Firefox"
        : /safari/i.test(ua)
          ? "Safari"
          : "Browser";

  return {
    deviceType: (isMobile ? "MOBILE" : "LAPTOP") as "MOBILE" | "LAPTOP",
    platform,
    deviceName: `${browser} on ${platform}`,
    idSource: "BROWSER" as const,
  };
}
