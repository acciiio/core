/** Stands in for an API call in Lab examples: resolves after `ms`, or rejects when `shouldFail`. */
export const wait = (ms: number, shouldFail = false) =>
  new Promise<void>((resolve, reject) =>
    setTimeout(() => (shouldFail ? reject(new Error("failed")) : resolve()), ms),
  );
