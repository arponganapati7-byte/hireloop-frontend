import { authClient } from "./src/lib/auth/client";

type SignInResult = Awaited<
  ReturnType<typeof authClient.signIn.email>
>;

type SignInData = SignInResult["data"];
type SignInError = SignInResult["error"];

const data: SignInData = {} as SignInData;
const error: SignInError = {} as SignInError;

console.log(data, error);
