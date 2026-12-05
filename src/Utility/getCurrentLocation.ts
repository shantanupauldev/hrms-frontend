export const getCurrentLocation = (): Promise<{
  location: string;
  latitude: number | null;
  longitude: number | null;
}> => {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve({
        location: "Geolocation not supported",
        latitude: null,
        longitude: null,
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
          );
          const data = await res.json();

          resolve({
            location:
              data?.display_name || `${latitude}, ${longitude}`,
            latitude,
            longitude,
          });
        } catch {
          resolve({
            location: `${latitude}, ${longitude}`,
            latitude,
            longitude,
          });
        }
      },
      (error) => {
        console.warn("Location error:", error.message);

        resolve({
          location: "Location permission denied",
          latitude: null,
          longitude: null,
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
      }
    );
  });
};