const { z } = require("zod");

const loginValidator = z.object({
  email: z.string().email("Please enter valid email"),
  password: z
    .string()
    .min(5, "at least enter 5 character")
    .max(20, "password should less than 20 character"),
});

const signupValidator = z
  .object({
    email: z.string().email("Please enter valid email"),
    fullName: z
      .string()
      .min(5, "fullname should contain at least 5 ch")
      .max(20, "fullname cannot have more than 20 ch"),
    password: z
      .string()
      .min(5, "at least enter 5 character")
      .max(20, "password should less than 20 character"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

module.exports = {
  loginValidator,
  signupValidator,
};
