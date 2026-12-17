import { authClient } from "./src/lib/auth/client";

type SignInResult = Awaited<
  ReturnType<typeof authClient.signIn.email>
>;

const result: SignInResult = {} as SignInResult;

console.log(result);
