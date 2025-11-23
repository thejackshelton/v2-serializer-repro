import { component$, useSerializer$ } from "@qwik.dev/core";

export default component$(() => {
  const transformManager = useSerializer$<any | null, { exists: boolean }>(
    () => {
      return {
        serialize: (_manager: any | null) => {
          if (_manager === null || _manager === undefined) {
            return { exists: false };
          }
          return { exists: true };
        },
        deserialize: () => {
          return null;
        },
        initial: { exists: false },
      };
    }
  );

  void transformManager.value;

  return (
    <div>
      <h1>Hello from Qwik!</h1>
    </div>
  );
});
