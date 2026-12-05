export const hasPermission = (
    permissions: any[],
    key: string,
  ) => {
    return permissions?.some((p) => p.key === key);
  };