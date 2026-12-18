import { ZodType, z } from 'zod';

const parseObjectFromJsonString = <T extends ZodType>() =>
  z.string().transform((str, ctx): z.infer<T> => {
    try {
      return JSON.parse(str);
    } catch (e) {
      console.log(e);
      ctx.addIssue({ code: 'custom', message: 'Invalid JSON' });
      return z.NEVER;
    }
  });

export { parseObjectFromJsonString };
