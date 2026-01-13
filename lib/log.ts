type Meta = Record<string, unknown>;

export const log = {
  info: (msg: string, meta: Meta = {}) => {
    console.log(
      JSON.stringify({
        level: "info",
        time: new Date().toISOString(),
        msg,
        ...meta,
      })
    );
  },

  error: (msg: string, meta: Meta = {}) => {
    console.error(
      JSON.stringify({
        level: "error",
        time: new Date().toISOString(),
        msg,
        ...meta,
      })
    );
  },
};
